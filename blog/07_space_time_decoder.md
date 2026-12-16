# A measurement can lie: why decoders work in space and time

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

The usual first picture of a decoder is clean. The checks of the code are measured, the ones that fire form the syndrome, and the decoder works out which qubits to flip. That picture takes the measurement itself for granted.

On hardware, each check is read out by a small circuit that ends in a measurement, and a measurement can return the wrong bit. A wrong readout looks exactly like a real error on the data. A decoder that believes it will flip healthy qubits and leave the code worse than it found it.

The cure has three parts: measure the checks again and again, look at what changes from one round to the next, and decode all the rounds together. This article builds each part by hand on a five-qubit code, with the helper functions of QECTOR Mega and core classes that need no key. At the end you will be able to read a table of detection events and say which ones are a lie.

## 1. A lie looks exactly like an error

Take the repetition code on five qubits. It has four checks, and check $c$ compares qubits $c$ and $c + 1$: it fires when the two differ. The script below writes a short history of five rounds. Qubit 3 flips just before round 1 and stays flipped. In round 2, and only then, check 0 reports the wrong value.

```python
import numpy as np
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(5)
m = len(checks)
H = np.zeros((m, n), dtype=np.uint8)
for row, qubits in enumerate(checks):
    H[row, qubits] = 1

rounds = 5
flips = np.zeros((rounds, n), dtype=np.uint8)
flips[1, 3] = 1                      # data qubit 3 flips just before round 1
lies = np.zeros((rounds, m), dtype=np.uint8)
lies[2, 0] = 1                       # check 0 reports the wrong value in round 2

state = np.cumsum(flips, axis=0) % 2                      # the data qubits at each round
history = (((state @ H.T) % 2) ^ lies).astype(np.uint8)   # what the experiment records
real_error = state[-1].astype(np.uint8)

for t, row in enumerate(history):
    print("round", t, row)

one_round = qm.SparseBlossomDecoder(checks, n)
guess = one_round.decode(history[2])
print("round 2 decoded alone:", guess)
print("the real error:       ", real_error)
```

It prints:

```text
round 0 [0 0 0 0]
round 1 [0 0 1 1]
round 2 [1 0 1 1]
round 3 [0 0 1 1]
round 4 [0 0 1 1]
round 2 decoded alone: [1 0 0 1 0]
the real error:        [0 0 0 1 0]
```

Rounds 1, 3 and 4 show the real error: checks 2 and 3, the two neighbours of qubit 3. Round 2 shows one more fired check. Decoded on its own, round 2 gives a correction that repairs qubit 3 and also flips qubit 0, which was fine.

Nothing went wrong inside the decoder. Its answer reproduces the syndrome it was given, bit for bit, which is the property QECTOR Mega [checks on every answer](/blog/21QectorMegaV5Architecture/). The syndrome itself was false. No check on a single round can catch that.

## 2. Record changes, not values

The way out is to stop reading each round as a statement about the data. Compare each outcome with the outcome of the same check one round earlier, and keep only the changes. A change is called a *detection event*:

$$
d_{c,t} = s_{c,t} \oplus s_{c,t-1},
$$

where $s_{c,t}$ is the outcome of check $c$ in round $t$ and $\oplus$ is addition modulo 2. The first round is compared with the value every check has before anything happens, which is 0.

`qm.py_compute_detector_differences` does this for a whole history. It takes a list of rounds and returns a list of the same shape.

```python
events = np.array(qm.py_compute_detector_differences(history.tolist()), dtype=np.uint8)
for t, row in enumerate(events):
    print("round", t, row)
```

```text
round 0 [0 0 0 0]
round 1 [0 0 1 1]
round 2 [1 0 0 0]
round 3 [1 0 0 0]
round 4 [0 0 0 0]
```

The two kinds of fault now look different.

- **The data error appears once.** Checks 2 and 3 change in round 1. Their raw values stay at 1 in every later round, because the qubit stays flipped, but nothing changes any more, so there are no further events. A data error leaves two events side by side in the same round (or a single event, when the qubit sits at the end of the chain and touches one check).
- **The lie appears twice.** Check 0 changes in round 2 and changes back in round 3. A measurement error leaves two events on the same check, one round apart.

## 3. The problem gains a time axis

Detection events turn the history into one decoding problem with two kinds of unknowns:

- a data flip of qubit $q$ just before round $t$: one variable per qubit and per round;
- a lie of check $c$ in round $t$: one variable per check and per round.

Each detection event is a parity check on these variables. Event $(c, t)$ fires when an odd number of the following happened: a qubit of check $c$ flipped just before round $t$, check $c$ lied in round $t$, check $c$ lied in round $t - 1$.

Drawn as a graph, the events are the nodes. A data flip is an edge between two neighbouring checks in one round. A lie is an edge from a check to itself one round later:

```text
round 2    o---o---o---o        ---  a data flip: joins two checks of the same round
           |   |   |   |
round 1    o---o---o---o         |   a lie: joins one check to itself, one round later
           |   |   |   |
round 0    o---o---o---o
         check 0  1  2  3
```

The qubits at the two ends of the chain add edges that leave the graph, since each touches a single check. The last round gets no lie variables: we assume it can be trusted. In a memory experiment it can, because the last round of checks is computed from a direct measurement of the data qubits.

The code below builds this larger check list. `layers` is one copy of the code's checks per round, each on its own copy of the qubits. `with_lies` then adds the lie variables. Every variable touches at most two events, so the problem is a matching problem and `SparseBlossomDecoder` takes it as it is.

```python
def with_lies(layers, n_layered, m, rounds):
    """Add one lie variable per check and round (except the last round)."""
    lifted = [list(row) for row in layers]
    for t in range(rounds):
        for c in range(m):
            if t < rounds - 1:
                lifted[t * m + c].append(n_layered + t * m + c)        # this readout lied
            if t > 0:
                lifted[t * m + c].append(n_layered + (t - 1) * m + c)  # the previous one did
    return lifted, n_layered + (rounds - 1) * m

layers = [[t * n + q for q in qubits] for t in range(rounds) for qubits in checks]
lifted, n_vars = with_lies(layers, rounds * n, m, rounds)

joint = qm.SparseBlossomDecoder(lifted, n_vars)
solution = joint.decode(events.reshape(-1))
data_part = solution[: rounds * n].reshape(rounds, n)
lie_part = solution[rounds * n :].reshape(rounds - 1, m)

print("data flips (round, qubit):", [(int(t), int(q)) for t, q in np.argwhere(data_part)])
print("lies (round, check):      ", [(int(t), int(c)) for t, c in np.argwhere(lie_part)])
net = data_part.sum(axis=0) % 2
print("net correction:", net, "| equals the real error:", np.array_equal(net, real_error))
```

```text
data flips (round, qubit): [(1, 3)]
lies (round, check):       [(2, 0)]
net correction: [0 0 0 1 0] | equals the real error: True
```

The matcher looks for the smallest set of variables that explains every event. Here that set has two members: one data flip and one lie. Explaining the two stacked events with data alone would need qubit 0 to flip and then flip back, which costs one variable more. The correction to apply is the data part, summed over the rounds. The lie part is thrown away: a lie needs no repair, it only needs to be recognised.

"Smallest" is the right goal when every fault is equally likely. When readout is noisier or cleaner than the data, each edge gets a weight that depends on its probability; [weights and priors](/blog/14WeightedDecoding/) covers that step.

## 4. The same construction for the surface code

For the rotated surface code, `qm.py_generate_space_time_surface_code_checks(distance, rounds)` returns the layered part directly: one copy of the checks per round, each acting on its own copy of the data qubits. It does not add lie variables, so `with_lies` is reused.

There is one difference. This generator lists both kinds of checks of the surface code together, so a single flipped variable can fire up to four checks. That is not a graph, and the matching classes refuse it at construction. `BPOSDDecoder`, which accepts any check list, decodes it instead.

```python
d, rounds_s = 3, 3
layers_s, n_layered = qm.py_generate_space_time_surface_code_checks(d, rounds_s)
base, n_s = qm.py_generate_surface_code_checks(d)
m_s = len(base)
print(len(layers_s), "checks on", n_layered, "variables:",
      rounds_s, "copies of", m_s, "checks on", n_s, "qubits")
print("check 0 in each round:", [layers_s[t * m_s] for t in range(rounds_s)])

# one flipped variable (qubit 4, from round 0 on) and one lie (check 6 in round 1)
H_s = np.zeros((m_s, n_s), dtype=np.uint8)
for row, qubits in enumerate(base):
    H_s[row, qubits] = 1
flipped = np.zeros(n_s, dtype=np.uint8)
flipped[4] = 1
history_s = np.tile((H_s @ flipped) % 2, (rounds_s, 1)).astype(np.uint8)
history_s[1, 6] ^= 1
events_s = np.array(qm.py_compute_detector_differences(history_s.tolist()), dtype=np.uint8)

lifted_s, n_vars_s = with_lies(layers_s, n_layered, m_s, rounds_s)
bp = qm.BPOSDDecoder(lifted_s, n_qubits=n_vars_s, error_rate=0.01)
solution_s = bp.decode(events_s.reshape(-1))
data_s = solution_s[:n_layered].reshape(rounds_s, n_s)
lie_s = solution_s[n_layered:].reshape(rounds_s - 1, m_s)
print("data flips (round, qubit):", [(int(t), int(q)) for t, q in np.argwhere(data_s)])
print("lies (round, check):      ", [(int(t), int(c)) for t, c in np.argwhere(lie_s)])
```

```text
24 checks on 27 variables: 3 copies of 8 checks on 9 qubits
check 0 in each round: [[1, 2, 4, 5], [10, 11, 13, 14], [19, 20, 22, 23]]
data flips (round, qubit): [(0, 4)]
lies (round, check):       [(1, 6)]
```

## 5. One class for a whole block of rounds

`SpaceTimeDecoder` does the lifting for you. It needs a licence with the `streaming_realtime` capability; without one, its constructor raises `ConfigError`. The script below is complete on its own and repeats the history of section 1.

```python
# needs the streaming_realtime capability
import numpy as np
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(5)
m = len(checks)
H = np.zeros((m, n), dtype=np.uint8)
for row, qubits in enumerate(checks):
    H[row, qubits] = 1

rounds = 5
flips = np.zeros((rounds, n), dtype=np.uint8)
flips[1, 3] = 1                      # data qubit 3 flips just before round 1
lies = np.zeros((rounds, m), dtype=np.uint8)
lies[2, 0] = 1                       # check 0 reports the wrong value in round 2
state = np.cumsum(flips, axis=0) % 2
history = (((state @ H.T) % 2) ^ lies).astype(np.uint8)

decoder = qm.SpaceTimeDecoder(checks, n_qubits=n, rounds=rounds, error_rate=0.01,
                              p_meas=[0.01] * m, strict_rounds=True)
print("joint:", decoder.is_joint, "| route:", decoder.backend_kind)
per_round = decoder.decode_rounds_flat(history.reshape(-1), rounds).reshape(rounds, n)
print(per_round)
```

```text
joint: True | route: joint-blossom
[[0 0 0 0 0]
 [0 0 0 1 0]
 [0 0 0 1 0]
 [0 0 0 1 0]
 [0 0 0 1 0]]
```

Three things to know about this class, all checked on the released wheel:

- **It takes the recorded rounds, not the differences.** `decode_rounds_flat` wants one flat `uint8` array of `rounds × n_checks` entries, round after round, exactly as measured. It returns `rounds × n_qubits` entries: row $t$ is the data correction as it stands at round $t$. The last row is the one to apply. Round 2 carries no trace of the lie.
- **`backend_kind` names the route.** A graph-like code is matched (`joint-blossom`). A code with a variable in more than two checks is routed to BP-OSD (`joint-bposd`).
- **Pass `strict_rounds=True`.** If the number of rounds in a call differs from the one given to the constructor, the default is to fall back to decoding each round separately, which is the mistake of section 1. With `strict_rounds=True` the call raises `LengthMismatchError` instead. `is_joint` reports which of the two a call at the constructor's `rounds` will take.

`SpaceTimeDecoder` decodes a finished block. An experiment that is still running cannot wait for its last round; [decoding in windows](/blog/32StreamingWindows/) is the answer to that.

## 6. From hand-placed faults to real circuits

The model used so far has a name: *phenomenological noise*. Data qubits flip between rounds, readouts lie, and nothing else happens. A real check is measured by a circuit of several gates, and a fault in the middle of that circuit can do things this model has no edge for. It can flip two checks in two different rounds, which is a diagonal edge. It can flip three or four detectors at once.

Nobody writes those edges by hand. Stim derives them from the circuit and prints the complete list as a *detector error model*, and `DemDecoder` builds a decoder from that text. The picture of this article carries over unchanged: detectors are comparisons between measurements, and each fault joins a few of them across space and time. [Detector error models: from a noisy circuit to a decoding graph](/blog/13DemPipeline/) takes it from there.

## 7. Limits

- The examples place two faults by hand on codes of 5 and 9 qubits. They show the mechanism. They say nothing about logical error rates.
- Every fault has the same weight here. A real decoder weights data flips and lies by their probabilities.
- The last round is assumed to be exact. If your last round is an ordinary noisy round, the final events cannot be told apart from lies and the last layer needs its own treatment.
- `py_generate_space_time_surface_code_checks` returns the layers only, with both kinds of checks on one variable per qubit. The lie variables are yours to add.
- `SpaceTimeDecoder` needs the `streaming_realtime` capability and was run here on one small history. The release tests compare windowed decoding with matching on the full space-time graph; no threshold value is claimed for any decoder.

## References

- White paper, sections 2.2 (noise models) and 6.5 (decoding in time): [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- User manual: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- E. Dennis, A. Kitaev, A. Landahl and J. Preskill, "Topological quantum memory", J. Math. Phys. 43, 4452 (2002): [doi:10.1063/1.1499754](https://doi.org/10.1063/1.1499754)
- C. Gidney, "Stim: a fast stabilizer circuit simulator", Quantum 5, 497 (2021): [doi:10.22331/q-2021-07-06-497](https://doi.org/10.22331/q-2021-07-06-497)
