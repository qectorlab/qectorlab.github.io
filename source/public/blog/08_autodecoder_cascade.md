# When does a second decoder earn its cost?

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

Suppose a quick decoder costs one unit of work per shot and a more thorough one costs five. If you run the quick one first and send every shot onward, you pay six units for the same workload that used to cost five. What fraction of the shots must stop early before the extra stage makes sense?

The answer depends on more than the average cost. Difficult shots can be exactly the ones sent to the second stage. We will first do the simple arithmetic, then use counters in a real decoder to see what the arithmetic leaves out.

## Three decisions that happen at different times

Before an experiment, choose a family of algorithms compatible with the checks and noise model. A preset recommendation can help with this choice. At construction, a decoder may inspect an error model and choose a route based on its structure. During decoding, a cascade can make another decision for each input.

These decisions have different evidence available to them. A preset cannot see the syndrome that will arrive an hour from now. A constructor can see that a particular fault touches three detectors. A first pass can see the correction it just produced and measure its weight.

In QECTOR Mega 5.0.0 the static recommendation below can be queried with no key. Constructing a vendor-specific decoder has separate capability requirements. The names printed here are recommendations for the named presets. The release does not claim calibration on a physical device.

```python
import qector_mega as qm

for name in ("q70", "gross"):
    for goal in ("speed", "accuracy"):
        print(name, goal, qm.AutoDecoder.recommend(name, goal))
```

```text
q70 speed bposd
q70 accuracy bposd
gross speed bposd
gross accuracy bposd
```

A preset is useful when deciding which baselines to try. To decide how a particular batch should be handled we need to look at its actual rows.

## A weight budget controls escalation

`HybridCascadeDecoder` starts with Union-Find. This algorithm grows groups around fired checks and constructs a correction inside them. The cascade can accept a light correction and escalate a heavier one. A weight budget concerns the proposed correction. You cannot use the number of true physical faults to make this decision, since the true faults are normally hidden.

Continue in the same interpreter with NumPy. We use one sector of a distance-five surface code. We draw bit flips once, compute their syndromes and keep the input rows fixed while varying the budget. The core cascade needs no key.

```python
import numpy as np

code = qm.LogicalCode.rotated_surface(5)
n, checks = code.n_qubits, code.hz_checks
H = np.zeros((len(checks), n), dtype=np.uint8)
for i, row in enumerate(checks):
    H[i, row] = 1
errors = (np.random.default_rng(7).random((1000, n)) < 0.04).astype(np.uint8)
shots = errors @ H.T % 2
print("shots", len(shots), "quiet", np.count_nonzero(~shots.any(axis=1)))
```

```text
shots 1000 quiet 375
```

A quiet row can arise from no error or from several flips whose effects cancel. A light answer can similarly be the wrong logical answer. That is why the second block checks a logical observable in addition to the counters.

```python
for limit in (1, 2, 4):
    dec = qm.HybridCascadeDecoder(checks, n, max_accept_weight=limit)
    c = dec.batch_decode(shots)
    assert np.array_equal(c @ H.T % 2, shots)
    residual = errors ^ c
    flips = residual[:, code.logical_z].sum(axis=1) % 2
    print("limit", limit, "accepted", dec.prefilter_hits,
          "escalated", dec.escalations, "wrong", int(flips.sum()))
```

```text
limit 1 accepted 388 escalated 237 wrong 9
limit 2 accepted 507 escalated 118 wrong 9
limit 4 accepted 530 escalated 95 wrong 9
```

A fresh object for each limit keeps the counters separate. Add the two counters and you get 625 on each line. The other 375 inputs had no fired checks. As in table 14 of the release report, the stage counters describe nonempty syndromes. At a limit of one, 388 divided by 625 is the acceptance fraction among those rows. Dividing by 1,000 answers a different question. All three budgets give nine logical flips here, although their routing differs. The last column counts changes to the stored logical Z value. It uses the saved input errors, which played no part in the routing decision.

## Derive the break-even point

Let the first pass cost A on every shot. Suppose the second pass costs B whenever it runs and let h be the fraction accepted early. The expected cost per shot is A plus the fraction sent onward times B. Running only the second decoder costs B. The cascade saves work when h exceeds A divided by B.

For the opening example, accepting exactly one fifth saves one unit on average and spends that unit on the first pass. The two routes break even. Accepting half gives an average cost of 3.5 units. These are invented units for the calculation, independent of the output above.

Now relax the constant-cost assumption. Suppose the first stage accepts inputs that would each have cost very little on the second decoder. The savings are the work the second decoder would have spent on those accepted inputs. Estimate that quantity by running the second decoder alone on the full sample and retaining the shot identities. Subtract the first-pass cost and any overhead for splitting and reassembling the batch.

## Why the decision can change with distance

Even with the same physical error probability, a larger code has more locations that can fail. A fixed cap on total correction weight may therefore accept a much smaller share of inputs. The release tests found that the first stage accepted almost no shots at distance seven and above in the circuit workload. A high acceptance rate on small perfect-measurement examples cannot justify deploying the same cap on a large noisy circuit.

Compare with the [Union-Find walkthrough](/blog/04FastUnionFind/) and keep separate results for each distance. If two budgets produce similar totals, a [paired benchmark](/blog/26PairedDecoderBenchmarks/) can reveal how often the chosen answer actually changed.

The four recommendations at the start happen to name the same family on this wheel. That result is easy to misread as evidence that the speed and accuracy objectives coincide. A preset table only supplies a starting point. Compare the resulting configuration with at least one alternative, keeping the same input distribution and deciding in advance how to score a refusal.

## Limits

The example uses one sector with perfect measurements and a fixed sample. It does not measure processing time, exercise a deadline or identify the best budget for another code. The simplified cost model ignores concurrency and batching. Acceptance counts alone cannot establish a speed advantage or logical accuracy.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
