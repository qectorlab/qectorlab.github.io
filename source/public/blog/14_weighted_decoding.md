# Why a decoder might choose two flips over one

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013)

Three bits sit in a row. The first sensor compares bits zero and one. The second compares bits one and two. Only the first sensor fires. One explanation is a single flip on bit zero. Another is a pair of flips on bits one and two.

If the first bit is extremely reliable and the other two are noisy, the pair may be more likely. This example is small enough to settle the question by direct multiplication. Then we can check whether a weighted decoder makes the same choice and find the precise point where the preference changes.

## Account for the bits that did not flip

Assume independent flips with probabilities 0.001, 0.1 and 0.1. For the single flip to be the entire pattern, the other two bits have to stay quiet. Its probability is 0.001 times 0.9 times 0.9. For the pair to be the entire pattern, the first bit has to stay quiet. That gives 0.999 times 0.1 times 0.1.

The two patterns have probabilities 0.00081 and 0.00999. These are probabilities before we condition on the syndrome. After the sensors report disagreement followed by agreement, we can discard all other patterns. Divide each surviving probability by the sum of the two to obtain their conditional probabilities.

Use the same interpreter for all three blocks. The first calculation needs only Python. Later blocks use NumPy and QECTOR Mega 5.0.0 with no key.

```python
from math import prod, log

p = [0.001, 0.1, 0.1]
candidates = [(1, 0, 0), (0, 1, 1)]
def probability(bits, rates):
    return prod(q if b else 1 - q for b, q in zip(bits, rates))

mass = [probability(bits, p) for bits in candidates]
for bits, value in zip(candidates, mass):
    print(bits, f"{value:.5f}", f"{value / sum(mass):.4f}")
```

```text
(1, 0, 0) 0.00081 0.0750
(0, 1, 1) 0.00999 0.9250
```

The second column answers how often the pattern occurs overall. The third answers how often it occurs among shots with this particular syndrome. This distinction matters when a decoder is asked to report confidence as well as a correction.

## Replace multiplication with addition

Start from the probability that no bit flipped. For each selected bit with error probability p, replace the factor one minus p by p. That change multiplies the baseline by the odds p divided by one minus p.

The baseline is common to every candidate on this shot. Maximizing the remaining product is equivalent to minimizing its negative logarithm. This gives one additive price for each flip,

$$
w_i = \log\frac{1-p_i}{p_i}.
$$

When a bit is very reliable, its price is large. As the flip probability approaches one half the price approaches zero. Two moderately expensive edges can cost less than one very expensive edge. This is why feeding raw probabilities as positive costs would reverse the intended preference in many cases.

```python
weights = [log((1 - q) / q) for q in p]
for bits in candidates:
    cost = sum(b * w for b, w in zip(bits, weights))
    print(bits, f"cost {cost:.4f}")
```

```text
(1, 0, 0) cost 6.9068
(0, 1, 1) cost 4.3944
```

The units are natural logarithms. Changing the logarithm base multiplies all costs by the same positive constant and preserves their mathematical ordering. Finite precision can still matter in a near tie. Keep the unrounded values for the decoder.

## Give the matcher both models

The list of weights follows the data-bit indices. It has three entries even though we measure only two checks. Each column of the parity-check matrix represents one possible flip. In this graph the two outside flips connect a sensor to a boundary and the middle flip connects both sensors.

```python
import numpy as np
import qector_mega as qm

checks = [[0, 1], [1, 2]]
s = np.array([1, 0], dtype=np.uint8)
for name, costs in [("equal", [1.0] * 3), ("calibrated", weights)]:
    dec = qm.SparseBlossomDecoder(checks, n_qubits=3, edge_weights=costs)
    answer = dec.decode(s)
    print(name, answer, "syndrome", answer[:-1] ^ answer[1:])
```

```text
equal [1 0 0] syndrome [1 0]
calibrated [0 1 1] syndrome [1 0]
```

Both answers satisfy the sensors. Applying the two answers in succession flips all three data bits. They therefore differ by the logical operation of the repetition code. Changing an assumed probability can change the predicted logical outcome without changing the measured data at all.

## Locate the decision boundary

Keep the last two probabilities at one tenth and let the first be x. The two likelihoods tie when 0.81 times x equals 0.01 times one minus x. Solving gives x equal to one divided by 82, about 1.22 percent. Below that point the pair wins. Above it the single flip wins.

This calculation gives a practical sensitivity check. If your estimate of x lies close to the boundary, repeat the analysis at plausible values on either side. A large change in predicted logical behavior is a reason to improve calibration. If the plausible range stays on one side, refining that estimate may leave the decision unchanged for this syndrome.

## When independent weights fail

Suppose a single physical event can flip the last two bits together. Multiplying their marginal probabilities would ignore the shared cause. For a circuit, retain the common mechanism in the [detector error model](/blog/13DemPipeline/). For a code with two related check sectors, the [CSS matching example](/blog/31CssCorrelatedMatching/) shows how one fault can leave evidence in both.

Known losses are another special case. A completely unknown binary value has equal odds in the two directions. A decoder with an explicit [erasure mask](/blog/29ErasureDecoding/) lets the caller identify the lost positions on each shot.

## Check the order of the weights

Reverse the three physical probabilities while leaving the observed syndrome alone. Now the very reliable site is on the right. The two-flip explanation has to include it, while the single-flip explanation uses only the noisy left site. Work through the products again. The single-flip probability becomes 0.1 times 0.9 times 0.999. The pair probability becomes 0.9 times 0.1 times 0.001.

This is a useful test for an importer that translates hardware labels into column indices. Both sets of costs have the same minimum, maximum and average. A summary of the calibration cannot reveal the reversed order. An asymmetric input with a known winning correction can.

## Limits

All probabilities here are chosen for illustration. The calculation assumes perfect checks and independent binary flips with probabilities strictly between zero and one half. At zero the logarithm needs special handling. Above one half the cost becomes negative, outside the positive-cost construction used here. The example selects a most likely individual pattern. A larger quantum code may have many equivalent patterns whose combined probability matters.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
