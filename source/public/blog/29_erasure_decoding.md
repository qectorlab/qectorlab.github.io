# Decoding when you know which qubits were lost

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

Most of error correction is detective work. Checks fire, and the decoder has to work out which qubits went wrong. Some hardware faults are different. A photon never reaches its detector. An atom is no longer in its trap. A leakage detector flags a qubit that has left its two working states. In each case the machine knows where the fault is before any decoding starts. A fault at a known place is called an *erasure*.

Knowing the place is worth a lot. A code of distance $d$ is guaranteed to correct $\lfloor (d-1)/2 \rfloor$ errors at unknown places, but up to $d - 1$ erasures: about twice as many.

This article explains where that factor comes from, shows how to hand the positions to a decoder with `ErasureMask` and `ErasureBpOsd`, and counts the difference on a small code. Both classes are core, no key.

## 1. What an erasure is

When a qubit is lost, the hardware puts a fresh one in its place. The new qubit remembers nothing of the old state. For the code, that is a random error on a known qubit. If we look only at bit flips, the qubit is flipped with probability 1/2 and left alone with probability 1/2.

So an erasure is not a mild error. On the qubit it hits, it is a coin toss, the worst noise there is. What saves the situation is the label that comes with it. The usual word is *heralded*: the hardware announces the fault.

## 2. Why the position is worth so much

Suppose two different error patterns give the same syndrome. Their difference fires no check at all. Such a pattern is either harmless (a product of checks) or a logical operator, which changes the encoded information. The distance $d$ is the weight of the lightest logical operator, so a difference lighter than $d$ is always harmless.

Now compare the two situations.

- **Unknown places.** The decoder must tell apart any two patterns of weight at most $t$. Their difference can have weight $2t$. It is guaranteed harmless only when $2t < d$, which gives $t = \lfloor (d-1)/2 \rfloor$.
- **Known places.** Every candidate pattern lies inside the erased set, and so does the difference of two candidates. If fewer than $d$ qubits are erased, there is no room in the set for a logical operator. The syndrome then fixes the error up to a harmless difference. That allows $d - 1$ erasures.

The two cases combine: $e$ erasures and $t$ errors at unknown places are correctable together when $2t + e < d$. An erasure uses up one unit of distance, an unlocated error two.

These are guarantees for the worst pattern. Section 5 shows that typical patterns do much better.

## 3. Handing the positions to the decoder

`ErasureBpOsd` is belief propagation followed by ordered-statistics decoding, the pair described in the [article on BP-OSD](/blog/05BpOsdQldpc/), with one extra input per shot.

```text
ErasureBpOsd(c2q, n_mechanisms, priors, osd_order=2, bp_iters=20, damping=0.75)
```

- `c2q` is the list of checks, each a list of column indices.
- `n_mechanisms` is the number of columns. With perfect measurements a column is a qubit. In a circuit-level model a column is an error mechanism (see the article on [detector error models](/blog/13DemPipeline/)).
- `priors` gives one error probability per column.
- `damping` is the scaling factor of the min-sum variant of belief propagation. Section 6 shows that its default of 0.75 matters.

The erasure information enters through the prior. A column with error probability $p$ has the log-likelihood ratio $\ln((1-p)/p)$, which is the price the decoder pays to flip it. For an erased column $p = 1/2$ and the ratio is 0: flipping it costs nothing. The decoder therefore prefers corrections that sit on erased columns.

There are three ways to decode:

- `decode(syndrome)` uses the priors alone.
- `decode_with_erasures(syndrome, mask)` takes an `ErasureMask(mask, n_mechanisms)`, a list with one 0 or 1 per column.
- `decode_from_loss_bits(syndrome, loss_bits, erasure_indices)` is for hardware that reports one bit per loss detector. `loss_bits[j]` refers to column `erasure_indices[j]`.

One difference from the rest of the package: most decoders require NumPy `uint8` arrays, but this class takes plain Python lists and returns a list. In our tests it also accepted a NumPy array as the syndrome. The mask must be an `ErasureMask` object; a bare list in its place raises a `TypeError`.

## 4. One syndrome, two answers

Take the repetition code on five qubits. It has distance 5 against bit flips, so it is guaranteed to correct two flips at unknown places and four erasures. In this shot three qubits were lost, and by bad luck all three replacements came back flipped.

```python
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(5)   # [[0, 1], [1, 2], [2, 3], [3, 4]], 5 qubits
decoder = qm.ErasureBpOsd(checks, n, [0.05] * n)       # checks, number of columns, one prior per column

# Qubits 2, 3 and 4 were lost and replaced. By bad luck all three came back flipped.
error = [0, 0, 1, 1, 1]
syndrome = [(error[a] + error[b]) % 2 for a, b in checks]
mask = qm.ErasureMask([0, 0, 1, 1, 1], n)              # 1 marks an erased column

blind = decoder.decode(syndrome)
informed = decoder.decode_with_erasures(syndrome, mask)

def explains(correction):
    return [(correction[a] + correction[b]) % 2 for a, b in checks] == syndrome

print("syndrome         ", syndrome)
print("without the mask ", blind, "| explains the syndrome:", explains(blind), "| is the error:", blind == error)
print("with the mask    ", informed, "| explains the syndrome:", explains(informed), "| is the error:", informed == error)
print("erased columns   ", mask.n_erased, "of", len(mask))
print("returned type    ", type(informed).__name__, "| scaling factor:", decoder.damping)
```

With `qector-mega` 5.0.0 this prints:

```text
syndrome          [0, 1, 0, 0]
without the mask  [1, 1, 0, 0, 0] | explains the syndrome: True | is the error: False
with the mask     [0, 0, 1, 1, 1] | explains the syndrome: True | is the error: True
erased columns    3 of 5
returned type     list | scaling factor: 0.75
```

Only the check between qubits 1 and 2 fired. Two patterns explain that: flips on qubits 0 and 1, or flips on qubits 2, 3 and 4. Without the mask the decoder picks the lighter one, as it should, and it is wrong. Its answer and the real error together flip all five qubits, which is a logical error. With the mask, the three erased qubits cost nothing and the two healthy ones cost the usual price, so the decoder picks the heavier pattern, and it is right.

Both answers explain the syndrome. As always in this package, a correction is returned only when it does; [the residual gate](/blog/21QectorMegaV5Architecture/) checks that. Being faithful to the syndrome and being right about the logical state are different things.

The same decode from hardware loss bits, continuing the script:

```python
loss_bits = [1, 1, 1]            # three loss detectors, all three fired
erasure_indices = [2, 3, 4]      # detector j watches column erasure_indices[j]

print(decoder.decode_from_loss_bits(syndrome, loss_bits, erasure_indices))
print(decoder.decode_from_loss_bits(syndrome, [0, 0, 0], erasure_indices))
print(qm.ErasureMask.from_loss_bits([1, 0, 1], erasure_indices, n).as_bytes())
```

```text
[0, 0, 1, 1, 1]
[1, 1, 0, 0, 0]
[0, 0, 1, 0, 1]
```

When no detector fires, the result is the same as `decode`. The last line shows the mask that the loss bits `[1, 0, 1]` produce.

## 5. Counting failures with and without the mask

One shot proves little. The next script decodes 2,000 shots on the Z checks of the distance-7 rotated surface code (49 qubits, 24 checks). Each qubit is erased with probability 15 %. An erased qubit is flipped half the time; the others flip with probability 2 %. Every shot is decoded three times: without the mask at the prior 2 %, without the mask at the true average flip rate, and with the mask. A shot is a logical failure when the correction and the real error together cross the logical Z operator an odd number of times.

```python
import numpy as np
import qector_mega as qm

d, p, e, shots = 7, 0.02, 0.15, 2000
code = qm.LogicalCode.rotated_surface(d)
n, hz = code.n_qubits, code.hz_checks                  # Z checks detect bit flips
H = qm.py_generate_parity_check_matrix(hz, n)
logical_z = np.zeros(n, dtype=np.uint8)
logical_z[code.logical_z] = 1

rng = np.random.default_rng(7)
erased = rng.random((shots, n)) < e                    # which qubits were lost, per shot
coin = rng.random((shots, n)) < 0.5                    # an erased qubit is flipped half the time
flip = rng.random((shots, n)) < p                      # the others flip with probability p
errors = np.where(erased, coin, flip).astype(np.uint8)
syndromes = errors @ H.T % 2

flat = qm.ErasureBpOsd(hz, n, [p] * n)
averaged = qm.ErasureBpOsd(hz, n, [e / 2 + (1 - e) * p] * n)   # right average rate, no positions

failures = {"no mask, prior p": 0, "no mask, average prior": 0, "with the mask": 0}
for error, syndrome, lost in zip(errors, syndromes, erased):
    s = syndrome.tolist()
    mask = qm.ErasureMask(lost.astype(np.uint8).tolist(), n)
    corrections = {
        "no mask, prior p": flat.decode(s),
        "no mask, average prior": averaged.decode(s),
        "with the mask": flat.decode_with_erasures(s, mask),
    }
    for name, correction in corrections.items():
        correction = np.array(correction, dtype=np.uint8)
        assert np.array_equal(H @ correction % 2, syndrome)      # every answer explains its syndrome
        failures[name] += int((error ^ correction) @ logical_z % 2)

lost_per_shot = erased.sum(axis=1)
print("mean erased qubits per shot:", round(float(lost_per_shot.mean()), 2))
print("shots with", d, "or more erasures:", int((lost_per_shot >= d).sum()), "of", shots)
for name, count in failures.items():
    print(f"{name:23s} {count:4d} logical failures")
```

```text
mean erased qubits per shot: 7.32
shots with 7 or more erasures: 1223 of 2000
no mask, prior p         185 logical failures
no mask, average prior   185 logical failures
with the mask             26 logical failures
```

Three things to read from this small run.

- **The mask removed most failures:** 26 against 185 on the same 2,000 shots.
- **A better average does not help.** Telling the decoder the correct overall flip rate changed nothing, because a uniform prior makes every qubit equally suspect whatever its value. What helps is knowing *which* qubits are suspect.
- **The guarantee is a floor.** In 1,223 shots at least seven qubits were erased, more than the $d - 1 = 6$ that the code guarantees. Only 26 shots failed. A random set of lost qubits rarely contains a whole logical operator.

These counts come from one seed and one small code. They illustrate the mechanism; they are not a benchmark.

## 6. What the release tests measured

The release tests ran erasure decoding on two quantum LDPC codes, 10,000 shots per point. Each qubit was erased with probability $e$ and its position given to the decoder; the other qubits had X and Z flips at rate $p$. The reference was ldpc 2.4.1 running BP-OSD with an order-4 combination sweep, given the same erasure positions.

| Code and noise | `ErasureBpOsd`, no mask | `ErasureBpOsd`, with mask | ldpc, with positions |
|---|---|---|---|
| q70 (70 qubits, 6 logical), $p$ = 1 %, $e$ = 10 % | 1,844 | 28 | 41 |
| gross `[[144,12,12]]`, $p$ = 2 %, $e$ = 15 % | 6,694 | 177 | 237 |
| gross `[[144,12,12]]`, $p$ = 3 %, $e$ = 10 % | 4,242 | 254 | 309 |

The report prints no significance test for these rows, so read the last two columns as counts, not as a ranking.

One more number from the gross-code point at $p$ = 2 % and $e$ = 15 %. With unscaled min-sum (factor 1.0, the default before build r4) `ErasureBpOsd` fails 441 shots where the default factor 0.75 fails 177. The white paper draws the conclusion itself: on that point the scaling factor matters more than the erasure handling. If you change `damping`, measure again.

A second erasure decoder, `ErasureBeamSearch`, needs the `vendor_pasqal` licence capability. On the three points above it failed 3,699 to 9,640 of 10,000 shots with the positions known, so BP-OSD is the one to use on such codes.

## 7. Limits

- The examples use perfect measurements and bit flips only. Nothing here was run on a circuit-level model with erasures.
- An erasure helps only when it is flagged. A loss the hardware misses is an ordinary error at an unknown place. We did not test masks with missed or false flags.
- The mask marks columns of the check matrix. In a circuit-level model you have to map each loss event to the columns it affects yourself.
- Every erased column gets the prior 1/2. Erasures that favor one kind of error were not tested.
- `ErasureBpOsd` has no batch method: it is one Python call per shot.
- The published figures come from one host, an Intel Xeon at 2.00 GHz, and no outside group has reproduced them yet. No threshold value is claimed.

## References

- White paper, section on erasure-aware decoding: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Release test results, erasure table: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- User manual, class reference: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- M. Grassl, Th. Beth and T. Pellizzari, "Codes for the quantum erasure channel", Physical Review A 56, 33 (1997).
