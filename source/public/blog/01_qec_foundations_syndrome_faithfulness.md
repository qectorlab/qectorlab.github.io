# What a decoder does, shown on a five-bit code

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

Physical qubits are noisy. Error correction responds by spreading one unit of information over many qubits and measuring a set of parity checks on them, again and again. The checks do not say which qubit went wrong. They return a short list of bits, called the *syndrome*, and a classical program has to work out from it which qubits to flip back. That program is the decoder.

This article is the starting point of the series. It uses the simplest code there is, five bits that should all be equal, so that every step fits on one screen and can be checked by hand. No quantum mechanics is needed until section 7.

By the end you will have written a code as a list of parity checks, computed a syndrome, decoded it with QECTOR Mega, verified the answer with NumPy, and seen the one thing that verification cannot tell you. The examples use only core classes, which need no licence key. The code blocks belong to one file: run them in order. [Getting started](/getting-started/) covers installing the wheel.

## 1. A code is a list of parity checks

Store one bit as five copies: `00000` for 0 and `11111` for 1. These two strings are the *codewords* of the five-bit *repetition code*. If noise flips one or two of the five bits, the majority still shows what was stored.

To find flips without looking at the stored value, compare neighbors. A *parity check* on bits 0 and 1 answers one question: are these two bits equal (result 0) or different (result 1)? Five bits in a line give four such checks. QECTOR Mega takes a code in exactly this form: a list of checks, each check being the list of bits it touches.

```python
import numpy as np
import qector_mega as qm

checks, n_bits = qm.py_generate_repetition_code_checks(5)

H = np.zeros((len(checks), n_bits), dtype=np.uint8)
for row, bits in enumerate(checks):
    H[row, bits] = 1

print("checks:", checks)
print(H)
```

It prints:

```text
checks: [[0, 1], [1, 2], [2, 3], [3, 4]]
[[1 1 0 0 0]
 [0 1 1 0 0]
 [0 0 1 1 0]
 [0 0 0 1 1]]
```

The matrix $H$ holds the same information: one row per check, one column per bit, and a 1 wherever the check touches the bit. It is called the *parity-check matrix*. With it, everything below is arithmetic modulo 2, where $1 + 1 = 0$.

## 2. The syndrome is what the checks report

Write the error as a vector $e$ with a 1 at every flipped bit. Each check reports the parity of the flips it touches, so the four results together are

$$
s = H e \pmod 2.
$$

The vector $s$ is the syndrome. A check whose result is 1 is said to have *fired*.

```python
error = np.array([0, 0, 1, 0, 0], dtype=np.uint8)   # bit 2 is flipped
syndrome = (H @ error) % 2

print("error   :", error)
print("syndrome:", syndrome)
```

```text
error   : [0 0 1 0 0]
syndrome: [0 1 1 0]
```

Bit 2 belongs to checks 1 and 2, and those are the two that fire:

```text
bit         0   1   2   3   4
error       .   .   X   .   .
check         0   1   2   3
syndrome      0   1   1   0
```

The syndrome does not depend on the stored value. Both codewords pass every check, so the checks see only the flips. That is the reason for measuring parities instead of the bits themselves: they expose the error and reveal nothing about the data.

## 3. Many errors give the same syndrome

Five bits have 32 possible error patterns, counting "no flip". Four checks can report only 16 different syndromes. So a syndrome cannot identify the error. The next block runs through all 32 patterns and groups them by syndrome.

```python
from itertools import product

explanations = {}
for bits in product([0, 1], repeat=n_bits):
    s = (H @ np.array(bits, dtype=np.uint8)) % 2
    key = "".join(str(b) for b in s)
    explanations.setdefault(key, []).append("".join(str(b) for b in bits))

print("syndromes:", len(explanations))
print("errors per syndrome:", sorted({len(v) for v in explanations.values()}))
print("0110 <-", explanations["0110"])
print("0000 <-", explanations["0000"])
```

```text
syndromes: 16
errors per syndrome: [2]
0110 <- ['00100', '11011']
0000 <- ['00000', '11111']
```

Every syndrome has exactly two explanations, and the two are complements of each other. Flipping all five bits changes no check, because each check touches two bits and two flips cancel. So the pattern `11111` is invisible to the checks. It is also exactly what turns a stored 0 into a stored 1.

A decoder has to choose one of the two. The usual rule is to choose the more likely one. If every bit flips independently with the same probability, and that probability is below one half, a pattern with fewer flips is more likely than a pattern with more. So the decoder returns the explanation with the fewest flips. This is *minimum-weight* decoding; the *weight* of a pattern is its number of ones.

## 4. Decode, then verify

`SparseBlossomDecoder` is a minimum-weight decoder for codes in which every bit belongs to at most two checks, as here. Build it once from the checks, then give it the syndrome from section 2.

```python
decoder = qm.SparseBlossomDecoder(checks, n_bits)
correction = decoder.decode(syndrome)

print("correction :", correction)
print("H c = s    :", np.array_equal((H @ correction) % 2, syndrome))
print("residual_ok:", qm.residual_ok(checks, n_bits, correction, syndrome))
print("left over  :", error ^ correction)
```

```text
correction : [0 0 1 0 0]
H c = s    : True
residual_ok: True
left over  : [0 0 0 0 0]
```

The syndrome goes in as a NumPy `uint8` array with one entry per check. The correction $c$ comes back as a `uint8` array with one entry per bit, where a 1 means "flip this bit". The second line of the output is the test this series keeps coming back to:

$$
H c = s \pmod 2.
$$

A correction that passes it is called *faithful*: it reproduces the syndrome that was measured. The third line is the same test done by the library's own helper.

## 5. What H c = s guarantees, and what it does not

**What it guarantees.** Apply the correction, and what is left on the bits is the *residual* $r = e + c$ (addition modulo 2, the `^` operator in the code). Then

$$
H r = H e + H c = s + s = 0 \pmod 2,
$$

so every check is silent again. This test can be run on every shot of a real experiment, because it needs only $H$, $s$ and $c$.

**What it does not guarantee.** It does not say that $c$ equals the real error $e$. Section 3 showed that each syndrome has two explanations. If the decoder returns the other one, the residual is `11111`: every check is silent, and the stored bit has been flipped. This is a *logical error*, and no check can see it.

Three flips are enough to make it happen.

```python
error = np.array([1, 1, 1, 0, 0], dtype=np.uint8)   # bits 0, 1 and 2 are flipped
syndrome = (H @ error) % 2
correction = decoder.decode(syndrome)
residual = error ^ correction

print("syndrome  :", syndrome)
print("correction:", correction)
print("H c = s   :", np.array_equal((H @ correction) % 2, syndrome))
print("residual  :", residual)
print("checks on the residual:", (H @ residual) % 2)
```

```text
syndrome  : [0 0 1 0]
correction: [0 0 0 1 1]
H c = s   : True
residual  : [1 1 1 1 1]
checks on the residual: [0 0 0 0]
```

Only check 2 fired, the one between bit 2 and bit 3. Two patterns explain that: flips on bits 0, 1 and 2, which is what happened, or flips on bits 3 and 4. The decoder returned the lighter one, as it should. This time the less likely one was true. The correction is faithful, every check is satisfied, and the stored bit is wrong.

The decoder did not malfunction. This is the limit of the code. Its *distance* $d$ is the number of flips that turns one codeword into another, here 5. A minimum-weight decoder corrects every error of up to $\lfloor (d-1)/2 \rfloor$ flips, here 2. From 3 flips on, the complement is lighter and wins. [A decoder can satisfy every check and still lose the logical bit](/blog/25SyndromeAudit/) runs all 32 patterns and counts both outcomes.

So there are two separate questions. "Does the correction reproduce the syndrome?" has a yes-or-no answer on every shot. "Did it restore the stored information?" can be answered only when the right answer is known, as in a simulation. It is reported as a rate over many shots, the *logical error rate*.

## 6. What the library promises, and how it refuses

QECTOR Mega runs the test of section 4 itself, inside the engine. A decoder returns a correction only when $H c = s$. When it cannot produce one, the call raises a typed exception; it does not return a guess. [How QECTOR Mega makes an unfaithful answer impossible to return](/blog/21QectorMegaV5Architecture/) describes the single gate that enforces this for every decoder, and the three classes that report by a flag instead of raising. In the release tests, 6.5 million decoded shots across 658 combinations of decoder and workload returned 0 unfaithful corrections, and 37 decodes ended in a typed refusal.

Malformed input is refused in the same way. Here the syndrome has three entries for a code with four checks.

```python
try:
    decoder.decode(np.array([0, 1, 1], dtype=np.uint8))
except qm.LengthMismatchError as exc:
    print(type(exc).__name__ + ":", exc)
    print("is a qm.NativeError:", isinstance(exc, qm.NativeError))
    print("is a ValueError    :", isinstance(exc, ValueError))
```

```text
LengthMismatchError: length mismatch: expected 4, got 3
is a qm.NativeError: True
is a ValueError    : True
```

Every exception of the library derives from `qm.NativeError`, which is itself a `ValueError`. An entry other than 0 or 1 raises `ConfigError`. A plain Python list where an array is expected raises the builtin `TypeError`, so validate the values before converting with `np.asarray(x, dtype=np.uint8)`.

## 7. From bits to qubits

A qubit can suffer two kinds of error: a bit flip, written X, and a phase flip, written Z, which has no classical counterpart. An error called Y is both at once. A qubit also cannot be read out and compared with its neighbors, because measuring it destroys the superposition it carries. A quantum code therefore measures *stabilizers*: joint parities of a few data qubits, read through an extra qubit, which tell whether the data qubits agree without telling what they hold. A Z-type stabilizer detects X errors on its qubits, exactly like the parity checks above, and an X-type stabilizer detects Z errors. For the large family called CSS codes, decoding then splits into two binary problems of the form $H c = s$, with one matrix for each kind of error, and everything in this article applies to each of them. One thing is new. Some of the patterns that every check misses are products of stabilizers, and those do nothing at all to the encoded state. The others are *logical operators*, which change the encoded qubit. So two different corrections can be equally right, and the question to ask about a residual is which of the two kinds it is. The repetition code used here guards against one kind of error only, which makes it a teaching example and not a full quantum code.

Two articles continue from here. [The Steane code by hand](/blog/11SteaneWorkedDecode/) decodes both kinds of error on seven qubits with a single matrix. [Nine qubits, eight checks](/blog/12RotatedSurfaceD3/) does it for the smallest rotated surface code, where two of the corrections differ from the error and are still right.

## 8. Limits

- The checks were assumed to be read without error. On hardware they are noisy too, so experiments repeat them and decode many rounds together. Nothing here covers that.
- Every bit was assumed to flip independently and with the same probability. When the probabilities differ, the most likely explanation is no longer the one with the fewest flips, and the decoder needs weights.
- The repetition code corrects bit flips only, and section 7 leaves out how stabilizers are measured.
- Thirty-two patterns show how the pieces fit together. They say nothing about speed, or about accuracy on larger codes.
- The counts in section 6 come from one test host, and no outside group has reproduced them yet. They are about faithfulness, not about logical error rates. Section 5 is the reason the two must be kept apart.

## References

- White paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Release test results, 78 pages: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- User manual, 52 pages: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information*, Cambridge University Press, 2000, chapter 10.
- D. Gottesman, *Stabilizer Codes and Quantum Error Correction*, PhD thesis, California Institute of Technology, 1997, [arXiv:quant-ph/9705052](https://arxiv.org/abs/quant-ph/9705052).
