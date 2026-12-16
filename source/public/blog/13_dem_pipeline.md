# From a Stim circuit to a logical prediction

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874)

A row of detector readings tells you which comparisons surprised you. The quantity you want to know may be a single bit at the end of a circuit. How does a decoder get from one to the other?

Stim can describe a circuit in terms of the faults that change its detectors and logical observables. This description is a detector error model, usually shortened to DEM. It supplies the link between the evidence that is available to a decoder and the outcome that the decoder has to predict.

## Read a three-line model

Consider two detectors and one logical observable. Imagine three possible fault mechanisms. One flips the first detector, one flips both, and the last flips the second detector and the logical observable. Each acts independently with probability one percent in this model.

The following blocks run together with Stim, NumPy and QECTOR Mega 5.0.0. The decoder needs no key. The numbers after D identify detectors. L0 represents a flip of logical observable zero relative to its reference value.

```python
import numpy as np
import stim
import qector_mega as qm

small = stim.DetectorErrorModel("""
    error(0.01) D0
    error(0.01) D0 D1
    error(0.01) D1 L0
""")
decoder = qm.DemDecoder.from_dem_str(str(small))
events = np.array([[0, 0], [1, 0], [0, 1], [1, 1]], dtype=np.uint8)
print(decoder.num_detectors, decoder.num_observables)
print(decoder.decode_batch_to_observables(events).ravel())
```

```text
2 1
[0 0 1 0]
```

Look at the third row. Only D1 fired. The last mechanism explains it by itself and flips L0. The first two mechanisms together also explain it, because their D0 contributions cancel. That pair leaves L0 alone. At the probabilities above, the single mechanism is the cheaper explanation.

This ambiguity is the reason a prediction can be wrong even when every detector is explained. A detector model describes possible consequences of faults. It cannot tell you which fault was actually sampled on a particular shot.

## Define the memory experiment

A memory experiment prepares an encoded state, measures checks for several rounds and reads the data out. The distance controls the size of the code. The number of rounds controls how long we keep it running. These parameters happen to be equal below, but they have different meanings.

The generated circuit adds depolarizing noise after Clifford gates. We have left the other optional noise parameters at their defaults. When recording a physical error probability, include the location where you applied it. A probability on every gate describes a different experiment from the same number applied only to data between rounds.

```python
circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=3, rounds=3, after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(str(dem))
print("detectors", circuit.num_detectors, dec.num_detectors)
print("observables", circuit.num_observables, dec.num_observables)
print("method", dec.method)
```

```text
detectors 24 24
observables 1 1
method sparse_blossom
```

A single circuit fault can flip more than two detectors. A graph matcher needs pieces that each affect at most two. Asking Stim to decompose errors requests such a representation where possible. Components separated by a caret in one error instruction share a mechanism. Treating them independently can discard useful information. The [correlated matching article](/blog/24SparseBlossomSoftOutput/) explains the extra pass.

An undecomposed model can take a different route through the decoder. Inspect the method after construction and check `hyperedge_route` if a mechanism touches more than two detectors. A different method changes the interpretation of a benchmark.

## Keep the answer key out of the inputs

Sample the circuit once. The detector sampler can return two arrays with identical row order. Give only the first array to the decoder. Convert it to contiguous unsigned bytes so one entry represents one detector reading. The second array stays aside until scoring.

```python
sampler = circuit.compile_detector_sampler(seed=7)
raw, truth = sampler.sample(shots=2000, separate_observables=True)
inputs = np.ascontiguousarray(raw, dtype=np.uint8)
predicted = dec.decode_batch_to_observables(inputs)
assert predicted.shape == truth.shape
failed = np.any(predicted != truth, axis=1)
print(inputs.shape, predicted.shape)
print("failed shots", int(failed.sum()), "of", len(failed))
```

```text
(2000, 24) (2000, 1)
failed shots 11 of 2000
```

The shape assertion prevents a particularly confusing error. If one array has shape (2000,) and the other has shape (2000, 1), NumPy can compare each entry with every entry in the other array. The resulting square matrix still contains plausible-looking Boolean values. Comparing shapes first costs very little.

The reduction along axis one counts a shot once when any predicted observable is wrong. Here there is only one observable. With several logical bits, counting individual wrong bits would give a different denominator. State the [logical error metric](/blog/15LogicalErrorRates/) before comparing results.

## Inspect a failure without resampling

The batch retained both arrays, so you can examine the first mismatch without asking the generator for the same noise a second time. Reuse the decoder and compare a single-row call with the corresponding batch prediction.

```python
indices = np.flatnonzero(failed)
if indices.size:
    j = int(indices[0])
    again = dec.decode_to_observables(inputs[j])
    print("fired detectors", np.flatnonzero(inputs[j]).tolist())
    print("single agrees with batch", np.array_equal(again, predicted[j]))
    print("prediction", predicted[j].tolist(), "truth", truth[j].astype(int).tolist())
else:
    print("no mismatches in sample")
```

```text
fired detectors [5, 8, 9, 13]
single agrees with batch True
prediction [1] truth [0]
```

A match between call paths rules out one possible explanation for that particular failure. The inference can be consistent and still select the wrong logical class. Resist the temptation to adjust the probabilities until this row is repaired and then report the improved count on the original sample. Once the row influences the tuning it belongs to development data. Score the revised method on fresh shots.

A mismatch between call paths would call for a different investigation. Save the exact detector bytes, check whether both calls have the same options and repeat with a one-row batch. This separates changes in shape from changes in the other rows.

## Save enough to replay a failure

Keep the circuit text, the actual DEM, the decoder options and the row index. Store the sampled detector and observable arrays together with their ordering. A seed helps repeat the example in a compatible environment, but changes to the sampler, vector instructions or how calls are split can change a seeded sample.

If you compare two algorithms, reuse those arrays. If you compare two models of the same circuit, make sure they use the same detector numbering. Equal column counts alone cannot catch a permutation. The [integration example](/blog/20EcosystemIntegration/) checks the packed representation used by sinter against the byte-per-detector path.

For this sample the separate call reproduced the batch prediction on the first failed shot. The prediction was one and the sampled logical flip was zero. The saved detector positions let you inspect this decision directly.

## Limits

The first model is a teaching example with three independent mechanisms. The second is a small simulated memory circuit at one noise setting. Neither establishes a hardware error rate or a threshold. A successful decomposition does not imply that the components of a fault occur independently. The printed count belongs to this sample and can change with the sampling environment.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
