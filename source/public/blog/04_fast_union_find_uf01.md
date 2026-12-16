# Union-Find decoding, from growing clusters to peeling a tree

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

A chain of flips can leave just two visible traces, one at each end. Between them the checks see two flips apiece and stay quiet. To repair the chain you need a route between the endpoints. How much work should you spend finding the cheapest route?

Union-Find answers a more local question first. Which groups of endpoints already have enough room to explain their own parity? Once the groups are ready, a simple walk through each group produces a correction. We will work through that walk and then compare the result with matching on a small surface code.

## What a cluster knows

Think of a graph whose vertices are checks and whose edges are possible flips. A fired check is called a defect. A cluster is a connected region of this graph. Its parity is the number of defects inside it modulo two.

Selecting an edge entirely inside the region changes two endpoints. It cannot change the parity of the region as a whole. Consequently an odd group of defects cannot be resolved using internal edges alone. It has to reach another odd group or a boundary that permits one unmatched endpoint. Two odd groups joined together have even parity. Joining an even group to an odd one leaves work to do.

A disjoint-set data structure tracks these groups. The find operation tells you which group contains a vertex. The union operation merges two groups. After a merge, the decoder can update the combined parity by XORing the two old parities. It need not recount all the fired checks in the new region.

In the unweighted construction in the white paper, active odd clusters grow by half an edge at a time. Two neighboring growing clusters can therefore meet in one step. An even cluster can stop growing and still be absorbed later by an active neighbor. Growth determines which edges are available to the next stage.

## Peeling a tree by hand

Take a path of four check vertices A, B, C and D. A and D fired. Suppose growth joined them into a single cluster. Starting at A, there is only one way to fix the leaf. Choose the edge AB, remove A, and toggle the pending parity at B. Now B is the leaf and needs BC. Repeat with CD. At the end D has been toggled once and is satisfied.

Try the pattern where A and B fired instead. Choosing AB immediately clears B. The remaining two edges can be left alone. The same tree supports two different corrections because the pending parity travels toward the root as leaves are removed.

On a graph with cycles the decoder can retain a spanning tree, a subset that connects every vertex without a loop. Peeling that tree gives a definite sequence of forced decisions. The choice of tree matters. A shorter correction may have used an edge that was left out.

## A test with a logical observable

Use one sector of a distance-five rotated surface code. We introduce independent X flips and measure the Z checks perfectly. A logical Z operator is a set of positions whose overlap parity with a residual X error tells us whether the encoded Z value changed.

Run the blocks in order with NumPy and QECTOR Mega 5.0.0, no key. We save the sampled flips for scoring and give the decoders only the check readings.

```python
import numpy as np
import qector_mega as qm

code = qm.LogicalCode.rotated_surface(5)
checks, n = code.hz_checks, code.n_qubits
H = np.zeros((len(checks), n), dtype=np.uint8)
for j, support in enumerate(checks):
    H[j, support] = 1
errors = (np.random.default_rng(7).random((2000, n)) < 0.05).astype(np.uint8)
shots = errors @ H.T % 2
print("checks, bits", H.shape)
print("shots with a fired check", np.any(shots, axis=1).sum())
```

```text
checks, bits (12, 25)
shots with a fired check 1446
```

For each decoder we first check the correction against the syndrome. Then we XOR the correction with the input error and count odd overlaps with logical Z. A residual can have many nonzero bits while acting trivially on the encoded information.

```python
failed = {}
for name, cls in [("clusters", qm.UnionFindDecoder),
                  ("matching", qm.SparseBlossomDecoder)]:
    answers = cls(checks, n).batch_decode(shots)
    assert np.array_equal(answers @ H.T % 2, shots)
    residual = answers ^ errors
    failed[name] = residual[:, code.logical_z].sum(axis=1) % 2 == 1
    print(name, int(failed[name].sum()))
print("different outcomes", np.count_nonzero(failed["clusters"] ^ failed["matching"]))
```

```text
clusters 39
matching 34
different outcomes 9
```

The final line counts shots where changing the algorithm changes the logical result. A difference between the totals can hide exchanges in both directions. Keep the two Boolean arrays for a [paired comparison](/blog/26PairedDecoderBenchmarks/) if that distinction matters to the decision.

## When the simple cost argument changes

Unweighted Union-Find has nearly linear disjoint-set work. That observation concerns how the groups are maintained. If crossing edges carries different costs, tracking the next growth event can become expensive even when merging groups is cheap.

On circuit-level detector error models the release implementation rescans the weighted frontier. The release tests measured throughput between 0.01 and 0.27 times PyMatching's on those workloads. At distance nine and 0.5 percent circuit noise, Union-Find failed 1,035 of 100,000 shots and matching failed 843. The [decoder selection guide](/blog/16DecoderSelection/) separates this case from decoding data errors with ideal checks.

If you plan to run many shots, construct the decoder once for each fixed graph. Compare the full route from the input format you actually receive to the output you actually need. A quick cluster merge is only one operation along that route.

The two totals in this sample differ by five, while nine outcomes change. Solve for the two directions by adding and subtracting those numbers. Seven shots fail only under Union-Find and two only under matching. A small net difference can therefore hide several changes that go against the apparent winner. Nine discordant observations are a thin basis for choosing a decoder for a different noise model.

## Limits

The small example has perfect measurements, a single noise probability and one logical observable. It does not exercise faults during gates, measure processing time or establish a threshold. The circuit figures come from the release tests on one host. They give no independent measurement of other implementations of Union-Find.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
