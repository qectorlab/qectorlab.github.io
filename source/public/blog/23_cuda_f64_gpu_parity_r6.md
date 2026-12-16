# The GPU gave different answers on 4,743 shots: the cause and the fix

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874)

Moving a decoder to a GPU should make it faster. It should not change its answers. In the release candidate before version 5.0.0, it did: on 3.4 million shots decoded by both the CPU and the GPU, the two disagreed on 4,743.

Every one of those GPU corrections reproduced its syndrome, so the usual check passed. They were still different corrections, and on one code the GPU failed significantly more shots than the CPU. This article explains why that happens and what was changed.

## 1. Why two correct programs disagree

Belief propagation produces, for each qubit, a number that says how likely it is to be in error. OSD then sorts the qubits by that number and builds a correction from the most suspicious ones.

When two qubits have nearly the same number, a difference in the last digit decides which comes first. A different order gives a different correction. Both are faithful. They may not be in the same logical class.

Floating-point arithmetic gives plenty of ways to differ in the last digit:

- **Precision.** 32-bit and 64-bit numbers round differently.
- **Order of operations.** Floating-point addition is not associative: $(a + b) + c$ and $a + (b + c)$ can differ.
- **Fused operations.** A processor may compute $a \times b + c$ in one step with a single rounding, instead of two steps with two.
- **How a function is evaluated.** Computing $\phi(x)$ exactly and reading it from a table give slightly different values.

A second implementation of belief propagation is therefore a different function, unless every one of these choices is made the same way.

The measurements show how the difference grows. After one iteration the CPU and GPU messages agreed to $2 \times 10^{-7}$. After ten, to $10^{-4}$. On the shots where belief propagation oscillates, they then separated by up to six orders of magnitude at iteration 80.

## 2. The two causes

Two causes were isolated in the earlier GPU kernel:

1. It stored messages in single precision.
2. It evaluated $\phi$ exactly, where the CPU decoder interpolates a table.

On the 70-qubit code near a physical error rate of 2 %, this was enough for the GPU to fail significantly more shots than the CPU on identical shots, with a paired test statistic up to $z = +5.6$.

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

So there is no general claim that the GPU is faster. It pays off for large codes, large batches and higher error rates; for small ones, stay on the CPU.

The CUDA Union-Find kernel is a simpler case. It implements the same integer algorithm as the CPU decoder, with no floating point, and is bit-identical to it in the release tests.

## 5. Limits and scope

- Verified on one GPU model, a Tesla T4. Other GPUs are untested.
- The GPU classes (`CUDABpOsdDecoder`, `CUDABatchDecoder`, `DenseCudaPredecoder`, `OpenCLBatchDecoder`) are in the Linux wheels and need the `gpu` licence capability.
- A 14-check installation and GPU suite passes on the T4 for the release wheel, with 263 GPU unit tests.
- Every figure comes from one host, and no outside group has reproduced it yet.

## References

- Tables of the 20 rows before and after the fix: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- Why two floating-point kernels are identical only by design: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
