# How many shots do you need to measure a logical error rate?

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013) · [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874)

A decoder benchmark ends with a sentence such as "7 failures in 20,000 shots". It is tempting to divide and report a logical error rate of $3.5 \times 10^{-4}$. Run the same 20,000 shots again with another seed and you may count 4, or 11. The division is correct. What is missing is how far the true rate can be from it.

This article shows how to put an honest interval around a failure count, how to decide the number of shots before you run, how to compare two decoders, and when you are allowed to stop. It uses one helper from QECTOR Mega, `py_wilson_score_interval`, which needs no licence key. Everything else is NumPy.

## 1. A failure count is a binomial draw

A *shot* is one run of the experiment: sample the noise, decode, and check whether the decoder predicted the logical outcome correctly. If it did not, the shot is a *failure*. The *logical error rate* $p$ is the probability that a shot fails ([what the metric means](/blog/15LogicalErrorRates/)).

Assume that shots are independent and each fails with the same probability $p$. The number of failures $k$ in $n$ shots therefore follows the binomial distribution, with mean $np$ and standard deviation $\sqrt{np(1-p)}$. The natural estimate is $\hat p = k/n$.

When $p$ is small, the standard deviation of $k$ is approximately $\sqrt{np}$. After observing a positive count, $\sqrt{k}$ gives a rough estimate of that scale. If you expect 9 failures, counting 6 or 12 is ordinary. That single fact drives everything below: precision depends on the number of failures you count, much more than on the number of shots.

## 2. Why the simple interval breaks

The textbook interval is $\hat p \pm z \sqrt{\hat p(1-\hat p)/n}$, with $z = 1.96$ for 95 % confidence. It assumes $\hat p$ is a good stand-in for $p$ inside the square root. With few failures it is not:

- with $k = 0$ the interval is $[0, 0]$: it claims the decoder can never fail;
- with $k = 1$ the lower end is negative, which is not a probability.

In error correction small counts are normal. A good code fails rarely, so you are usually working exactly where this interval is at its worst.

## 3. The Wilson interval

Wilson's idea (1927) is to stop plugging the estimate into the standard error. Ask instead: for which values of $p$ would the observed $\hat p$ lie within $z$ standard errors of $p$? That is the set where $|\hat p - p| \le z\sqrt{p(1-p)/n}$. Squaring gives a quadratic in $p$, and its two roots are the ends of the interval:

$$
\frac{\hat p + \dfrac{z^2}{2n} \;\pm\; z\sqrt{\dfrac{\hat p(1-\hat p)}{n} + \dfrac{z^2}{4n^2}}}{1 + \dfrac{z^2}{n}}.
$$

The interval never leaves $[0, 1]$ and stays sensible at $k = 0$. `qm.py_wilson_score_interval(k, n)` returns it as a pair `(low, high)` at the 95 % level. The first block writes the formula out in NumPy, compares it with the library, and prints the simple interval next to it. Save the four blocks of this article, in order, in one file.

```python
import math
from statistics import NormalDist

import numpy as np
import qector_mega as qm

Z = NormalDist().inv_cdf(0.975)  # 1.959964: 95 %, two-sided


def normal_interval(k, n):
    p = k / n
    half = Z * np.sqrt(p * (1 - p) / n)
    return p - half, p + half


def wilson_interval(k, n):
    p = k / n
    centre = (p + Z**2 / (2 * n)) / (1 + Z**2 / n)
    half = Z * np.sqrt(p * (1 - p) / n + Z**2 / (4 * n**2)) / (1 + Z**2 / n)
    return centre - half, centre + half


cases = [(0, 1_000), (1, 1_000), (3, 1_000), (10, 1_000), (100, 10_000), (1_000, 100_000)]
worst = 0.0
print(f"{'failures':>8} {'shots':>8}   {'simple interval':21}   Wilson interval")
for k, n in cases:
    s_low, s_high = normal_interval(k, n)
    w_low, w_high = wilson_interval(k, n)
    q_low, q_high = qm.py_wilson_score_interval(k, n)
    worst = max(worst, abs(w_low - q_low), abs(w_high - q_high))
    print(f"{k:8d} {n:8d}   [{s_low:+.2e}, {s_high:.2e}]   [{q_low:.2e}, {q_high:.2e}]")
print("formula and qector_mega agree to better than 1e-9:", worst < 1e-9)
```

It prints:

```text
failures    shots   simple interval         Wilson interval
       0     1000   [+0.00e+00, 0.00e+00]   [0.00e+00, 3.83e-03]
       1     1000   [-9.59e-04, 2.96e-03]   [1.77e-04, 5.64e-03]
       3     1000   [-3.90e-04, 6.39e-03]   [1.02e-03, 8.78e-03]
      10     1000   [+3.83e-03, 1.62e-02]   [5.44e-03, 1.83e-02]
     100    10000   [+8.05e-03, 1.20e-02]   [8.23e-03, 1.21e-02]
    1000   100000   [+9.38e-03, 1.06e-02]   [9.40e-03, 1.06e-02]
formula and qector_mega agree to better than 1e-9: True
```

Read the first row. No failure in 1,000 shots does not mean a rate of zero: the Wilson interval reaches $3.8 \times 10^{-3}$. In the second and third rows the simple interval goes negative. From 100 failures on, the two agree to within a few percent, and either will do.

Two details of the helper, both tested on the 5.0.0 wheel: `k` larger than `n` raises `ConfigError`, and `n = 0` returns `(0.0, 1.0)`. For another confidence level, `qm.wilson_per_decoder(k, n, z)` takes the value of $z$, for example 2.5758 for 99 %.

## 4. Zero failures and the rule of three

Suppose the true rate is $p$. The chance of $n$ shots in a row without a failure is $(1-p)^n$. Find the $p$ for which that chance is only 5 %:

$$
(1-p)^n = 0.05 \quad\Longrightarrow\quad p = 1 - 0.05^{1/n} \approx \frac{\ln 20}{n} \approx \frac{3}{n}.
$$

So $n$ clean shots support the statement "the rate is below $3/n$" with 95 % confidence. This is the *rule of three*. Wilson's upper end at $k = 0$ is $z^2/(n + z^2) \approx 3.84/n$, a little larger, because it is the top of a two-sided interval.

Either way the consequence is the same. Zero failures in 10,000 shots is evidence for "below about $3 \times 10^{-4}$". It says nothing about $10^{-6}$.

## 5. Shots needed for a given precision

Divide the standard deviation of $\hat p$ by $p$ to get the relative error: $\sqrt{(1-p)/(np)}$. For small $p$ that is $1/\sqrt{np}$, one over the square root of the expected number of failures. A 95 % interval of half-width $r$ (as a fraction of the rate) therefore needs

$$
\frac{z}{\sqrt{k}} = r \quad\Longrightarrow\quad k = \frac{z^2}{r^2}.
$$

For $r = 0.2$ this gives $k = 3.84 / 0.04 = 96$. That is the origin of the usual advice: **about 100 failures for ±20 %**. Halving the error costs four times as much: about 400 failures for ±10 %. The number of shots follows as $n = k/p$.

The next block turns this into a plan. For each target rate it prints the shots needed for an interval of ±50 %, ±20 % and ±10 %, and in the last column the number of shots with zero failures needed to claim "below the target" by the rule of three. A second table gives the Wilson interval you actually obtain for a given number of failures.

```python
print(f"{'target rate':>11} {'+/-50%':>16} {'+/-20%':>16} {'+/-10%':>16} {'clean shots':>15}")
for p in (1e-2, 1e-3, 1e-4, 1e-6, 1e-9):
    plan = [math.ceil(Z**2 * (1 - p) / (r**2 * p)) for r in (0.5, 0.2, 0.1)]
    clean = math.ceil(math.log(0.05) / math.log1p(-p))
    print(f"{p:11.0e} " + " ".join(f"{shots:16,d}" for shots in plan) + f" {clean:15,d}")

print()
print("failures counted   95 % Wilson interval, relative to the estimate")
for k in (5, 10, 20, 50, 100, 400, 1_000):
    low, high = qm.py_wilson_score_interval(k, 1_000 * k)  # an estimate of 1e-3
    print(f"{k:16d}   {low * 1_000 - 1:+.0%} to {high * 1_000 - 1:+.0%}")
```

It prints:

```text
target rate           +/-50%           +/-20%           +/-10%     clean shots
      1e-02            1,522            9,508           38,031             299
      1e-03           15,351           95,941          383,762           2,995
      1e-04          153,643          960,269        3,841,075          29,956
      1e-06       15,365,820       96,036,375      384,145,498       2,995,731
      1e-09   15,365,835,268   96,036,470,422  384,145,881,686   2,995,732,273

failures counted   95 % Wilson interval, relative to the estimate
               5   -57% to +134%
              10   -46% to +84%
              20   -35% to +54%
              50   -24% to +32%
             100   -18% to +22%
             400   -9% to +10%
            1000   -6% to +6%
```

The first table is the plan. A rate near $10^{-6}$ needs about 96 million shots for ±20 %, and three million clean shots merely to say "below $10^{-6}$". At $10^{-9}$ direct sampling is out of reach, which is why large codes are sized by extrapolation ([how large a code do you need?](/blog/33CodeSizeEstimate/)).

The second table is what you really get, computed for an estimate of $10^{-3}$ (it is nearly the same for any small rate). With 5 failures the true rate can be less than half or more than double the estimate. With 100 failures the interval is −18 % to +22 %: the "±20 %" of the rule, slightly lopsided because the Wilson interval is not symmetric around the estimate. The plan's ±50 % column corresponds to about 15 failures, where the interval is more lopsided still.

You do not know $p$ before measuring it. Plan from a pilot run or a guess, or let the count of failures decide when to stop (section 7).

## 6. Comparing two decoders

There are two ways to run the comparison, and they are not equally sharp.

**Unpaired.** Each decoder gets its own sample of $n$ shots. The test statistic is the difference of the two rates divided by its standard error, $z = (\hat p_A - \hat p_B) / \sqrt{2\bar p(1-\bar p)/n}$, where $\bar p$ is the pooled rate. The sampling noise of both samples lands in the denominator.

**Paired.** Both decoders get the same shots. Most shots are decoded correctly by both, a few fail under both, and neither group says anything about which decoder is better. Count only the shots that exactly one decoder fails: $n_A$ where only A fails, $n_B$ where only B fails. The McNemar statistic is

$$
z = \frac{n_A - n_B}{\sqrt{n_A + n_B}}.
$$

The white paper gives an example from the release tests. On the same 20,000 shots of the `[[144, 12, 12]]` gross code at 5 % noise, QECTOR Mega's BP+OSD-0 failed 925 shots and ldpc 2.4.1 failed 981. QECTOR Mega alone failed 33 of them; ldpc alone failed 89.

```python
shots = 20_000
fails_a, fails_b = 925, 981  # failures of each decoder on the same 20,000 shots
only_a, only_b = 33, 89      # shots that exactly one of the two failed

pooled = (fails_a + fails_b) / (2 * shots)
z_unpaired = (fails_a - fails_b) / shots / math.sqrt(2 * pooled * (1 - pooled) / shots)
z_paired = (only_a - only_b) / math.sqrt(only_a + only_b)
print(f"treated as two independent samples: z = {z_unpaired:+.2f}")
print(f"paired on the same shots:           z = {z_paired:+.2f}")
```

It prints:

```text
treated as two independent samples: z = -1.31
paired on the same shots:           z = -5.07
```

The same counts, read two ways. As independent samples the difference is well inside the noise. Paired, it is five standard errors. Pairing removes the noise that the two decoders share, and that is most of it. So sample once and give every decoder the same array; [how to compare two decoders on the same shots](/blog/26PairedDecoderBenchmarks/) builds such a comparison step by step.

For a large number of disagreements, $|z| > 1.96$ gives an approximate two-sided 5 % test. For small counts use the exact paired test. Across twenty true null comparisons tested at 5 %, expect about one false positive on average. Plan a multiple-comparison adjustment before inspecting the results.

## 7. When you may stop

**A fixed number of shots**, chosen before the run. The binomial reasoning above applies as written.

**A fixed number of failures**, also chosen before the run: keep sampling until you have counted, say, 100. This is fine, and it is convenient, because it delivers the precision you planned without knowing the rate in advance. sinter's `max_errors` option works this way. The only price is a small upward bias in $k/n$, of about $1/k$ of the rate. $(k-1)/(n-1)$ removes it.

**When the result looks good.** This is not fine. If you test after every batch and stop the first time the difference is "significant", you give chance many attempts instead of one.

The last block simulates both rules. Two decoders with exactly the same failure rate of 1 % are compared on their own shots, with a look after every 1,000 shots. Then a single decoder is sampled until a fixed number of failures.

```python
rng = np.random.default_rng(7)
experiments, looks, batch, rate = 2_000, 20, 1_000, 0.01

# Two decoders with the same true failure rate, each on its own shots.
a = rng.binomial(batch, rate, size=(experiments, looks)).cumsum(axis=1)
b = rng.binomial(batch, rate, size=(experiments, looks)).cumsum(axis=1)
n_seen = batch * np.arange(1, looks + 1)
pooled = (a + b) / (2 * n_seen)
z = (a - b) / n_seen / np.sqrt(2 * pooled * (1 - pooled) / n_seen)
significant = np.abs(z) > Z

print("experiments that announce a difference where there is none:")
print(f"  one test after all {looks * batch:,} shots         {significant[:, -1].mean():6.1%}")
for n_looks in (5, 10, 20):
    stopped = significant[:, :n_looks].any(axis=1).mean()
    print(f"  stop at the first |z| > 1.96 in {n_looks:2d} looks {stopped:6.1%}")

print("stop at k failures: average estimate against the true rate")
for k in (10, 30, 100):
    n_needed = k + rng.negative_binomial(k, rate, size=100_000)
    plain = np.mean(k / n_needed) / rate - 1
    corrected = np.mean((k - 1) / (n_needed - 1)) / rate - 1
    print(f"  k = {k:3d}   k/n is high by {plain:5.1%}   (k-1)/(n-1) is within 0.5 %: {abs(corrected) < 0.005}")
```

It prints:

```text
experiments that announce a difference where there is none:
  one test after all 20,000 shots           4.7%
  stop at the first |z| > 1.96 in  5 looks  12.8%
  stop at the first |z| > 1.96 in 10 looks  17.5%
  stop at the first |z| > 1.96 in 20 looks  22.9%
stop at k failures: average estimate against the true rate
  k =  10   k/n is high by 10.7%   (k-1)/(n-1) is within 0.5 %: True
  k =  30   k/n is high by  3.5%   (k-1)/(n-1) is within 0.5 %: True
  k = 100   k/n is high by  1.0%   (k-1)/(n-1) is within 0.5 %: True
```

One test at the end gives a false alarm in about 5 % of the experiments, as designed. Twenty looks with permission to stop raise that to more than one experiment in five. Nothing about the decoders changed; only the stopping rule did. Stopping at a fixed number of failures has no such problem: at 100 failures the bias of $k/n$ is about 1 % of the rate, far below the ±20 % of the interval.

The practical rule: write down the number of shots or the number of failures before the first shot, and keep to it.

## 8. Limits

- Everything here assumes independent shots with one fixed failure probability. Noise that drifts during a run on hardware breaks that assumption, and no interval repairs it.
- The Wilson interval is approximate. Its coverage is close to 95 % on average and can fall slightly below for some combinations of $p$ and $n$. The exact (Clopper–Pearson) interval is the conservative alternative and is wider.
- An interval measures sampling error only. It says nothing about a wrong noise model or a mistake in the scoring.
- The simulation is one seeded run of 2,000 experiments. The percentages move with the number of looks and with the seed; the direction does not.
- The 925 against 981 example is one code, one noise level and one pair of libraries, quoted for the arithmetic. It is not a general ranking.
- Not covered: sequential tests that allow early stopping with corrected thresholds. They exist and are the right tool if you must look early.

## References

- E. B. Wilson, "Probable inference, the law of succession, and statistical inference", Journal of the American Statistical Association 22, 209–212 (1927)
- L. D. Brown, T. T. Cai and A. DasGupta, "Interval estimation for a binomial proportion", Statistical Science 16, 101–133 (2001)
- J. A. Hanley and A. Lippman-Hand, "If nothing goes wrong, is everything all right?", JAMA 249, 1743–1745 (1983)
- Q. McNemar, "Note on the sampling error of the difference between correlated proportions or percentages", Psychometrika 12, 153–157 (1947)
- P. Armitage, C. K. McPherson and B. C. Rowe, "Repeated significance tests on accumulating data", Journal of the Royal Statistical Society A 132, 235–244 (1969)
- J. B. S. Haldane, "On a method of estimating frequencies", Biometrika 33, 222–225 (1945)
- User manual, benchmarking principles and `py_wilson_score_interval`: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- White paper, paired comparison and the gross-code table: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
