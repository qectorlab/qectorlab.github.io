# How to tell what an experimental decoder actually learned

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

Suppose a decoder sees the same four check readings twice. On Monday a single bit flipped. On Tuesday the other four bits flipped together. If the decoder receives only those readings, it has no way to identify the day. More training cannot supply information that is missing at inference time.

What a model can learn is how often each explanation occurs in a particular setting. Whether that helps depends on which setting supplied the labels, what the model sees at deployment and which part of the software produced the answer. We will use an exhaustive example to separate these questions.

## A small experiment where the labels disagree

Consider five neighboring data bits. Each sensor reports the XOR of an adjacent pair. A pattern of flips and its complement produce identical readings. There are 32 possible patterns and 16 possible syndromes. Each syndrome has two explanations, one of weight at most two and one of weight at least three. The weight counts the flipped bits.

If we draw uniformly from those 32 patterns, each explanation within a pair is equally likely. Any fixed, faithful answer to a syndrome recovers exactly one member of its pair. A classifier could score perfectly on the check equations and still lose the encoded bit half of the time.

Instead suppose each bit flips independently with probability one tenth. A pattern of weight one has probability 0.1 times 0.9 to the fourth power. Its weight-four partner has probability 0.9 times 0.1 to the fourth power. Their ratio is 729. A training set balanced by pattern would hide this strong asymmetry unless the loss or sampling scheme restored it.

## An experimental decoder that needs no training data

The manual describes `AmbiguityClusterDecoder` as belief propagation followed by enumeration inside ambiguous clusters. Belief propagation estimates which bits are likely to have flipped by exchanging messages between bits and checks. Enumeration tries assignments in a selected part of the problem. The scope of the enumeration matters. Searching one selected cluster exactly need not yield a global optimum.

Run the following with QECTOR Mega 5.0.0 and NumPy, no key. Each possible error appears once. We also keep a separate probability for each row under the independent noise model.

```python
from itertools import product
import numpy as np
import qector_mega as qm

errors = np.array(list(product([0, 1], repeat=5)), dtype=np.uint8)
checks = [[j, j + 1] for j in range(4)]
s = errors[:, :-1] ^ errors[:, 1:]
dec = qm.AmbiguityClusterDecoder(checks, 5, error_rate=0.1)
c = dec.batch_decode(s)
assert np.array_equal(c[:, :-1] ^ c[:, 1:], s)
wrong = np.any(errors != c, axis=1)
w = errors.sum(axis=1)
mass = 0.1 ** w * 0.9 ** (5 - w)
print("uniform", wrong.mean())
print("independent flips", round(float(mass[wrong].sum()), 8))
print("total probability", round(float(mass.sum()), 8))
```

```text
uniform 0.5
independent flips 0.00856
total probability 1.0
```

The two averages use the same decisions. Only the probability assigned to each row changes. On this particular code a nonzero residual that passes every check must flip all five bits. Comparing the full error and correction is therefore a valid logical test here. On a surface code a nonzero residual may be a product of checks. The [syndrome audit](/blog/25SyndromeAudit/) explains the distinction.

The release manual reports 336 failures in 10,000 shots for ambiguity clustering on the gross code at 4 percent, compared with 282 for BP+LSD at order zero. At 6 percent the respective counts were 2,640 and 2,072. These comparisons give a reason to include a conventional baseline when trying a more complex method.

## Was a learned model present?

A graph neural network, or GNN, updates features attached to graph elements by combining information from neighbors. A predecoder can use such information to propose a correction or guide a later stage. An application can also have a conventional route for inputs that the learned stage does not serve.

The following separate example needs a licence with the `ml` capability. It asks about model state immediately after construction. It does not train a network.

```python
# needs the ml capability
import qector_mega as qm

checks = [[j, j + 1] for j in range(4)]
hybrid = qm.HybridDecoder(checks, n_qubits=5)
print("trained weights loaded", hybrid.weights_loaded)
```

```text
trained weights loaded False
```

The release ships without trained weights. A successful constructor call establishes that the interface is available. To attribute a measured outcome to a trained model, keep the identity of the weights and the counts of shots served by each route. Report the overall result as well. The subset selected for a fallback may be systematically harder than the rest.

## Build a test that can disagree with you

Split data by the unit of variation you expect after deployment. If calibration changes between days, reserve whole calibration periods. If you want to reuse the model at another distance, hold out that distance. A random split of shots from one calibration answers the narrower question of generalization within that calibration.

Keep training labels away from the inference inputs. Choose any confidence cut using validation data. Then freeze the weights, the cut and the fallback policy before testing. Run the conventional decoder on exactly the same held-out shots and keep the disagreements for a [paired analysis](/blog/26PairedDecoderBenchmarks/).

Include the cost of constructing features and running the fallback. If a method abstains, report how many shots it leaves unresolved. A model that serves only easy examples can have an impressive conditional success rate even if it contributes very little to the complete system.

One useful control is to keep the entire pipeline in place and turn off the learned decision. Run both versions on identical rows. An improvement that survives this control may come from the conventional fallback or from changes to input processing. Then replace the weights with the chosen trained set and measure the incremental change. Include the number of examples that actually reached the model. If that number is zero, the experiment contains no evidence about the model itself.

## Limits

The enumeration measures one experimental algorithm on a repetition code. The licensed example checks an unloaded model. No training run, device calibration or comparison against a published neural decoder took place here. The gross-code figures describe ambiguity clustering on the release workload and say nothing about the accuracy of trained weights.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
