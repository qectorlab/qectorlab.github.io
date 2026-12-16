# Logical error rate: say exactly what you counted

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184)

The logical error rate is the number most decoder comparisons end with. It looks like one number. It is a fraction, failures over shots, and each word hides a choice: what counts as a failure, how long a shot lasts, which logical bit was watched, and which shots made it into the denominator.

Two careful people can measure the same decoder on the same code and report rates that differ by a large factor, only because they made these choices differently. Neither is wrong. A rate with no label is.

This article goes through the choices one by one, gives the standard conversion between a rate per shot and a rate per round, and ends with three mistakes that are easy to make in NumPy. Every example runs with core classes, no key.

## 1. A failure is a wrong prediction of the sampled observable

A *memory experiment* prepares an encoded bit, measures the checks of the code for some number of rounds, and reads the bit out. One run of the whole circuit is a *shot*. A simulator such as Stim records two things for each shot:

- the *detection events*: which check outcomes changed from one round to the next. This is all the decoder sees;
- the *observable flip*: whether the encoded bit actually ended up flipped. The decoder never sees it.

The decoder predicts the observable flip from the detection events. The shot is a *failure* when the prediction differs from the sampled value. The logical error rate is the number of failures divided by the number of shots.

Two shortcuts give a different, wrong number.

- **Comparing the correction with the true error, bit by bit.** Many different corrections have the same effect on the encoded bit. A correction can differ from the true error and still be right.
- **Counting a shot as a success because the correction clears the syndrome.** A correction can satisfy every check and still flip the encoded bit. [A decoder can satisfy every check and still lose the logical bit](/blog/25SyndromeAudit/) shows this on five bits.

A decode that ends in an exception is still a shot. The release tests of QECTOR Mega count a typed refusal as a failure and report it in a separate column. Dropping such shots would make the rate look better than it is.

## 2. Which observable, which basis

An encoded qubit can fail in two ways: its logical Z value can flip, or its logical X value can. One memory experiment watches one of them. Stim's `rotated_memory_z` task prepares and measures in the Z basis, so its single observable is logical Z. It notices a flipped logical bit and is blind to a flipped logical phase. A `rotated_memory_x` task watches the other one. The two rates need not be equal, so a report names the basis.

A code that stores several logical qubits has several observables per basis. The gross code [[144, 12, 12]] stores twelve. Section 4 shows what changes then.

## 3. Per shot and per round

The rate per shot, $\varepsilon_{\text{shot}}$, grows with the length of the experiment: more rounds give more chances to fail. To compare experiments of different lengths, people quote a rate per round, $\varepsilon_{\text{round}}$.

The standard conversion assumes that every round flips the observable independently with the same probability $\varepsilon_{\text{round}}$. After $r$ rounds the observable is wrong when the number of flips is odd, which gives

$$
\varepsilon_{\text{shot}} = \frac{1 - (1 - 2\,\varepsilon_{\text{round}})^{r}}{2},
\qquad
\varepsilon_{\text{round}} = \frac{1 - (1 - 2\,\varepsilon_{\text{shot}})^{1/r}}{2}.
$$

For small rates this is close to $\varepsilon_{\text{shot}} / r$. The conversion applies under three conditions.

- **One observable.** The formula describes one bit that is either right or wrong.
- **A rate per shot below one half.** At one half the prediction is no better than a coin toss, and above it the formula breaks down.
- **Rounds that behave alike.** The first and the last round differ from the ones in between, because of preparation and readout. For a short experiment the result is therefore approximate. A more careful estimate measures several lengths and fits the decay of $1 - 2\,\varepsilon_{\text{shot}}$.

Always print $r$ next to a rate per round. The release test report notes that the points where its curves for neighbouring distances cross move when the rates are normalised per round. Both conventions are legitimate. An unlabelled one cannot be compared with anything.

## 4. Several observables

With more than one observable there are two natural counts. Either a shot fails when *any* observable is predicted wrong, or each observable gets its own failure count. The code blocks of this article belong to one file, in order. This first one builds a small error model with two observables, samples it and counts both ways.

```python
import numpy as np
import stim
import qector_mega as qm

model = stim.DetectorErrorModel("""
    error(0.1) D0 L0
    error(0.1) D0 D1
    error(0.1) D1
    error(0.05) D2 L1
    error(0.05) D2 D3
    error(0.05) D3
""")
events, truth, _ = model.compile_sampler(seed=7).sample(4000)
decoder = qm.DemDecoder.from_dem_str(str(model), method="sparse_blossom")
predicted = decoder.decode_batch_to_observables(events.astype(np.uint8))
wrong = predicted != truth                       # shape (4000, 2)

print("failures of each observable:", wrong.sum(axis=0).tolist())
print("shots with any observable wrong:", int(wrong.any(axis=1).sum()))
print("shots with both wrong:", int(wrong.all(axis=1).sum()))
```

It prints:

```text
failures of each observable: [113, 23]
shots with any observable wrong: 135
shots with both wrong: 1
```

The same 4,000 shots give three honest rates: 113, 23 or 135 failures. The "any" count is never smaller than the largest single count and never larger than their sum. Here it is 113 + 23 − 1, because one shot has both observables wrong. Say which count you report. The conversion of section 3 applies to each observable on its own, not to the "any" count.

## 5. An interval for the count

A count of failures is a sample. With the same decoder and a new set of shots the count would be a little different. A *Wilson interval* turns $k$ failures in $n$ shots into a range that covers the true rate in about 95 % of experiments. With $\hat p = k / n$ and $z = 1.96$ its two ends are

$$
\frac{\hat p + \dfrac{z^2}{2n} \pm z \sqrt{\dfrac{\hat p\,(1 - \hat p)}{n} + \dfrac{z^2}{4 n^2}}}{1 + \dfrac{z^2}{n}}.
$$

`qm.py_wilson_score_interval(k, n)` computes it. The failures come first and the shots second, and it returns the pair `(low, high)`.

```python
for failures, shots in ((10, 1000), (0, 1000)):
    low, high = qm.py_wilson_score_interval(failures, shots)
    print(f"{failures} failures in {shots} shots: {low:.5f} to {high:.5f}")

try:
    qm.py_wilson_score_interval(1000, 10)        # arguments swapped
except qm.NativeError as exc:
    print(type(exc).__name__ + ":", exc)
```

It prints:

```text
10 failures in 1000 shots: 0.00544 to 0.01831
0 failures in 1000 shots: 0.00000 to 0.00383
ConfigError: wilson_score_interval: k 1000 > n 10 (successes cannot exceed trials)
```

Ten failures in 1,000 shots is "1 %", with a range from 0.54 % to 1.83 %. Zero failures is not a rate of zero: 1,000 clean shots only show that the rate is below 0.38 %. Swapped arguments are refused, because failures cannot exceed shots. The article on [shots and confidence](/blog/27ShotsAndConfidence/) covers the choice of $n$.

To put an interval on a rate per round, convert both ends. The conversion of section 3 is increasing, so the ends stay in order.

## 6. One experiment at two lengths

The next block runs a distance-3 rotated surface code memory in the Z basis, once with 3 rounds and once with 9. Every noise parameter of Stim's generator is set to 0.4 %. Each run has 5,000 shots.

```python
def per_round(rate_per_shot, rounds):
    """Rate per round of one observable, from its rate per shot."""
    return (1 - (1 - 2 * rate_per_shot) ** (1 / rounds)) / 2

def memory_run(rounds, shots=5000, p=0.004, seed=7):
    circuit = stim.Circuit.generated(
        "surface_code:rotated_memory_z", distance=3, rounds=rounds,
        after_clifford_depolarization=p, before_round_data_depolarization=p,
        before_measure_flip_probability=p, after_reset_flip_probability=p)
    assert circuit.num_observables == 1
    dem = circuit.detector_error_model(decompose_errors=True)
    events, truth = circuit.compile_detector_sampler(seed=seed).sample(
        shots, separate_observables=True)
    decoder = qm.DemDecoder.from_dem_str(str(dem), method="sparse_blossom")
    predicted = decoder.decode_batch_to_observables(events.astype(np.uint8))
    assert predicted.shape == truth.shape == (shots, 1)
    return predicted, truth

for rounds in (3, 9):
    predicted, truth = memory_run(rounds)
    shots = len(truth)
    failures = int(np.any(predicted != truth, axis=1).sum())
    low, high = qm.py_wilson_score_interval(failures, shots)
    print(f"{rounds} rounds: {failures} failures in {shots} shots")
    print(f"  per shot : {failures / shots:.2%}   interval {low:.2%} to {high:.2%}")
    print(f"  per round: {per_round(failures / shots, rounds):.3%}  "
          f"interval {per_round(low, rounds):.3%} to {per_round(high, rounds):.3%}")
```

With `qector-mega` 5.0.0 and `stim` 1.16.0 this prints:

```text
3 rounds: 54 failures in 5000 shots
  per shot : 1.08%   interval 0.83% to 1.41%
  per round: 0.363%  interval 0.278% to 0.473%
9 rounds: 156 failures in 5000 shots
  per shot : 3.12%   interval 2.67% to 3.64%
  per round: 0.357%  interval 0.304% to 0.418%
```

Same code, same noise, same decoder. Per shot, the two runs differ by a factor of 2.9 and their intervals do not overlap. Per round they agree, 0.363 % against 0.357 %, well inside each other's interval. A table that listed "1.08 %" and "3.12 %" with no round count would suggest two different decoders.

Three details of the script matter. The observable array comes from the sampler, never from the decoder. The failure count is printed before any rate. And the two `assert` lines check that there is one observable and that the two arrays have the same shape, which is the subject of the first mistake below.

## 7. Three common mistakes

**The (shots, 1) trap.** Stim returns the observables with shape `(shots, 1)`. If a prediction array is flattened to shape `(shots,)`, NumPy does not complain when the two are compared. It compares every prediction with every shot.

```python
predicted, truth = memory_run(rounds=3)
flat = predicted[:, 0]                     # shape (5000,)
wrong = flat != truth                      # truth has shape (5000, 1)
print("shapes:", flat.shape, truth.shape, "->", wrong.shape)
print("mean of that comparison:", f"{wrong.mean():.2%}")
print("true failure rate:      ", f"{np.any(predicted != truth, axis=1).mean():.2%}")
```

It prints:

```text
shapes: (5000,) (5000, 1) -> (5000, 5000)
mean of that comparison: 14.55%
true failure rate:       1.08%
```

The wrong number is a plausible-looking error rate, which is why the mistake survives. Compare arrays of equal shape and assert the shape first.

**Different noise models under the same "p".** The run above puts 0.4 % on four kinds of fault: gates, data qubits at the start of each round, measurements and resets. An experiment that sets only one of them to 0.4 %, or one that flips data qubits and measures the checks perfectly, is a different experiment with a different rate. The detector error model given to the decoder must also be the one the shots were sampled from. Compare two decoders only on the same circuit, and best on the same shots, as in [How to compare two decoders on the same 2,000 shots](/blog/26PairedDecoderBenchmarks/).

**Forgetting discarded shots.** Some pipelines drop shots: a confidence threshold, a timeout, a filter on the input. The rate of the kept shots answers a different question from the rate of all shots. In the release tests, at distance 11 and a physical error rate of 0.3 %, discarding the least confident 1 % of shots lowers the logical error rate of the rest from $2.5 \times 10^{-4}$ to $5 \times 10^{-6}$. Both numbers are correct, and the second is meaningless without the 1 %. Report the number of discarded shots next to the failures. The article on [post-selection with a gap threshold](/blog/28PostSelectionThreshold/) treats this case.

## 8. Limits

- The example uses one distance, one noise level, one seed and 5,000 shots per length. It illustrates the bookkeeping. It is not a measurement of a decoder.
- The per-round conversion is a model. Two lengths agreeing within their intervals is consistent with it and does not prove it. A fit over many lengths was not done here.
- A Wilson interval covers the sampling noise of independent shots. It does not cover a wrong noise model, a scoring bug or a biased choice of which runs to report.
- The post-selection figure is quoted from the release tests, which ran on one host and have not been reproduced by an independent group. No threshold value is claimed for any decoder.

## References

- The statistics helpers and the reporting checklist: [user manual, doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- How refusals and discarded shots are counted in the release tests: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- E. B. Wilson, "Probable inference, the law of succession, and statistical inference", Journal of the American Statistical Association 22, 209–212 (1927).
- C. Gidney, "Stim: a fast stabilizer circuit simulator", Quantum 5, 497 (2021).
