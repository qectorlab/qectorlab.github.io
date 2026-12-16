# What a streaming decoder can commit before the last round

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

A new row of check readings arrives before the previous one has been fully explained. One sensor has changed. Is the change a real data error or a faulty measurement that will disappear on the next round? Waiting helps, but an experiment that runs indefinitely cannot wait for a final row.

A moving window lets the decoder retain recent evidence while committing earlier decisions. The difficult part for the caller is bookkeeping. A row of zeros can mean that no correction was committed on this push. The eventual correction can still be nonzero.

## Raw readings and changes are different inputs

Start with a five-bit repetition code. Its four sensors compare adjacent bits. A persistent flip of the middle data bit changes the two middle comparisons. As long as the flip remains, the same two comparisons keep reporting disagreement.

A detector built from consecutive measurements records changes. It fires when the reported parity differs from the preceding round. A data error that persists may produce one change and several identical readings. A transient measurement error can produce two changes, one when it appears and another when it disappears.

Use NumPy for this first block. Rows are raw readings. The initial reference is all zeros. At round two the middle pair changes and stays changed. A single extra reading appears at the left end in round three.

```python
import numpy as np

raw = np.array([[0, 0, 0, 0],
                [0, 1, 1, 0],
                [1, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 1, 1, 0]], dtype=np.uint8)
previous = np.vstack([np.zeros_like(raw[:1]), raw[:-1]])
print(raw ^ previous)
```

```text
[[0 0 0 0]
 [0 1 1 0]
 [1 0 0 0]
 [1 0 0 0]
 [0 0 0 0]
 [0 0 0 0]]
```

Read the first column down the page. The two changes are consistent with one bad measurement. Treating every one in that column as a new data flip would give a different story. The [space-time example](/blog/07SpaceTimeDecoder/) builds a check system for a complete history.

## Watch the stream fill

The streaming interface expects raw syndrome rows. If you compute differences for a plot, keep them separate from the input to the decoder. Passing precomputed changes into an interface that expects measurements can change the problem a second time.

The next block is a standalone example. It needs QECTOR Mega 5.0.0, NumPy and a licence with the `streaming_realtime` capability. The last measurement is treated as perfect when the stream is closed. We chose a final row consistent with the persistent middle flip.

```python
# needs the streaming_realtime capability
import numpy as np
import qector_mega as qm

checks = [[i, i + 1] for i in range(4)]
stream = qm.StreamingDecoder(checks, n_qubits=5, window=3,
                             p_data=0.01, p_meas=0.01)
history = np.array([[0, 0, 0, 0], [0, 1, 1, 0], [1, 1, 1, 0],
                    [0, 1, 1, 0], [0, 1, 1, 0], [0, 1, 1, 0]],
                   dtype=np.uint8)
for row in history:
    delta = stream.push_round(row)
    print(stream.rounds_ingested, delta)
stream.finish()
total = stream.committed_correction()
print("closed", stream.is_closed)
print("total", total)
print("final checks", total[:-1] ^ total[1:])
```

```text
1 [0 0 0 0 0]
2 [0 0 0 0 0]
3 [0 0 0 0 0]
4 [0 0 1 0 0]
5 [0 0 0 0 0]
6 [0 0 0 0 0]
closed True
total [0 0 1 0 0]
final checks [0 1 1 0]
```

Each numbered line shows the correction committed by that push. The line labeled total comes from the accumulated state after closing the stream. If your controller has already applied every increment, applying the whole total again would repeat those earlier operations. For binary flips the remaining action is the XOR of the total and the cumulative action already applied, provided both use the same frame of reference.

A controller that tracks a Pauli frame keeps a classical account of pending corrections. A controller that physically changes the data between rounds must also account for how those changes affect later measurements. The example supplies a fixed recorded history and makes no physical changes.

## What happens if a row is missing a check?

A malformed packet should not advance the experiment's local round count. Check the stream state around a deliberately short row. This independent block also needs a licence with the `streaming_realtime` capability.

```python
# needs the streaming_realtime capability
import numpy as np
import qector_mega as qm

checks = [[i, i + 1] for i in range(4)]
stream = qm.StreamingDecoder(checks, n_qubits=5, window=3)
stream.push_round(np.zeros(4, dtype=np.uint8))
before = stream.rounds_ingested
try:
    stream.push_round(np.zeros(3, dtype=np.uint8))
except qm.NativeError as exc:
    print(type(exc).__name__)
print("before and after", before, stream.rounds_ingested)
stream.reset()
print("after reset", stream.rounds_ingested)
```

```text
LengthMismatchError
before and after 1 1
after reset 0
```

The rejected row leaves the counter unchanged. That gives the caller a chance to recover the missing measurement. Replacing the missing value by zero would assert that the sensor reported agreement. Resetting discards history, so reserve it for a new sequence. The [error guide](/blog/30HandlingDecoderErrors/) covers how to record a failed attempt separately from its replacement.

## How to pick a window

A larger window retains more evidence before committing an early decision. It also retains more state and may delay feedback. Compare candidate sizes on the same histories. Record when each decision becomes available as well as whether the final logical result is correct. The best size for an offline analysis may miss a live deadline.

The release study compared windowed and full-history matching on toric codes with both data and measurement errors. The difference ranged from 6 fewer to 13 more failures per 10,000 shots. Fifteen of the sixteen comparisons fell within two standard errors. These figures describe the sampled workloads. They do not establish equivalence for every history.

## Reconcile the last correction

In the six-round example the first committed middle flip appears on the fourth push. Compare the total after closing with the XOR of every printed increment. In this history they agree. An implementation that simply remembers the most recent increment would instead report five zeros, since the last push commits nothing.

Now imagine keeping only the first three rows and closing immediately. The extra leftmost reading is still present on that third row. Treating it as a perfect final measurement imposes a different constraint from the one in the six-round example. A truncated history can therefore change the meaning of the observations as well as the amount of evidence available.

For recorded data, keep a separate marker for the genuine final readout. A file ending, a network connection closing and a completed measurement are three different events. If a recording ends early, preserve that status alongside the partial history. Count incomplete histories when reporting how often the experiment produced a usable result.

## Limits

The hand-built history illustrates a persistent error and one faulty reading. It cannot estimate an error rate. The counter test checks one invalid input. Neither example measures a feedback deadline, tests a physical controller or validates the assumption of a perfect final readout on a device. A correction that satisfies the final checks can still leave a logical flip.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
