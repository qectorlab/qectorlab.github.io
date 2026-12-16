# How large a code would meet your error budget?

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874)

A memory has to survive a million rounds. You can tolerate a one percent chance of failure during the whole run. A decoder benchmark gives you a rate for a short experiment at distance five. How far is that from the memory you need?

There are two calculations here. First translate the requirement into the unit measured by the experiment. Then ask how a proposed model changes the rate as you enlarge the code. The first calculation can be conservative without knowing the correlations between rounds. The second needs evidence about the hardware, noise and decoder.

## Turn a lifetime into a target

Suppose a failure in any one round counts as failure of the job. If every round has failure probability at most q, the probability of at least one failure is at most the number of rounds times q. This is the union bound. It holds even when different rounds are dependent.

If the rounds are independent with a common failure probability, the probability that all succeed is the product of their success probabilities. That gives a slightly less conservative target. Use the logarithm and exponential functions designed for small changes around one to avoid losing digits in the calculation.

Run the blocks together. The first uses the Python standard library. The later ones use QECTOR Mega 5.0.0 with no key.

```python
from math import expm1, log1p

rounds = 1_000_000
budget = 0.01
target = budget / rounds
independent = -expm1(log1p(-budget) / rounds)
print(f"union bound {target:.6g}")
print(f"independent {independent:.6g}")
```

```text
union bound 1e-08
independent 1.00503e-08
```

The goal here concerns at least one failure. A final logical bit measurement can hide two flips that cancel. Dividing an end-of-experiment error probability by the number of rounds can therefore give a misleading input to this calculation. Establish the [definition of a failure](/blog/15LogicalErrorRates/) before fitting a curve.

## State the scaling assumption

For a planning exercise, suppose the failure probability per round follows

$$
q(d,p) = A (p / p_*)^{(d+1)/2}.
$$

Here d is an odd distance, p is a physical error probability and p_* is a reference scale chosen by the analyst. A sets the overall height of the curve. This form is motivated by the number of faults needed to defeat an ideal bounded-distance correction under simple independent noise. Circuits, correlations and imperfect algorithms can change that behavior.

We will choose a reference scale of 0.01 purely for arithmetic. The API calls the parameter `p_threshold`. Supplying that argument does not measure a threshold. Every rate used for fitting below is synthetic. We deliberately picked values that fit the assumed curve exactly so we can check the calculation.

## Fit at one distance

At distance five the exponent is three. Doubling the physical error probability multiplies the modeled failure probability by eight. The two invented measurements have precisely that ratio. Ask the fitted model for an intermediate point and compare with the formula.

```python
import qector_mega as qm

scale = 0.01
model = qm.LogicalErrorModel(distance=5, p_threshold=scale)
print("before fit", model.calibrated)
model.fit_prefactor([(0.001, 0.0001), (0.002, 0.0008)])
print("after fit", model.calibrated)
print(f"A = {model.prefactor:.3f}")
print(f"intermediate {model.predict(0.0015):.7f}")
```

```text
before fit False
after fit True
A = 0.100
intermediate 0.0003375
```

The calibration flag tells us that a fit took place. It cannot tell us whether the input values were measured, whether the scale was well chosen or whether the same coefficient applies at a different distance. Measurements at a single distance cannot identify both A and the reference scale in this formula. A change of scale can be absorbed into the fitted coefficient.

## Compare candidate distances

Consider a physical error probability of 0.0015. Evaluate odd distances explicitly so the allowed choices and stopping rule are visible. The rotated surface code in this example uses d squared data qubits. Check measurement hardware, routing and spare qubits would add to that count.

```python
def choose(p, a, reference, goal):
    for d in range(3, 52, 2):
        estimate = a * (p / reference) ** ((d + 1) // 2)
        if estimate <= goal:
            return d, d * d, estimate
    raise ValueError("no candidate in range")

for p in (0.0012, 0.0015, 0.0018):
    d, data, rate = choose(p, model.prefactor, scale, target)
    print(p, "distance", d, "data", data, f"rate {rate:.3g}")
```

```text
0.0012 distance 15 data 225 rate 4.3e-09
0.0015 distance 17 data 289 rate 3.84e-09
0.0018 distance 19 data 361 rate 3.57e-09
```

Changing the physical input by twenty percent on either side of the central value can change which discrete size qualifies. The estimate may sit well below the target because increasing an odd distance by two multiplies the predicted rate by another factor of p divided by the reference scale.

## Decide what to measure next

Collect several distances near the range where failures are frequent enough to count. Fit on part of the data and reserve another distance for a prediction check. Plot the observed rates alongside their uncertainty intervals. A model that misses a withheld point by more than the sampling uncertainty needs investigation before extrapolation.

The [shot planning guide](/blog/27ShotsAndConfidence/) shows why observing no failures in a small run cannot establish a tiny rate. As a rough one-sided 95 percent bound, three divided by the number of independent trials gives the upper limit after zero observed failures. A target of one in a hundred million demands a substantial validation effort even under that simple assumption.

Compare the proposed distance with the [actual code construction](/blog/36ValidateACode/) too. A larger block only helps if its checks, logical operators and decoder implement the intended code.

## Count the cost of one more step

The middle row selects distance 17 in this model. Compare it with its nearest smaller and larger odd neighbors. The step from 15 to 17 adds 64 data qubits. The step from 17 to 19 adds another 72. Both steps multiply the modeled rate by 0.15 for the central physical probability, since each increases the exponent by one.

Consider what happens if the controller can only support 250 data positions. The central estimate then exceeds the available space. A useful design question is how much the physical error probability would have to improve for distance 15 to qualify. Invert the planning formula with the same fitted coefficient.

```python
d = 15
maximum_p = scale * (target / model.prefactor) ** (2 / (d + 1))
print("data positions", d * d)
print(f"maximum modeled p {maximum_p:.6f}")
```

```text
data positions 225
maximum modeled p 0.001334
```

This is a conditional target for the assumed curve. It gives a concrete value to compare with calibration data, and a reason to revisit the fit if the operating point changes.

## Limits

This is a sizing exercise with invented inputs. It supplies no measured threshold, hardware forecast or guarantee of survival. The distance model omits correlated bursts, changing calibration, leakage and feedback delays. A deployment estimate also needs physical resources beyond the data qubits and a model of the full logical workload.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
