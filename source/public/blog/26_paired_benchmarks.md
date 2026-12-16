# How to compare two decoders on the same 2,000 shots

Imagine that two decoders each fail six times in a batch of 2,000 shots. Their reported logical error rates are identical. If both failed on the same six shots, replacing one with the other would leave every recorded outcome unchanged. If they failed on disjoint sets, twelve outcomes would change. That difference matters when you want to understand what a second pass through a decoder can recover.

A paired experiment preserves that information. Generate one circuit, sample once, and hand each decoder the same detector events in the same order. Keep the logical observables aside for scoring. This article uses QECTOR Mega’s plain and correlated matching modes to build a small comparison that you can extend to another decoder.

## Choose a question before choosing a batch size

Here the question is whether correlation handling changes the predicted logical observable for a distance-five rotated surface memory. We use five rounds, Z-basis memory and a depolarizing probability of 0.005 after Clifford operations. The circuit generator fixes the placement of those noise instructions. A model with measurement flips, resets or biased errors would be a separate experiment.

Two thousand shots are enough to exercise the plumbing. At a logical error rate of 0.001 you expect roughly two failures. A fluctuation of one event changes the reported rate by 0.0005. Keep the raw counts visible throughout the analysis.

## Generate a single input

Install the [5.0.0 wheel](/installer/) and Stim 1.16.0. Save the following blocks in order in the same Python file. The circuit contains one observable. We check that assumption explicitly because silently flattening several observables would change the unit of analysis.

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
model = circuit.detector_error_model(decompose_errors=True)
sampler = circuit.compile_detector_sampler(seed=7)
events, truth = sampler.sample(2000, separate_observables=True)
assert truth.shape == (2000, 1)
inputs = np.ascontiguousarray(events, dtype=np.uint8)
print(qm.__version__, stim.__version__, inputs.shape)
```

```text
5.0.0 1.16.0 (2000, 120)
```

The detector array has one row per shot. Each column records whether a particular detector fired. The truth array records the sampled observable flips. A decoder that sees the truth array before predicting has access to the answer key.

A fixed seed makes reruns convenient within a matching environment. For a durable comparison across machines, save the arrays and exact detector error model. A generator version, CPU instruction set or change in how samples are batched can affect the stream that a seed produces. A saved input lets another team compare predictions directly.

## Change one decoder option

Both runs use the same sparse matching method and the same decomposed model. The correlation switch tells the decoder whether to use the relationships between decomposed parts of an error. Decomposing a physical mechanism into graphlike pieces can make matching practical while leaving useful relationships between those pieces.

```python
def score(correlated):
    decoder = qm.DemDecoder.from_dem_str(
        str(model),
        method="sparse_blossom",
        enable_correlations=correlated,
    )
    predictions = decoder.decode_batch_to_observables(inputs.copy())
    assert predictions.shape == truth.shape
    return np.any(predictions != truth, axis=1)

plain = score(False)
correlated = score(True)
```

The shape check guards against a subtle NumPy issue. Comparing an array of shape (2000, 1) with a vector of shape (2000,) can produce a square matrix of comparisons through broadcasting. The resulting mean can look plausible even though it compares each prediction with every shot. Matching shapes before scoring makes that mistake visible.

## Count the four outcomes

Each Boolean in the two score vectors means that the corresponding shot failed. Keep the two directions of disagreement separate.

```python
both_right = int((~plain & ~correlated).sum())
rescued = int((plain & ~correlated).sum())
lost = int((~plain & correlated).sum())
both_wrong = int((plain & correlated).sum())
n = len(plain)
assert both_right + rescued + lost + both_wrong == n

print("both correct", both_right)
print("only plain failed", rescued)
print("only correlated failed", lost)
print("both failed", both_wrong)
print("plain rate", (rescued + both_wrong) / n)
print("correlated rate", (lost + both_wrong) / n)
print("absolute reduction", (rescued - lost) / n)
```

```text
both correct 1990
only plain failed 4
only correlated failed 2
both failed 4
plain rate 0.004
correlated rate 0.003
absolute reduction 0.001
```

The shared failures cancel when you subtract the two rates. They still belong in both rates. The two discordant cells determine the observed advantage of one method on these samples.

On the Linux CPython 3.12 wheel with Stim 1.16.0, NumPy 2.5.5 and seed 7, the run produced 1,990 shared successes, four rescues, two losses and four shared failures. Plain matching failed eight times and correlated matching failed six times. The difference rests on only six disagreements. The sample is too small to draw a reliable conclusion about the better method.

For a separate worked example, suppose the plain method alone fails eight times, the correlated method alone fails twice, and both fail four times. The rates are 12/2000 and 6/2000. The absolute reduction is 0.003, or 0.3 percentage points. The ratio is two. Those are illustrative counts. Your run prints the actual four cells.

## How much weight should ten disagreements carry?

For independent shots under a null hypothesis of equal directional failure probabilities, condition on the number of disagreements. Each disagreement is equally likely to point either way. With ten disagreements, seeing eight or more in one specified direction has probability 56/1024. A two-sided exact test includes the equally extreme outcomes in the opposite direction, giving 112/1024, about 0.109.

That example shows how a twofold ratio can coexist with considerable uncertainty. With no disagreements there is no directional evidence at all. If one method has zero failures, publish the counts and an interval appropriate to the sampling plan. Dividing by zero or inserting a convenient artificial failure obscures what happened.

In repeated experiments, decide the number of shots or stopping rule in advance. Selecting the most favorable distance after inspecting many distances changes how you should interpret the result. Keep the full grid and publish the cases where the methods disagree in the other direction.

## Measure the cost of changing the answer

The scoring script deliberately constructs both decoders inside the function. A timing study needs to separate construction, input conversion, decode and scoring. For an instrument that changes circuits frequently, the cost to compile a detector error model can dominate the total. For a long run with one circuit, a large batch spreads that cost across many shots.

Record the processor, number of workers, warm-up policy, batch size, software versions and peak memory. Report the time to the first result and sustained shots per second separately. A team processing a live measurement stream may care more about the slowest fraction of shots than the batch average.

The [release report](https://doi.org/10.5281/zenodo.25176184) describes a 5.2 to 15.4 fold reduction in logical failures for correlated matching against plain matching at distances 15 through 21 and physical noise of 0.5 percent. Our distance-five example lies outside that range. It tests the comparison procedure. To investigate the reported result, reproduce the circuit parameters, shot counts and scoring rules in the report before interpreting any difference.

## Leave a useful record

Store the four counts next to the model and the input hashes. Include a short description of how you treated exceptions, timeouts and discarded shots. When a shot changes classification, its row number gives you a small, precise debugging target. You can inspect the detector pattern, compare observable predictions, and ask whether a tie or a different weighting decision explains the change.

For a larger sweep, the [Sinter example](/getting-started/) shows how to schedule tasks with the built-in plugin. Preserve the paired input whenever you need to identify which individual shots changed. Separate aggregate totals alone cannot reconstruct those four cells.
