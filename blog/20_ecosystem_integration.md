# How Stim, sinter and a decoder agree on the same bits

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874)

A circuit produces 24 detector readings per shot. One Python array has 24 columns and another has three. Can they contain exactly the same measurements?

Yes. A byte can hold eight binary readings. The change in layout is easy to describe and surprisingly easy to get wrong. You need to know which end of the byte holds the first detector, where a new row begins and how to handle spare bits at the end. We will send the same sample through a direct decoder and a sinter plugin and compare their logical predictions.

## Who owns which part of the experiment?

Stim can generate a noisy circuit, derive a detector error model and sample detector events alongside logical observable flips. The model associates faults with their consequences. A decoder uses that model and the measured events to predict the flips. The sampled observable values belong to the scoring step.

Sinter organizes many such experiments. A task specifies a circuit and can carry metadata such as the distance and noise setting. A decoder plugin supplies a way to compile a decoder for a particular model and a way to process packed shots. Compiling once allows the same object to serve multiple batches.

We will call that compiled interface directly. This keeps the input rows fixed and avoids a second sampling run. It also lets us inspect each conversion before adding worker processes.

## Check the bit order by hand

Stim packs the first detector into the least significant bit of the first byte. To see why this matters, set only detector zero and detector eight in a nine-detector example. Each should contribute one to its own byte. The final byte has seven unused positions.

Use NumPy, Stim, sinter and QECTOR Mega 5.0.0 in one interpreter. The selected plugin needs no key.

```python
import numpy as np

toy = np.zeros((1, 9), dtype=np.uint8)
toy[0, [0, 8]] = 1
for order in ("little", "big"):
    packed = np.packbits(toy, axis=1, bitorder=order)
    print(order, packed.tolist())
```

```text
little [[1, 1]]
big [[128, 128]]
```

Both arrays have the same shape and the same number of set bits. An assertion on either property would miss the error. Testing specific positions is a better way to check a format conversion. Packing along axis one also matters. Flattening multiple nine-bit rows before packing would let the second shot begin inside the first shot's final byte.

## Build the reference path

Use a small rotated surface-code memory. A detector is a comparison with a predictable value in the ideal circuit. Each row below contains the results of those comparisons for one noisy execution. The second array records whether the logical measurement changed.

```python
import stim
import qector_mega as qm
from qector_mega.sinter_plugin import qector_decoders

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z", distance=3, rounds=3,
    after_clifford_depolarization=0.006,
)
dem = circuit.detector_error_model(decompose_errors=True)
events, truth = circuit.compile_detector_sampler(seed=7).sample(
    shots=1000, separate_observables=True)
data = np.ascontiguousarray(events, dtype=np.uint8)
direct = qm.DemDecoder.from_dem_str(str(dem))
reference = direct.decode_batch_to_observables(data)
print("events", data.shape, "predictions", reference.shape)
```

```text
events (1000, 24) predictions (1000, 1)
```

The [detector model walkthrough](/blog/13DemPipeline/) explains the decomposition request. Here it matters that both routes receive the same model. Changing the decomposition and the storage layout together would make a discrepancy harder to diagnose.

## Exercise the plugin

Look up the sparse matching plugin by its registered name. Compile it against the same model object, then pack each row. The plugin also returns packed data. Unpack exactly the number of logical observables in the model so padding cannot enter the comparison.

```python
plugin = qector_decoders()["qector_sparse"]
compiled = plugin.compile_decoder_for_dem(dem=dem)
packed = np.packbits(data, axis=1, bitorder="little")
result = compiled.decode_shots_bit_packed(
    bit_packed_detection_event_data=packed)
restored = np.unpackbits(result, axis=1, bitorder="little",
                         count=dem.num_observables)
assert restored.shape == reference.shape == truth.shape
print("packed shapes", packed.shape, result.shape)
print("route differences", np.count_nonzero(restored != reference))
print("logical failures", np.any(restored != truth, axis=1).sum())
```

```text
packed shapes (1000, 3) (1000, 1)
route differences 0
logical failures 8
```

Read the last two lines separately. The routes can agree on every prediction and still make mistakes on the stored bit. Both call the same engine, so agreement is a check on the adapter and the options. It provides no independent evidence that this decoder is the best choice for the circuit.

## Move from one batch to a sweep

In a sinter collection job, pass the dictionary from `qector_decoders()` as `custom_decoders` and select the registered names in the list of decoders. The [getting started example](/getting-started/) includes the main function and process guard for a complete collection job.

Record the detector model, decoder name, number of shots, errors and discards for each task. Include the noise setting in the task metadata. A plotted point with only the distance attached can accidentally mix two different physical error rates.

If a sweep uses more than one worker, review the [thread settings](/blog/34BatchThreads/) before interpreting throughput. Each process can have its own pool. For a paired comparison save the actual input sample or arrange for both methods to see identical rows. Two aggregate task results do not establish which individual shots changed.

## Check the adapter in smaller batches

An application may pass a short final batch even if all the earlier batches have the same size. Split the packed data after shot 997 and decode each piece with the same compiled object. The final three rows should give the same predictions they had at the end of the original batch.

```python
pieces = [packed[:997], packed[997:]]
parts = [compiled.decode_shots_bit_packed(
    bit_packed_detection_event_data=part) for part in pieces]
joined = np.concatenate(parts, axis=0)
print("batch lengths", [len(a) for a in parts])
print("same packed result", np.array_equal(joined, result))
```

```text
batch lengths [997, 3]
same packed result True
```

This extra test can catch a wrapper that assumes a fixed number of shots, accidentally carries a row from one batch into another or writes the last predictions at the wrong offset. It also checks that the concatenation happens along the shot dimension. Joining the columns would instead claim that each shot carried additional observables.

When debugging a disagreement, identify the first row where the byte arrays differ. Unpack just that row and list the positions of the set bits. Check those positions against the original detector events before changing the matching settings. The packing example at the start is small enough to run at either end of a file or network boundary.

The split above tests a full prefix and a three-shot suffix while retaining the order of every detector byte. That is a more specific check than comparing totals after two independent sampling runs.

## Limits

The plugin test uses one decoder, one observable and a short fixed sample. The nine-bit toy row tests padding on input. The circuit tests padding on output. This experiment does not exercise distributed collection, file-based fallbacks or independent decoder implementations. Seeded samples may change across environments.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
