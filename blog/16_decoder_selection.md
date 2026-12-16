# Which decoder should you use? A decision guide

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

A decoder uses the checks that fired (the *syndrome*) to infer a correction. Start with your input format and the number of checks a single fault can trigger. Then compare candidates on the same shots. The script in section 10 shows how.

## 1. Two questions decide most of it

**How many checks can one fault flip?** If each fault flips at most two checks, you can draw each pair as an edge between checks. A single detection can connect to a boundary. Matching works on this kind of graph. A fault that flips three or more checks needs a different treatment, such as decomposition or belief propagation.

**What input do you have?** A check list gives the qubits each check touches. Use it for data errors with perfect measurements. For noisy circuits, Stim can produce a *detector error model* (DEM) listing fault probabilities and their effects on detectors and logical observables.

```text
A Stim detector error model?         -> DemDecoder.from_dem_str(text)
Rounds arriving one at a time?       -> StreamingDecoder (licensed)
Every qubit in at most two checks?   -> SparseBlossomDecoder
                                        (UnionFindDecoder when speed matters more)
Otherwise                            -> BPOSDDecoder(osd_order=4) or BpLsdDecoder
```

`DemDecoder` also routes by itself. A graph-like model goes to the matcher you asked for. A model with hyperedges goes to BP-OSD, and the property `hyperedge_route` says why.

## 2. Surface, toric and repetition codes

Start with exact minimum-weight matching, which finds a lowest-weight set of errors that explains the syndrome: `SparseBlossomDecoder(checks, n_qubits)` for a list of checks, `DemDecoder.from_dem_str(str(dem))` for a circuit.

In the release tests, sparse blossom failed exactly the shots PyMatching 2.4.0 failed at 98 of 98 circuit-noise points of the rotated surface code, from distance 3 to 99. Equal-weight ties can lead to different predictions on other inputs.

**Circuit noise with Y errors.** A Y error is an X and a Z error on the same qubit, so it fires both kinds of check. Stim splits such a fault into two matchable pieces, and plain matching then forgets that they came together. The correlated mode decodes once, lowers the weight of the edges that share a mechanism with its first answer, and decodes again. Turn it on with `enable_correlations=True`, on a model built with `decompose_errors=True`. At a physical error rate of 0.5 % and 100,000 shots it failed 59, 30, 15 and 7 shots at distances 15, 17, 19 and 21, against 308, 223, 158 and 108 for plain matching. It is tied with PyMatching's own correlated mode from distance 5 up.

For code-capacity depolarizing noise, where you hold both check lists yourself, use `CssMatchingDecoder(hx, hz, n_qubits, error_rate, enable_correlations=True)`.

One trap: `py_generate_surface_code_checks(d)` returns the X and Z checks together, and that list is not graph-like. For matching, take one half, for example `LogicalCode.rotated_surface(d).hz_checks`.

## 3. qLDPC codes

Surface codes are quantum low-density parity-check (qLDPC) codes too. The distinction that matters here is how many checks touch each qubit. In the gross code a qubit participates in three checks of one type, so ordinary matching cannot represent its effect as one edge.

*Belief propagation* (BP) passes probability estimates between checks and qubits. If the estimates leave checks unsatisfied, *ordered-statistics decoding* (OSD) uses the resulting ranking to solve a linear system. *Localized statistics decoding* (LSD) works inside smaller clusters.

- `BPOSDDecoder(checks, n_qubits, error_rate, osd_order=4)`
- `BpLsdDecoder(checks, n_qubits, error_rate)`, which has no `batch_decode`: loop over the shots.

Orders 0 to 4 need no key. Orders 5 to 8 need the `qldpc_advanced` capability, a named right carried by a licence key. A higher order can cost more work without reducing failures.

On the `[[144, 12, 12]]` gross code under code-capacity noise at 5, 6 and 7 %, these decoders failed fewer shots than ldpc 2.4.1 in 12 of 12 comparisons on the same 20,000 shots. The cause is numerical and is explained in [why belief propagation breaks at 38.12](/blog/22QldpcGrossCodeOverflow/). The lead was measured on three qLDPC codes at 2 to 7 % only. Where BP messages stay small, as on surface codes, the two libraries agree.

## 4. Small codes

For a code with few enough syndromes to list, `LookupTableDecoder(checks, n_qubits, max_entries=4096)` stores a minimum-weight correction for each syndrome when it is built. Decoding is then a table lookup, and a complete table is an exact minimum-weight decoder.

Read `table_size` after construction. Without `max_entries` the table is empty, and any syndrome missing from the table is decoded by Union-Find: minimum weight is no longer guaranteed. In the release tests the table was complete for toric codes of size 3 and 4, and partial at size 5.

## 5. Erasures

An *erasure* is a fault whose location the hardware reports, for example a lost atom. Knowing where it happened is valuable information. `ErasureBpOsd` takes an `ErasureMask` for each shot and assigns each erased position a prior error probability of one half.

On the gross code at 2 % noise with 15 % of the qubits erased, it failed 177 shots in 10,000, against 237 for ldpc given the same erasure information. Two things to know first. This class takes Python lists, not NumPy arrays. And keep its default min-sum scaling of 0.75: with a factor of 1.0 the same point gave 441 failures. [Decoding with erasures](/blog/29ErasureDecoding/) has a worked example.

## 6. When you need a confidence value

`SoftOutputDecoder.from_dem_str(str(dem))` is a matching decoder that also returns the *complementary gap* for each shot: how much heavier the best correction with the opposite logical outcome is. A small gap marks a shot the decoder could barely call.

At distance 11 and 0.3 % noise, discarding the least confident 1 % of shots lowered the logical error rate of the rest from $2.5 \times 10^{-4}$ to $5 \times 10^{-6}$. The gap ranks shots well, but it is not a calibrated probability. [Choosing a gap threshold](/blog/28PostSelectionThreshold/) shows how to pick a cut without fooling yourself.

## 7. Speed before accuracy

*Union-Find* grows clusters around the fired checks until each cluster can be corrected from inside, then picks a correction within the clusters. It runs in almost linear time and does not search for the lowest-weight answer. `UnionFindDecoder` decodes one syndrome at a time, and `BatchDecoder` runs the same algorithm over many syndromes on a thread pool.

The accuracy cost is real. In the user manual's example (20,000 bit-flip patterns at 5 % on one half of the distance-7 rotated surface code) Union-Find fails 443 shots where matching fails 307.

The published caveat matters more. On full circuit-level models, Union-Find in this release is not the fast option: it ran at 0.01 to 0.27 times PyMatching's speed, and it was less accurate than matching up to distance 21. At distance 9 and 0.5 % noise it failed 1,035 shots in 100,000 where matching failed 843. Use sparse blossom there. Union-Find's place is code-capacity decoding of graph-like codes.

The same holds for `HybridCascadeDecoder`, which tries Union-Find first and escalates to a stronger decoder. On circuit-level models from distance 5 on, its first stage accepts few shots, so it does not pay for itself. Accuracy is unaffected.

## 8. Decoding while the experiment runs

A running experiment produces one round of syndromes after another and cannot wait for the last one. `StreamingDecoder` decodes a window of recent rounds, commits the early part of the correction and carries the rest forward. The streaming classes need a licence with the `streaming_realtime` capability. Without it the constructor refuses, as the example in section 10 shows.

On toric codes under *phenomenological* noise (data errors and wrong measurement outcomes), windowed decoding differed from matching on the full history by −6 to +13 failures per 10,000 shots, and 15 of 16 rows were within two standard errors. Nothing is proved about it beyond the fact that every correction it returns reproduces the syndrome.

## 9. Quick reference

| Input or goal | First class to try | Check before running |
|---|---|---|
| Graph-like checks | `SparseBlossomDecoder` | Separate X and Z checks |
| Circuit faults | `DemDecoder` | Decompose correlated faults for matching |
| High-degree qubits | `BPOSDDecoder` or `BpLsdDecoder` | Check the OSD order |
| Few syndromes | `LookupTableDecoder` | Inspect table coverage |
| Known losses | `ErasureBpOsd` | Supply a mask per shot |
| Post-selection | `SoftOutputDecoder` | Validate the gap cut on held-out shots |
| Fast code-capacity trials | `UnionFindDecoder` | Compare failure counts with matching |
| Incoming rounds | `StreamingDecoder` | Requires `streaming_realtime` |

## 10. Three decoders, the same shots

A table of published results does not replace a run on your own problem. The script below builds a distance-7 surface-code memory experiment with circuit-level noise at 0.6 %, samples 4,000 shots once, and gives the same shots to plain matching, correlated matching and Union-Find. A shot *fails* when the decoder's prediction of the logical observable is wrong. The last lines try to build a streaming decoder with no key.

```python
import numpy as np
import stim
import qector_mega as qm

p = 0.006
circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=7,
    rounds=7,
    after_clifford_depolarization=p,
    before_round_data_depolarization=p,
    before_measure_flip_probability=p,
    after_reset_flip_probability=p,
)
dem = circuit.detector_error_model(decompose_errors=True)
events, truth = circuit.compile_detector_sampler(seed=7).sample(
    4_000, separate_observables=True
)
events = np.ascontiguousarray(events, dtype=np.uint8)

candidates = [
    ("sparse blossom", {}),
    ("sparse blossom, correlated", {"enable_correlations": True}),
    ("Union-Find", {"method": "union_find"}),
]
failed = {}
for name, options in candidates:
    decoder = qm.DemDecoder.from_dem_str(str(dem), **options)  # build once, reuse
    predicted = decoder.decode_batch_to_observables(events)
    failed[name] = np.any(predicted != truth, axis=1)
    print(f"{name:27s} {int(failed[name].sum()):3d} failures in {len(events)} shots")

plain = failed["sparse blossom"]
for name in ("sparse blossom, correlated", "Union-Find"):
    only_it = int((failed[name] & ~plain).sum())
    only_plain = int((plain & ~failed[name]).sum())
    z = (only_it - only_plain) / (only_it + only_plain) ** 0.5
    print(f"{name:27s} fails alone on {only_it:2d} shots, plain matching alone on {only_plain:2d}, z = {z:+.2f}")

checks, n_qubits = qm.py_generate_toric_code_checks(5)
try:
    qm.StreamingDecoder(checks, n_qubits=n_qubits, window=5)
except qm.ConfigError as exc:
    print("ConfigError:", exc)
```

With `qector-mega` 5.0.0 and `stim` 1.16.0 this prints:

```text
sparse blossom               63 failures in 4000 shots
sparse blossom, correlated   42 failures in 4000 shots
Union-Find                   71 failures in 4000 shots
sparse blossom, correlated  fails alone on 12 shots, plain matching alone on 33, z = -3.13
Union-Find                  fails alone on 16 shots, plain matching alone on  8, z = +1.63
ConfigError: license capability 'streaming_realtime' is not included in the community licence must be granted by the installed licence
```

The first three lines count failures. The next two compare [shots where the decoders disagree](/blog/26PairedDecoderBenchmarks/). Correlated matching rescues 33 shots and loses 12. Union-Find loses 16 and rescues 8. Its observed disadvantage of eight shots is inconclusive here. The printed z scores use a normal approximation for paired counts.

The last line shows the typed error raised when the streaming capability is missing.

## 11. When to keep PyMatching

If PyMatching already works for your circuit, compare construction cost as well as throughput. At distances 59 and above QECTOR Mega took 5.5 to 8.4 times as long to build the decoder. At distances 21 to 51 its peak memory use was 4.1 to 4.4 times as high. These costs matter when each circuit runs for only a few shots.

For repeated use, the one-thread batch throughput ranged from 0.88 to 1.84 times PyMatching's, falling below parity at distances 7 to 11. QECTOR Mega ships as compiled wheels. If you need to change the matching implementation itself, PyMatching provides source code.

## 12. Limits

- The release benchmark figures quoted here describe the test host, an Intel Xeon at 2.00 GHz with 8 virtual CPUs and one NVIDIA Tesla T4. No independent group has reproduced them, and no threshold value is claimed for any decoder.
- This guide names a first candidate for each situation. It is not a ranking. The decoder that wins on your code and your noise is found by a same-shot comparison on your own data.
- The example is one distance, one noise level and 4,000 shots.
- Left out: the GPU classes (they need the `gpu` capability and an NVIDIA device, and CUDA BP-OSD ran at 0.54 to 2.17 times the speed of eight CPU threads, slower at 3 of 6 points), the learned predecoders (experimental, shipped without trained weights), the IonQ and Pasqal presets (not calibrated on a device), and the licensed Relay-BP, belief-matching and tensor-network decoders.

## References

- White paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Release test results, 78 pages: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- User manual, with the table "Choosing a decoder": [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- O. Higgott and C. Gidney, "Sparse Blossom: correcting a million errors per core second with minimum-weight matching", [arXiv:2303.15933](https://arxiv.org/abs/2303.15933)
- N. Delfosse and N. H. Nickerson, "Almost-linear time decoding algorithm for topological codes", Quantum 5, 595 (2021)
- J. Roffe, D. R. White, S. Burton and E. Campbell, "Decoding across the quantum low-density parity-check code landscape", Physical Review Research 2, 043423 (2020)
- T. Hillmann et al., "Localized statistics decoding: a parallel decoding algorithm for quantum low-density parity-check codes", [arXiv:2406.18655](https://arxiv.org/abs/2406.18655)
