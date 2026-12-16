# Throwing away the doubtful shots: how to choose a gap threshold

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013) · [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874)

A decoder always answers. It answers when the syndrome points clearly to one explanation, and it answers when two explanations with opposite consequences are almost equally likely. The second kind of shot is where most logical errors come from.

Some experiments can afford to discard those doubtful shots and keep the rest. This is *post-selection*. `SoftOutputDecoder` gives the score that makes it possible, and [the article on matching in version 5](/blog/24SparseBlossomSoftOutput/) showed the basic effect. This one is about what goes wrong in practice: choosing the threshold, and reporting the result without flattering yourself. Every example runs with no licence key.

## 1. What the gap measures

A matching decoder works on a list of error mechanisms. Each mechanism has a probability $p_j$ and a *weight* $w_j = \ln\frac{1-p_j}{p_j}$: rare errors are heavy. The decoder returns a lightest set of mechanisms that explains the detectors that fired, and from it a prediction: did the logical observable flip or not?

The *complementary gap* asks one more question. What is the lightest explanation that predicts the opposite? The gap is the difference between the two weights:

$$
\text{gap} = W_{\text{best, opposite prediction}} - W_{\text{best}} \;\ge\; 0 .
$$

Weights are natural logarithms, so the gap is in *nats*. A gap near zero means the decoder nearly chose the other answer. A large gap means the alternative needed many more errors.

A model with three mechanisms is small enough to check by hand. Each has probability 0.1. The first fires detector D0, the second fires D0 and D1, the third fires D1 and flips the observable L0.

```python
import math

import numpy as np
import stim
import qector_mega as qm

tiny = qm.SoftOutputDecoder.from_dem_str(
    "error(0.1) D0\n"
    "error(0.1) D0 D1\n"
    "error(0.1) D1 L0\n"
)
print(f"weight of one mechanism: ln(0.9 / 0.1) = {math.log(9):.3f} nats")
for events in ([0, 0], [1, 0], [0, 1], [1, 1]):
    prediction, gap = tiny.decode_with_gap(np.array(events, dtype=np.uint8))
    print(f"detectors {events}   predicted flip {prediction[0]}   gap {gap[0]:.3f} nats")
```

It prints:

```text
weight of one mechanism: ln(0.9 / 0.1) = 2.197 nats
detectors [0, 0]   predicted flip 0   gap 6.592 nats
detectors [1, 0]   predicted flip 0   gap 2.197 nats
detectors [0, 1]   predicted flip 1   gap 2.197 nats
detectors [1, 1]   predicted flip 0   gap 2.197 nats
```

Take the second line. D0 alone fired. The lightest explanation is the first mechanism, with no flip. The lightest explanation *with* a flip is the second and third mechanisms together: two weights instead of one. The gap is one weight, 2.197 nats. In the first line nothing fired, and the only explanation with a flip needs all three mechanisms: a gap of three weights.

`decode_with_gap` takes one shot as a `uint8` array (Stim's boolean arrays must be converted) and returns two arrays, each with one entry per observable. If no correction with the opposite prediction exists at all, the gap is `inf`.

## 2. A table of thresholds

Now a real case: a distance-5 surface-code memory experiment with circuit-level noise at 0.5 %. The detector error model must be graph-like, so ask Stim for `decompose_errors=True`; a model with hyperedges is refused with a `ConfigError`. The batch method `decode_batch_packed_with_gaps` takes Stim's bit-packed layout and returns packed predictions and a `(shots, num_observables)` array of gaps.

The blocks of this article belong to one file. This one decodes 5,000 seeded shots and prints, for several thresholds, how many shots survive and how many of the survivors are failures.

```python
p = 0.005
circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=p,
    before_round_data_depolarization=p,
    before_measure_flip_probability=p,
    after_reset_flip_probability=p,
)
dem = circuit.detector_error_model(decompose_errors=True)
soft = qm.SoftOutputDecoder.from_dem_str(str(dem))  # build once, reuse


def sample_and_decode(seed, shots=5_000):
    """One independent sample: the gap of every shot, and whether it failed."""
    events, truth = circuit.compile_detector_sampler(seed=seed).sample(
        shots, separate_observables=True
    )
    packed = np.packbits(events, axis=1, bitorder="little")
    predicted, gaps = soft.decode_batch_packed_with_gaps(packed, soft.num_detectors)
    wrong = (predicted[:, 0] & 1) != truth[:, 0]
    return gaps.min(axis=1), wrong  # a shot is as doubtful as its least certain observable


gap_a, wrong_a = sample_and_decode(seed=7)
print("threshold   kept  discarded  failures  rate of the kept shots")
for threshold in (0, 1, 2, 3, 4, 5, 6, 8, 10):
    keep = gap_a >= threshold
    kept, fails = int(keep.sum()), int(wrong_a[keep].sum())
    print(f"{threshold:9d} {kept:6d} {1 - kept / len(keep):10.1%} {fails:9d} {fails / kept:12.2e}")
```

With `qector-mega` 5.0.0 and `stim` 1.16.0 it prints:

```text
threshold   kept  discarded  failures  rate of the kept shots
        0   5000       0.0%        78     1.56e-02
        1   4922       1.6%        43     8.74e-03
        2   4829       3.4%        22     4.56e-03
        3   4731       5.4%        12     2.54e-03
        4   4576       8.5%         8     1.75e-03
        5   4360      12.8%         3     6.88e-04
        6   4080      18.4%         1     2.45e-04
        8   3458      30.8%         0     0.00e+00
       10   2946      41.1%         0     0.00e+00
```

The first row is ordinary decoding: 78 failures in 5,000 shots. Discarding the 1.6 % of shots below 1 nat removes 35 of those 78 failures. At 5 nats, one shot in eight is gone and 3 failures remain. The failures really do concentrate at small gaps.

The table also shows the trap. Somewhere in it is a row that looks as good as you like. At 8 nats there are no failures at all. If you pick the row after looking at it, the number in that row is no longer a measurement.

## 3. Choose on one sample, report on another

The honest protocol has three steps.

1. **Fix the rule before looking.** Here: the smallest threshold, on a grid of half nats, at which the kept shots fail at most once per 1,000.
2. **Apply the rule to a first sample** to get a threshold. That sample is now used up.
3. **Report the result on a second, independent sample**, with the threshold frozen.

```python
target = 1e-3
grid = np.arange(0.0, 12.5, 0.5)
rates_a = np.array([wrong_a[gap_a >= t].mean() for t in grid])
chosen = float(grid[np.argmax(rates_a <= target)])
print(f"chosen on sample A: keep the shots with a gap of at least {chosen} nats")

gap_b, wrong_b = sample_and_decode(seed=8)  # independent sample, used only to report
for label, gap, wrong in (("A (used to choose)", gap_a, wrong_a), ("B (fresh)", gap_b, wrong_b)):
    keep = gap >= chosen
    kept, fails = int(keep.sum()), int(wrong[keep].sum())
    low, high = qm.py_wilson_score_interval(fails, kept)
    print(f"sample {label:18s} discarded {1 - kept / len(keep):5.1%}, {fails} failures in {kept} kept,"
          f" rate {fails / kept:.1e}, 95 % interval [{low:.1e}, {high:.1e}]")
```

It prints:

```text
chosen on sample A: keep the shots with a gap of at least 5.0 nats
sample A (used to choose) discarded 12.8%, 3 failures in 4360 kept, rate 6.9e-04, 95 % interval [2.3e-04, 2.0e-03]
sample B (fresh)          discarded 12.9%, 6 failures in 4353 kept, rate 1.4e-03, 95 % interval [6.3e-04, 3.0e-03]
```

On sample A the chosen threshold meets the target, because it was chosen to. On the fresh sample the same threshold gives twice as many failures, and a rate above the target. With counts this small, most of that difference is chance. But the direction is not an accident: a threshold selected because it passed on one sample is, on average, too optimistic about that sample.

The line to publish is the second one, in full: the threshold, the fraction discarded, the failures, the kept shots and the interval. Its interval runs from $6.3 \times 10^{-4}$ to $3.0 \times 10^{-3}$, so this run does not show that the target was met. Six failures cannot show it. [How many shots do you need?](/blog/27ShotsAndConfidence/) explains why about 100 failures are needed for a rate known to ±20 %.

## 4. The gap is not a probability

There is a tempting shortcut. If the weights were exact log-probabilities, and if only the best correction of each kind mattered, the chance that a prediction is wrong would be $1/(1 + e^{\text{gap}})$. You could then read the failure rate off the gaps and skip the counting.

The next block tests the shortcut on the 10,000 shots already decoded. It adds up the claimed chances in each range of gaps and compares the total with the failures actually observed.

```python
gap_all = np.concatenate([gap_a, gap_b])
wrong_all = np.concatenate([wrong_a, wrong_b])
claimed = 1 / (1 + np.exp(gap_all))

print("gap (nats)     shots   failures claimed   failures observed   observed / claimed")
for low, high in ((0, 2), (2, 4), (4, 6), (6, np.inf)):
    inside = (gap_all >= low) & (gap_all < high)
    expected, observed = claimed[inside].sum(), int(wrong_all[inside].sum())
    print(f"{low:2d} to {high:<5} {int(inside.sum()):7d} {expected:18.1f} {observed:19d} {observed / expected:20.1f}")
```

It prints:

```text
gap (nats)     shots   failures claimed   failures observed   observed / claimed
 0 to 2         349               94.4                 102                  1.1
 2 to 4         512               24.5                  32                  1.3
 4 to 6         978                7.1                  16                  2.3
 6 to inf      8161                1.5                   4                  2.7
```

Below 2 nats the shortcut is close. Above 4 nats there are two to three times as many failures as it claims. The counts in the last rows are small, so trust the pattern more than the figures. The release tests saw the same pattern on up to a million shots per point: up to 3 nats the observed failure rate was 0.85 to 1.3 times the claimed one, and from 4 to 14 nats it was 1.4 to 7.6 times higher.

Two reasons make an exact match impossible in general. The gap compares the single best correction of each kind and ignores how many other corrections each kind has. And the graph that matching works on is a simplified version of the circuit's error model.

So use the gap to rank shots and to cut. Measure the failure rate of the kept shots by counting failures.

## 5. What was measured at distance 11

The headline result of the release tests is at distance 11 and 0.3 % noise, on 200,000 shots. Discarding the 1 % of shots with the smallest gap lowered the logical error rate of the rest from $2.5 \times 10^{-4}$ to $5 \times 10^{-6}$. The second figure is one failure in 198,000 kept shots, so it deserves an interval:

```python
low, high = qm.py_wilson_score_interval(1, 198_000)
print(f"1 failure in 198,000 kept shots: 95 % interval [{low:.1e}, {high:.1e}]")
```

```text
1 failure in 198,000 kept shots: 95 % interval [8.9e-07, 2.9e-05]
```

The upper end is still well below $2.5 \times 10^{-4}$, so the improvement is real. Its size is known only to within a wide factor.

Three more facts from the same tests belong next to that result.

- **The benefit depends on the noise level.** At 0.7 % noise, discarding 10 % of the shots gained only about a factor of 3, at every distance from 3 to 11.
- **The gap costs time.** It needs a second matching per observable. The batch call took 2.5 to 14.5 times as long as PyMatching's plain `decode_batch` on the same shots.
- **The predictions are plain matching.** On 11.1 million shots they equalled PyMatching's except on 10 shots, all ties between corrections of equal weight. Post-selection changes which shots you keep, never the answer for a shot.

## 6. When discarding is legitimate

Discarding is legitimate when a discarded shot can be replaced. The standard case is preparing a state before it is used: a logical state, or a resource state that a later operation will consume. If the preparation looks doubtful, throw it away and prepare another. The cost is time: with a kept fraction $f$, each good state takes $1/f$ attempts on average.

It is not legitimate in these cases:

- **A computation in progress.** A logical qubit that already holds data cannot be prepared again. Discarding the shot means abandoning the computation.
- **Quoting a post-selected rate as the code's logical error rate.** They are different quantities. A memory experiment that keeps 87 % of its shots has not shown what the code does on the other 13 %.
- **Comparing a post-selected decoder with one that keeps every shot.** Compare at equal discard fractions, or not at all.

Whatever the use, the discarded fraction is part of the result. A logical error rate without it cannot be interpreted.

## 7. Limits

- The examples use one distance, one noise level and 5,000 shots per sample. Their counts are small on purpose, and the numbers are from this small run only.
- The gap comes from matching, so it exists only for graph-like models. It does not apply to qLDPC codes.
- A threshold in nats belongs to one error model. When the noise changes, choose it again on a new sample.
- The published figures come from one host, an Intel Xeon at 2.00 GHz, and have not been reproduced independently. The timing ratio in particular describes that host.
- The 1 % cut of the distance-11 result is a fixed fraction, a simpler rule than the target-rate rule used here.

## References

- Soft-output tables and the calibration of the gap: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- `SoftOutputDecoder` and its example: [user manual, doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- Definition of the complementary gap: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- H. Bombín, M. Pant, S. Roberts and K. I. Seetharam, "Fault-tolerant postselection for low-overhead magic state preparation", [arXiv:2212.00813](https://arxiv.org/abs/2212.00813)
- N. Meister, C. A. Pattison and J. Preskill, "Efficient soft-output decoders for the surface code", [arXiv:2405.07433](https://arxiv.org/abs/2405.07433)
- C. Gidney, N. Shutty and C. Jones, "Magic state cultivation: growing T states as cheap as CNOT gates", [arXiv:2409.17595](https://arxiv.org/abs/2409.17595)
