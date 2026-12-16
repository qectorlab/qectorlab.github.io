# The GPU gave different answers on 4,743 shots: the cause and the fix

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874)

The same decoder ran on a CPU and an NVIDIA Tesla T4. Out of 3.4 million paired shots, 4,743 changed from logical success to failure or the reverse depending on which processor ran the earlier kernel. Both processors could still return corrections that satisfied every check.

The figures here come from [section 9.7 of the release test report](https://doi.org/10.5281/zenodo.25176184), pages 42–46. Table 31 compares accuracy on the same inputs. Table 32 measures throughput separately.

## 1. Why two correct programs disagree

Belief propagation produces, for each qubit, a number that says how likely it is to be in error. OSD then sorts the qubits by that number and builds a correction from the most suspicious ones.

When two qubits have nearly the same number, a difference in the last digit decides which comes first. A change in order can produce a different correction. Both can be faithful and still belong to different logical classes.

Floating-point arithmetic gives plenty of ways to differ in the last digit:

- **Precision.** 32-bit and 64-bit numbers round differently.
- **Order of operations.** Floating-point addition is not associative: $(a + b) + c$ and $a + (b + c)$ can differ.
- **Fused operations.** A processor may compute $a \times b + c$ in one step with a single rounding, instead of two steps with two.
- **How a function is evaluated.** Computing $\phi(x)$ exactly and reading it from a table give slightly different values.

To diagnose a disagreement, compare intermediate messages before looking at the final correction.

The measurements show how the difference grows. After one iteration the CPU and GPU messages agreed to $2 \times 10^{-7}$. After ten, to $10^{-4}$. On the shots where belief propagation oscillates, they then separated by up to six orders of magnitude at iteration 80.

## 2. The two causes

Two causes were isolated in the earlier GPU kernel:

1. It stored messages in single precision.
2. It evaluated $\phi$ exactly, where the CPU decoder interpolates a table.

Take the 200,000-shot row for the 70-qubit code at 2 % noise in Table 31. The r5 GPU failed alone on 176 shots and the CPU failed alone on 85. The difference is 91 extra failures. The number of disagreements is 261. The [paired statistic](/blog/26PairedDecoderBenchmarks/) is $91 / \sqrt{261} = 5.63$ to two decimal places.

The r6 GPU and the CPU each failed 1,141 of those shots. Matching totals alone would leave open the possibility that one method rescued some shots and lost others. Table 31 gives both disagreement counts as zero and reports all 200,000 correction rows identical.

## 3. The fix

The kernel shipped in version 5.0.0 does what the CPU decoder does, step for step:

- the same message-passing schedule, in double precision;
- the CPU's own $\phi$ tables, uploaded to the GPU;
- the same summation order and the same stopping rule;
- rounding fixed so that no operation is fused.

## 4. The result, and its price

On a Tesla T4, the release wheel decoded the same 20 test rows again: 3.4 million shots of a 70-qubit code, a 102-qubit code and the gross code, at physical error rates from 1 % to 6 %.

- **0** discordant shots. On every row the GPU fails exactly the shots the CPU fails, and every correction is identical.
- Before the fix, the same rows had **4,743** discordant shots.

Exactness costs speed:

- The exact kernel takes 2.4 to 4.3 times as long as the earlier one.
- Counting the copies to and from the GPU, it decodes 1.9 to 7.8 times as many shots per second as one CPU thread.
- Against eight CPU threads it ranges from 0.54 to 2.17 times: it is slower at three of the six measured points.

So there is no general claim that the GPU is faster. On the gross code the eight-thread CPU was faster at 4 percent noise and the T4 was faster at 6 percent. Both measurements used 10,000-shot batches. A different mix of inputs can change which backend finishes a queue first. [When a GPU helps a decoder](/blog/09GpuAcceleration/) turns these figures into a way to decide, and [batches and threads](/blog/34BatchThreads/) covers the CPU side of the comparison.

The CUDA Union-Find kernel is a simpler case. It implements the same integer algorithm as the CPU decoder, with no floating point, and is bit-identical to it in the release tests.

## 5. Limits and scope

- Verified on one GPU model, a Tesla T4. Other GPUs are untested.
- The GPU classes (`CUDABpOsdDecoder`, `CUDABatchDecoder`, `DenseCudaPredecoder`, `OpenCLBatchDecoder`) are in the Linux wheels and need the `gpu` licence capability.
- The reported r6 verification on the T4 passed 14 of 14 checks with no skips. The team ran 263 Rust GPU unit tests twice and recorded 110 passes in the licensed wheel smoke test.
- These measurements cover one T4 and driver. A different architecture or compiler needs its own paired check. No independent reproduction is claimed.

## References

- Tables of the 20 rows before and after the fix: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- Why two floating-point kernels are identical only by design: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
