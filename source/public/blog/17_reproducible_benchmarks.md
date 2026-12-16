# What to save before you publish a decoder benchmark

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

You have the same code distance, noise probability, seed and decoder version as a colleague. Your failure count still differs. Where do you start looking?

A useful benchmark leaves a trail of intermediate objects. First compare the actual circuit. Then compare the detector error model, the sampled rows and the predictions. A discrepancy early in that sequence can explain every later difference. A single number at the end gives you no way to locate the first disagreement.

## Write down the experiment before running it

A memory experiment stores an encoded bit through repeated measurements. Distance describes the code and rounds describe the duration. A noise probability needs a location as well as a value. Applying depolarizing noise after Clifford gates defines a different workload from flipping data between rounds.

Choose a stopping rule. A fixed number of shots is straightforward to replay. If you stop after observing a chosen number of failures, save the actual row count and the size of the last batch. A worker may have completed more rows than were needed to reach the target.

Define the unit you will score. Here one shot fails when at least one predicted logical observable differs from the sampled value. A refusal would stop the script. A larger study should state how refusals affect totals before any results are examined.

## Make a small record in memory

Use Stim, NumPy and QECTOR Mega 5.0.0 in one interpreter with no key. We use the circuit's detector sampler so that the truth and the inputs come from the same run. The order of rows is part of the record.

```python
import hashlib
import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_x", distance=3, rounds=4,
    after_clifford_depolarization=0.004,
)
model = circuit.detector_error_model(decompose_errors=True)
det, obs = circuit.compile_detector_sampler(seed=7).sample(
    shots=512, separate_observables=True)
x = np.ascontiguousarray(det, dtype=np.uint8)
y = np.ascontiguousarray(obs, dtype=np.uint8)
print("versions", qm.__version__, stim.__version__, np.__version__)
print("inputs", x.shape, "truth", y.shape)
```

```text
versions 5.0.0 1.16.0 2.5.5
inputs (512, 32) truth (512, 1)
```

A seed records a request to a generator. To replay a particular sample exactly, preserve the resulting bytes as well. Changing the sampling implementation or its call boundaries can change a sequence even when you keep the seed. The example below uses a dictionary as a stand-in for files.

## Include shape and type in a fingerprint

A hash function maps a sequence of bytes to a short fingerprint. If you reshape twelve bytes into three rows of four instead of four rows of three, the raw byte sequence can stay identical. Include the array shape, element type and layout in your record. We make the layout explicit by writing rows in C order.

```python
def record(a):
    return a.shape, a.dtype.str, a.tobytes(order="C")

def fingerprint(a):
    shape, dtype, payload = record(a)
    header = f"{shape}|{dtype}|C|".encode()
    return hashlib.sha256(header + payload).hexdigest()

archive = {"circuit": str(circuit), "model": str(model),
           "events": record(x), "truth": record(y)}
print("copy agrees", fingerprint(x) == fingerprint(x.copy()))
print("row shift agrees", fingerprint(x) == fingerprint(np.roll(x, 1, axis=0)))
print("reshape agrees", fingerprint(x) == fingerprint(x.reshape(-1)))
```

```text
copy agrees True
row shift agrees False
reshape agrees False
```

The row shift keeps the number of ones and the frequency of each syndrome unchanged. A summary of the input distribution could miss it entirely. If the truth rows remain in their original positions, a prediction can be compared with the outcome of an unrelated shot.

Keep the full digests with the experiment. A fingerprint can tell you whether the files you received match an expected record. It cannot reconstruct a missing file or certify that the original circuit represented the experiment you intended.

## Rebuild and compare

Read the model text into a fresh decoder and reconstruct the arrays from their recorded shape, data type and payload. The copy makes writable storage independent of the byte string. Check the prediction itself before reducing it to a count.

```python
def restore(item):
    shape, dtype, payload = item
    return np.frombuffer(payload, dtype=dtype).reshape(shape).copy()

def predict(text, events):
    dec = qm.DemDecoder.from_dem_str(text)
    return dec.decode_batch_to_observables(events)

original = predict(str(model), x)
replay = predict(archive["model"], restore(archive["events"]))
truth = restore(archive["truth"])
assert replay.shape == truth.shape
print("same prediction bytes", fingerprint(original) == fingerprint(replay))
print("wrong shots", np.any(replay != truth, axis=1).sum())
```

```text
same prediction bytes True
wrong shots 3
```

This is a replay of saved inputs. Regenerating the circuit from a written specification is a separate check. If the circuit text differs, inspect the operations and noise instructions. Two descriptions can be equivalent even when their text differs. If the model text differs, compare detector numbering, decomposition and observable labels before comparing decoder output.

## A count that survives a mistake

Imagine two files containing the indices of the failed shots. A one-row shift of the second file can preserve the total number of failures exactly. This can happen after a leading row is lost and an earlier row is appended at the end to fill the batch. We can simulate the mistake on the Boolean failure flags without changing a single sampled event.

```python
flags = np.any(replay != truth, axis=1)
shifted = np.roll(flags, 1)
print("totals", int(flags.sum()), int(shifted.sum()))
print("disagreeing rows", int(np.count_nonzero(flags != shifted)))
```

```text
totals 3 3
disagreeing rows 6
```

Here the totals offer no warning at all. A comparison of row identifiers would catch the shift before any statistical analysis. In a real comparison two different algorithms could also have equal counts on different rows for perfectly legitimate reasons. To distinguish an alignment problem from a decoding difference, compare the inputs and identifiers first, then the predictions. Do this before sorting or joining files by the displayed shot number, which may restart at zero for each worker.

Keep one identifier for the original batch and another for the position within it. A pair of integers takes little space beside the measurements. If a failed shot is retried, attach the attempt number separately so the observation still has one identity.

## Record the work around the decoder

For a throughput study, specify whether construction and transfers are included. Record the number of processes, the [thread settings](/blog/34BatchThreads/), the batch size and the order of calls. A warm process with a reusable model and a command that builds a model for each request answer different operational questions.

For an accuracy study, keep the predictions from each method on the same rows. The [paired test](/blog/26PairedDecoderBenchmarks/) needs the shots on which only one decoder failed. Publish the number of trials and an [interval for the rate](/blog/27ShotsAndConfidence/) so another group can judge the resolution of the experiment.

When archiving another run, keep its original file intact. Save the replay as a second record, then compare the two. Overwriting the input record with a successful regeneration would erase the evidence needed to explain a later discrepancy.

## Limits

The demonstration replays one in-memory record in the same process. It does not test persistence across versions, hardware or operating systems. The example contains no performance measurement. A successful replay checks consistency of this pipeline and does not constitute independent reproduction of the published release tests.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
