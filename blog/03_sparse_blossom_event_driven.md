# How sparse blossom finds pairs without listing every pair

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

Imagine an experiment with thousands of detectors and just two unexpected readings. A detector is a parity comparison whose value should be predictable in the absence of noise. Most of the graph that connects these detectors may be quiet on this shot. On the next shot the two surprises could be somewhere else.

A matching decoder needs the geometry of possible errors and the locations of the surprises. Those pieces have different lifetimes. The geometry can often be reused for a whole experiment. The locations change on every shot. Sparse blossom uses that distinction to avoid writing down a complete graph of distances between surprises.

## What a complete graph would contain

Call the unexpected readings defects. If there are ten defects, there are 45 unordered pairs before considering boundaries. With a hundred defects there are 4,950. A traditional construction can put the shortest path distance for each pair on an edge in a new graph. The [matching problem](/blog/02BlossomMwpmExact/) then asks for a set of disjoint pairs of minimum total cost.

Those numbers count candidate pairs. They do not count physical qubits or detector sites. A detector graph with a million vertices could have no defects on a particular shot. Another shot on exactly the same hardware could require many pairs. The amount of work needed to find partners depends on the location and density of the defects as well as the size of the code.

Instead of computing the whole table, imagine starting a search at each defect and growing a region around it. Distances are measured along possible errors. A long edge takes longer to cross than a short edge. A collision identifies a relationship that might matter to the matching.

## Follow one event by hand

Put two defects three units apart on a line with no closer boundaries. If both regions start at radius zero and grow by one unit per unit of algorithmic time, their radii sum to three at time 1.5. The meeting point is inside an edge when all edges have unit length. There is no reason to round the distance to the next vertex.

If a region instead has a boundary one unit away, it can reach that boundary at time one. The second event calculation assumed that both regions kept growing. Once the first event changes a region's state, that assumption needs to be checked again.

The white paper describes growing, frozen and shrinking regions. Their radii track variables in a second optimization problem called the dual. Feasible dual values give a lower bound on the price of a matching. An edge becomes tight when the bound associated with it reaches its cost. The search uses tight connections to extend or rearrange a partial matching.

A collision alone does not settle a pair permanently. A later connection may open an alternating path, a chain that switches between unused and matched edges. Flipping those choices can match two previously unmatched endpoints. Odd cycles can require contraction into blossoms. The ability to revise earlier choices is essential to the minimum-weight guarantee.

## Exercise every defect pattern

We can test the public result without inspecting an internal event queue. Use seven data bits in a line. The six adjacent comparisons admit 64 possible measurement patterns. Each pattern has exactly two explanations. Once you choose the first bit, every remaining bit is determined by its predecessor and the comparison between them.

Run these blocks together with NumPy and QECTOR Mega 5.0.0. The example uses no key.

```python
from itertools import product
import numpy as np
import qector_mega as qm

checks = [[j, j + 1] for j in range(6)]
decoder = qm.SparseBlossomDecoder(checks, n_qubits=7)
shots = np.array(list(product([0, 1], repeat=6)), dtype=np.uint8)
answers = decoder.batch_decode(shots)
print(shots.shape, answers.shape)
print("explained", np.all((answers[:, :-1] ^ answers[:, 1:]) == shots))
```

```text
(64, 6) (64, 7)
explained True
```

For the first explanation choose zero as the first bit. Successive XORs reconstruct the remaining bits. Complementing the entire row gives the second explanation. Seven is odd, so their weights can never tie.

```python
first = np.zeros_like(answers)
first[:, 1:] = np.bitwise_xor.accumulate(shots, axis=1)
weights = first.sum(axis=1)
best = np.minimum(weights, 7 - weights)
print("wrong cost", np.count_nonzero(answers.sum(axis=1) != best))
print("counts by cost", np.bincount(best.astype(int)))
```

```text
wrong cost 0
counts by cost [ 1  7 21 35]
```

There is one zero-cost syndrome. Seven single-bit corrections give seven more. Each of the 21 pairs of bits gives a distinct syndrome, and the remaining 35 come from triples. This independently explains the histogram. It also explains why extending the same test to an even length requires tolerating ties.

## Which costs carry over to another shot?

The script constructs one decoder outside the batch. Rebuilding it for each row would repeatedly pay for the same geometry. When a new circuit changes detectors or a new noise model changes their edge costs, revisit the construction. Reuse requires the model to mean the same thing.

In the release tests, building the matching decoder took 5.5 to 8.4 times as long as PyMatching at distances 59 and above. Peak construction memory was 4.1 to 4.4 times PyMatching's at distances 21 to 51. A workload that builds many graphs and decodes only a few shots on each should include those costs.

For repeated batches on one thread the throughput ratio ranged from 0.88 to 1.84 relative to PyMatching. It fell below one at distances 7 to 11. The [release comparison](/blog/24SparseBlossomSoftOutput/) provides the scope of the measurements. The [batch guide](/blog/34BatchThreads/) shows how to check row order before varying thread counts.

If you want to test more than the histogram, shuffle the 64 input rows and undo the permutation on the answers. The minimum costs must follow the original rows. This makes a useful check on batch processing.

## Limits

The line example checks final costs with equal weights. It neither traces private events nor tests contraction on an odd cycle. The hand calculation describes a possible collision in algorithmic time. It gives no elapsed time on a processor. The performance figures belong to the release host and workloads, with no independent reproduction claimed. Sparse geometry alone gives no fixed latency bound for a dense shot.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
