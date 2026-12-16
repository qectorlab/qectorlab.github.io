# How the 5.0.0 release was tested, and how to read the results

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

A release note can say "0 unfaithful corrections in 6.5 million shots" or "the same failing shots as PyMatching at 98 of 98 points". Sentences like these help only if you know what was run, what was counted and what was left out.

The tests behind QECTOR Mega v5.0.0 are written up in a 78-page report. This article is a reading guide to it. It covers the main test, the meaning of "the same shots", the statistic printed next to most comparisons, the machine behind the timings, the release gates, and the claims the report does not make. The last section runs a small version of one comparison, so you can see every column being produced.

Three words come back all the time. A *shot* is one run of an experiment. A *decoder* reads the checks that fired in that shot and proposes a correction. The shot is a *logical failure* when the correction leaves the encoded bit wrong.

## 1. The main test: every decoder against a reference

The core of the report is a table of 658 rows. Each row is one combination of a decoder and a workload: a code, a noise model and a noise level. The workloads come in six groups.

| Group | Codes and noise | Reference on the same shots |
|---|---|---|
| qLDPC | Three quantum low-density parity-check (qLDPC) codes, the largest the [[144, 12, 12]] gross code; independent X and Z flips on every qubit | ldpc 2.4.1 |
| Erasure | qLDPC codes where some qubits are erased at known positions | ldpc 2.4.1, with and without the positions |
| Small codes | Toric codes of 18 to 50 qubits, bit flips | An exact maximum-likelihood decoder, a lookup table, PyMatching |
| Surface code | Stim memory experiments at distances 3, 5 and 7, with noise on every gate, reset and measurement (circuit-level noise) | PyMatching 2.4.0; ldpc for the belief-propagation rows |
| Neutral atoms | A repetition-code memory with erasure and atom loss | The same as for the surface code |
| Windowed | Toric codes with noisy measurements over many rounds | PyMatching on the full history |

Every point uses 10,000 shots, one fixed seed and a budget of 120 seconds per decoder. A decoder that runs out of time is reported with the shots it did decode, and the row says so.

Two questions are asked of every decode.

- **Is the correction faithful?** A correction $c$ is faithful when it reproduces the measured syndrome $s$: $H c \equiv s \pmod 2$, with $H$ the parity-check matrix. [How QECTOR Mega makes an unfaithful answer impossible to return](/blog/21QectorMegaV5Architecture/) explains the mechanism.
- **Is the shot a logical failure?** This is scored against the outcome the simulator recorded, and compared with the reference decoder on the same shot.

The result of the first question: across the 658 rows and 6.5 million decoded shots, 0 corrections were unfaithful. In 37 decodes the decoder gave no correction and raised a typed exception instead, `SearchExhaustedError` or `UnreachableError`. Those 37 are not removed from the table. Each one counts as a failure of its decoder and is listed in a separate column.

Read these two numbers for what they are. Zero unfaithful corrections says that no decoder returned an answer that contradicts its own syndrome. It says nothing about how often the answers were logically right. That is the job of the failure counts.

## 2. What "the same shots" means

The report compares decoders in pairs. The circuit is sampled once. Both decoders receive the identical detection events, in the same order, and neither sees the recorded logical outcome. Each shot then falls into one of four cells: both right, both wrong, only the first wrong, only the second wrong.

The tables print the two middle cells as "only one / only the other". They are the *discordant* shots, and they carry all the information about which decoder is better. [How to compare two decoders on the same 2,000 shots](/blog/26PairedDecoderBenchmarks/) builds such a table step by step.

This is why the headline for matching is stronger than "equal error rates". The benchmark covers the rotated surface code under circuit-level noise from distance 3 to distance 99. The distance of a code is the smallest number of physical errors that can flip the encoded bit without being detected, so a larger distance means a larger and better protected code. Sparse blossom fails exactly the shots PyMatching 2.4.0 fails at 98 of 98 points. Both discordant counts are zero at every point.

Two cautions apply when you read that table.

- **Zero failures is weak evidence.** At the noise levels of that benchmark, neither decoder fails a shot from distance 37 up. The report says those points show stability and speed, not agreement. Agreement at large distances rests on separate runs at higher noise, 0.7 to 0.9 %, where failures are common: one discordant shot in 36,000, and that shot is a tie between two corrections of equal weight.
- **Few shots give a wide bound.** The points from distance 59 up use 500 to 648 shots. Zero failures in 500 shots bounds the failure rate below 0.76 % at 95 % confidence, and no lower.

## 3. Why a paired z-score is printed

Next to most comparisons the report prints a number $z$. With $b$ the shots only QECTOR Mega fails and $c$ the shots only the reference fails,

$$
z = \frac{b - c}{\sqrt{b + c}}.
$$

This is the statistic of the McNemar test. If the two decoders were equally accurate, each discordant shot would be equally likely to land on either side, and $z$ would behave like a standard normal variable. Negative values favour QECTOR Mega. An absolute value above 1.96 would occur by chance in 5 % of single comparisons.

The pairing matters. Take one row of the gross-code comparison with ldpc. The decoder is BP-OSD of order 0: belief propagation, followed by ordered statistics decoding, a linear-algebra step that completes the answer when belief propagation does not converge. The physical error rate is 7 % and there are 20,000 shots. QECTOR Mega fails 4,145 shots and ldpc 4,172. The discordant counts are 20 and 47. The script below treats those counts in two ways.

```python
import math

shots, fails_q, fails_ref = 20_000, 4_145, 4_172
only_q, only_ref = 20, 47

pooled = (fails_q + fails_ref) / (2 * shots)
unpaired = (fails_q - fails_ref) / math.sqrt(2 * shots * pooled * (1 - pooled))
paired = (only_q - only_ref) / math.sqrt(only_q + only_ref)

print(f"as if each decoder had its own shots: z = {unpaired:+.2f}")
print(f"on the same shots:                    z = {paired:+.2f}")
```

It prints:

```text
as if each decoder had its own shots: z = -0.33
on the same shots:                    z = -3.30
```

The difference of 27 failures is the same in both lines. Both decoders fail the same 4,125 shots, and those shots say nothing about which decoder is better. The unpaired test still pays for their sampling noise. The paired test sets them aside.

Three reading rules follow.

1. **Many comparisons produce some large values by chance.** The lines drawn at ±1.96 in the report's charts carry no correction for multiple comparisons. Where the report claims a difference, check the exact p-values: on the gross code, QECTOR Mega fails fewer shots in 12 of 12 comparisons, with $z$ from −3.30 to −8.00, and each exact p-value is at most 0.0013.
2. **Sinter sweeps are not paired.** Sinter samples separately for each decoder, so those tables use an unpaired test.
3. **A tie is a result.** Two exact matching decoders can agree on cost and break a tie differently. The report claims no accuracy advantage over PyMatching.

## 4. One host

The timings describe one kind of machine: a shared cloud virtual machine with an Intel Xeon at 2.00 GHz, 8 virtual CPUs and one NVIDIA Tesla T4. The report states what each timing covers: batch throughput is one batch call on one thread, and the median latency is one Python call per shot, call overhead included. Every speed ratio compares QECTOR Mega with its reference in one process on one machine. The report records seeded samples. To replay the exact rows across environments, save the sampled arrays as described in the [reproducibility guide](/blog/17ReproducibleBenchmarks/).

Unfavourable results are printed next to the favourable ones. Building a matching decoder takes 5.5 to 8.4 times as long as in PyMatching at distance 59 and above. One-thread batch throughput ranges from 0.88 to 1.84 times PyMatching's, so PyMatching is faster at some points. Union-Find on circuit-level models runs at 0.01 to 0.27 times PyMatching's speed. The exact GPU kernel is slower than eight CPU threads at 3 of 6 points.

## 5. The release gates

Separately from the measurements, the library must pass a fixed list of checks before wheels are published. The counts for the release build read passed / failed / ignored.

- Unit tests: 2601 / 0 / 30 with the default features, 3027 / 0 / 30 with every feature and the property-test suite.
- Documentation tests: 24 / 0 / 2 and 25 / 0 / 2.
- Integration tests: 82 / 0 / 1 and 101 / 0 / 1, in 14 test binaries.

Each of the five Linux wheels was then installed in a clean environment and run through a smoke test. With no key the result is 67 / 0 / 43: the 43 skipped cases are licensed classes that refuse at construction, which is the behaviour under test. The GPU verification passed 14 of 14 checks on the Tesla T4.

Gates show that the code does what its tests expect. They do not measure accuracy or speed.

## 6. What the report does not claim

- **No threshold value.** The sweeps give crossings between neighbouring distances on a coarse grid. That is not a finite-size-scaling fit.
- **No independent reproduction yet.** A second session re-ran the gates and recomputed the figures on another machine, with the author's own data and tooling.
- **No ranking of decoders in general.** One CPU model, one GPU model, the listed codes and noise models.
- **No other GPU and no other platform.** Every figure was measured on Linux x86_64, and the GPU figures on the Tesla T4 only.
- **No hardware comparison.** Nothing was compared with an FPGA or ASIC decoder, and no data from a quantum device was used.
- **No release-licence runs.** Every licensed run used an evaluation licence.
- **No generalisation of the gross-code result** beyond the three qLDPC codes and the noise levels measured, 2 to 7 %.

## 7. Produce a small row yourself

This script follows the same-shot design at two small points: a rotated surface code memory in the Z basis, with as many rounds as the distance and every noise parameter of Stim's generator set to 0.4 %. It needs no licence key, and it needs `pymatching` installed.

```python
import math
import numpy as np
import pymatching
import stim
import qector_mega as qm

def compare(distance, p=0.004, shots=5000, seed=7):
    circuit = stim.Circuit.generated(
        "surface_code:rotated_memory_z", distance=distance, rounds=distance,
        after_clifford_depolarization=p, before_round_data_depolarization=p,
        before_measure_flip_probability=p, after_reset_flip_probability=p)
    dem = circuit.detector_error_model(decompose_errors=True)
    events, truth = circuit.compile_detector_sampler(seed=seed).sample(
        shots, separate_observables=True)              # sampled once

    reference = pymatching.Matching.from_detector_error_model(dem)
    ref_failed = np.any(reference.decode_batch(events) != truth, axis=1)

    decoder = qm.DemDecoder.from_dem_str(str(dem), method="sparse_blossom")
    predicted = decoder.decode_batch_to_observables(events.astype(np.uint8))
    failed = np.any(predicted != truth, axis=1)

    only_q = int((failed & ~ref_failed).sum())
    only_ref = int((~failed & ref_failed).sum())
    discordant = only_q + only_ref
    z = 0.0 if discordant == 0 else (only_q - only_ref) / math.sqrt(discordant)
    low, high = qm.py_wilson_score_interval(int(failed.sum()), shots)
    print(f"d={distance}: {int(failed.sum())} and {int(ref_failed.sum())} failures in {shots} shots, "
          f"only one fails {only_q} / {only_ref}, z = {z:+.2f}")
    print(f"     rate {failed.mean():.2%}, 95% interval {low:.2%} to {high:.2%}")

compare(3)
compare(5)
```

With `qector-mega` 5.0.0, `pymatching` 2.4.0 and `stim` 1.16.0 this prints:

```text
d=3: 54 and 54 failures in 5000 shots, only one fails 0 / 0, z = +0.00
     rate 1.08%, 95% interval 0.83% to 1.41%
d=5: 35 and 35 failures in 5000 shots, only one fails 0 / 0, z = +0.00
     rate 0.70%, 95% interval 0.50% to 0.97%
```

Every column of a report row is here: the two failure counts, the two discordant counts, the paired $z$ and a Wilson interval, which is a confidence interval for a rate estimated from a count. The two decoders fail the same 54 shots at distance 3 and the same 35 at distance 5.

The report's own script and seed are not reproduced here, so the counts are not expected to match its tables. They should be compatible with them. For circuits of this kind at 0.4 %, the report lists 236 and 161 failures in 20,000 shots at distances 3 and 5, with no discordant shot. That is 1.18 % and 0.81 %, and both rates lie inside the intervals printed above.

The charts, the failure counts behind them and the limits are collected on the [evidence page](/evidence/). To keep a run like this one in a form somebody else can repeat, see [A decoder benchmark someone else can rerun](/blog/17ReproducibleBenchmarks/).

## 8. Limits

- This article adds one measurement of its own: the two points of section 7, with 5,000 shots each and one seed. They show agreement on those shots and nothing about speed.
- Every other figure is quoted from the release test report and carries its limits: one host, no independent reproduction yet, no threshold value.
- The $z$ statistic is an approximation. When the discordant counts are small, read the exact p-value instead.
- The gate counts describe the release build `e409dda`. They say that the tests pass, not that the tests cover every case.

## References

- Every table, raw row and the list of what is not supported: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- Benchmarking rules and the reporting checklist: [user manual, doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- What is proved about each decoder: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Signed provenance and bills of materials for the Linux wheels: [doi:10.5281/zenodo.25180612](https://doi.org/10.5281/zenodo.25180612)
- Q. McNemar, "Note on the sampling error of the difference between correlated proportions or percentages", Psychometrika 12, 153–157 (1947).
