# Matching in version 5: the same answers as PyMatching, and three additions

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184)

For surface codes, minimum-weight matching is the standard decoder, and PyMatching 2.4.0 is the implementation everyone compares against. An exact matcher cannot be more accurate than another exact matcher: both find a minimum-weight solution. So the questions for a new one are narrower. Does it give the same answers? Is it faster or slower, and where? What does it add?

This article goes through the release tests for `SparseBlossomDecoder` and the three additions built on it.

## 1. The same failing shots

The benchmark covers 98 points of the rotated surface code under circuit-level noise, from distance 3 to distance 99. The largest has 970,200 detectors.

At all 98 points, sparse blossom fails exactly the shots PyMatching fails. [Sparse blossom, explained](/blog/03SparseBlossomEventDriven/) describes the algorithm and repeats this comparison at a size that runs on a laptop.

In other sweeps the two can differ on a single shot. Eleven such shots were examined: each had a complementary gap of 0, which means two corrections of exactly equal weight existed and the two libraries picked different ones. Neither choice is more correct.

## 2. Faster per shot, slower to build

- **Per-shot latency.** The median latency is 1.08 to 8.94 times lower than PyMatching's, with a median ratio of 1.58. At the 99.9th percentile it is 1.15 to 2.43 times lower.
- **Batches on one thread.** Throughput ranges from 0.88 to 1.84 times PyMatching's, with a median of 1.31. Below 1 means PyMatching was faster at that point.
- **Eight threads.** Throughput scales 3.4 to 4.6 times, which is 0.99 to 1.53 times that of eight PyMatching processes, using one sixth to one third of their memory.

Where PyMatching is better:

- **Building the decoder.** At distance 59 and above, construction takes 5.5 to 8.4 times as long as in PyMatching.
- **Memory while building.** Peak memory is 4.1 to 4.4 times PyMatching's at distances 21 to 51.

The practical rule: build the decoder once per error model and reuse it. Never build it inside the loop over shots.

## 3. First addition: correlated matching

A depolarizing error can flip an X-type and a Z-type check at once. Plain matching decodes the two kinds separately and ignores that link. Correlated matching uses the result of the first pass to adjust the weights of the second.

Turn it on with `enable_correlations=True` in `DemDecoder.from_dem_str`. At a physical error rate of 0.5 % and 100,000 shots:

| Distance | Failures, plain matching | Failures, correlated | Ratio |
|---|---|---|---|
| 15 | 308 | 59 | 5.2 |
| 17 | 223 | 30 | 7.4 |
| 19 | 158 | 15 | 10.5 |
| 21 | 108 | 7 | 15.4 |

Against PyMatching's own correlated mode, the two are statistically tied from distance 5 up, with throughput 0.75 to 1.90 times PyMatching's (median 1.38). [Decoding X and Z together](/blog/31CssCorrelatedMatching/) explains where the extra information comes from.

## 4. Second addition: a confidence score

`SoftOutputDecoder` returns, with each prediction, the *complementary gap*: how much heavier the best correction of the opposite logical class is. A small gap means the decoder could barely tell the two classes apart.

That makes post-selection possible: discard the shots with the smallest gaps and keep the confident ones. At distance 11 and an error rate of 0.3 %, discarding the least confident 1 % of shots lowers the logical error rate of the rest from $2.5 \times 10^{-4}$ to $5 \times 10^{-6}$.

One caution. The gap ranks shots well, but it is not a calibrated probability. Turning it into a probability with $1 / (1 + e^{\text{gap}})$ overstates confidence above about 3 nats: between 4 and 14 nats, the observed failure rate was 1.4 to 7.6 times the predicted one. Use the gap to rank and to set a threshold; [choosing a gap threshold](/blog/28PostSelectionThreshold/) shows how to pick one without fooling yourself.

## 5. Third addition: decoding rounds as they arrive

A real experiment produces syndrome rounds continuously. `StreamingDecoder` decodes a sliding window of rounds, commits the early part of the correction and carries the rest forward, instead of waiting for the whole history.

Compared with matching on the full history, windowed decoding differed by −6 to +13 logical failures per 10,000 shots on toric codes under phenomenological noise. In 15 of the 16 tested rows the difference was within two standard errors; in the sixteenth, $z = 2.2$.

Nothing is proved about the windowed decoder beyond faithfulness. It needs the `streaming_realtime` licence capability. [Decoding in windows](/blog/32StreamingWindows/) goes through the idea and the classes.

## 6. Try the confidence score yourself

`SoftOutputDecoder` needs no licence key. This example decodes 20,000 shots of a distance-5 memory experiment, then discards the 1 % with the smallest gap:

```python
import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
sampler = circuit.compile_detector_sampler(seed=42)
dets, obs = sampler.sample(20_000, separate_observables=True)

soft = qm.SoftOutputDecoder.from_dem_str(str(dem))
pred = np.empty(len(dets), dtype=np.uint8)
gap = np.empty(len(dets))
for i, shot in enumerate(dets.astype(np.uint8)):
    p, g = soft.decode_with_gap(shot)
    pred[i], gap[i] = p[0], g[0]

wrong = pred != obs[:, 0]
keep = gap > np.quantile(gap, 0.01)  # drop the least confident 1 %
print("all shots:       ", int(wrong.sum()), "/", len(wrong))
print("after discarding:", int(wrong[keep].sum()), "/", int(keep.sum()))
```

With `qector-mega` 5.0.0 and `stim` 1.16.0 this prints:

```text
all shots:        85 / 20000
after discarding: 35 / 19799
```

The 201 discarded shots contained 50 of the 85 logical failures. This small circuit is far from the distance-11 point quoted above, so the size of the effect differs, but the behaviour is the same: failures concentrate among the low-gap shots.

To run sweeps over many circuits, pass `custom_decoders=qector_decoders()` from `qector_mega.sinter_plugin` to sinter, as in step 5 of the [tutorial](/getting-started/).

## 7. Limits

- Every figure comes from one host: an Intel Xeon at 2.00 GHz with 8 virtual CPUs. No outside group has reproduced the measurements yet.
- PyMatching builds a decoder faster and with less memory, and its one-thread batch throughput is higher at distances 7 to 11.
- The correlated mode is tied with PyMatching's on failures from distance 5 up; its throughput is below PyMatching's at the low end of the measured range.
- The gap is not a calibrated probability, and nothing is proved about the windowed decoder beyond faithfulness.
- No threshold value is claimed for any decoder.

## References

- Complete tables and confidence intervals: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- What is proved about each decoder: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
