# How to check a batch decoder before adding threads

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

A decoder can return an array with exactly the shape you expected and still give you the wrong results if you mix up the rows. Consider two experiments with different syndromes. Swap their corrections and you may turn two good answers into two failures. A throughput counter would never notice.

Before measuring how fast a batch runs, check three things. Does each output row match the answer to the same input in isolation? Does that answer reproduce the measured checks? Did the process actually use the number of decoding threads you requested?

## 1. Set the pool size before the first batch

The CPU batch calls in this example share a pool of worker threads within a process. A pool avoids starting a fresh group of threads for each batch. Its lifetime matters when you change settings in a notebook. Running a cell again can reuse the pool created by an earlier cell.

Start a fresh Python process with NumPy and QECTOR Mega 5.0.0. The following blocks run in order and need no licence key. We will ask for two threads and use all 16 possible syndromes of a five-bit repetition code. Each of the four checks compares a neighboring pair of bits.

```python
from itertools import product
import numpy as np
import qector_mega as qm

print("request accepted", qm.set_batch_threads(2))
checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
decoder = qm.SparseBlossomDecoder(checks, n_qubits=5)
rows = np.array(list(product([0, 1], repeat=4)), dtype=np.uint8)
batch = decoder.batch_decode(rows)
print("threads", qm.pool_threads())
print(rows.shape, batch.shape)
print("late change", qm.set_batch_threads(1))
```

```text
request accepted True
threads 2
(16, 4) (16, 5)
late change False
```

The first request took effect. The second came after the first batch, when the pool already existed. A loop that tries a different thread count on each pass in the same interpreter could end up measuring the first setting repeatedly. Run each setting in a fresh process and record the value returned by `pool_threads()` after the first batch.

The input has one column per check. The output has one column per data bit. Both have one row per shot. This decoder expects a C-contiguous array with unsigned eight-bit entries. If you have sliced a larger array, check its layout before passing the slice to the decoder.

## 2. Test the order and the answer separately

The first test calls the same decoder once per row and stacks the answers in input order. This catches a row permutation if the affected rows have different corrections. It cannot catch a mistake shared by the single and batch paths.

For a second test, use the code itself. A correction flips a check exactly when it touches one of the two bits that the check compares. XOR each column of the correction array with its neighbor to recover the syndrome that the correction explains.

```python
single = np.stack([decoder.decode(row) for row in rows])
reconstructed = batch[:, :-1] ^ batch[:, 1:]
print("same corrections", np.array_equal(single, batch))
print("same syndromes", np.array_equal(rows, reconstructed))
print(rows[6], batch[6])
```

```text
same corrections True
same syndromes True
[0 1 1 0] [0 0 1 0 0]
```

Row 6 proposes a flip on the middle bit. It touches the two middle checks, which are exactly the checks that fired. Flipping all four other bits would produce the same syndrome. The test establishes that the correction explains the checks. It cannot tell which physical error occurred. The [five-bit audit](/blog/25SyndromeAudit/) supplies the missing information by enumerating the physical errors too.

## 3. Find the first bad input

A single wrong byte can invalidate a whole call. Here we deliberately damage two different rows, changing the later row first. The assignment order disappears once the array has been built. What matters is where the bad entries sit in the finished array.

```python
bad = rows.copy()
bad[9, 1] = 2
bad[3, 0] = 2
try:
    decoder.batch_decode(bad)
except qm.NativeError as exc:
    print(type(exc).__name__, str(exc))
```

```text
ConfigError non-binary syndrome bit at index 12: got 2
```

The message gives a flat byte index here. Reading it as a row number would send you to the wrong experiment. The array has four columns, so each complete row accounts for four entries. Divide by the width to recover the row and use the remainder for the column. You can also locate every invalid entry directly.

```python
print(divmod(12, bad.shape[1]))
print(np.argwhere(bad > 1).tolist())
```

```text
(3, 0)
[[3, 0], [9, 1]]
```

The comparison with 1 works here because the array already contains unsigned integers. For incoming measurements, check membership in the set of allowed values before converting the data. A negative value or a fraction deserves investigation too.

The call raised an exception and supplied no partial result. Do not reuse an output variable left over from the preceding batch. Preserve the original shot identifiers if you split the batch to investigate. The [decoder error guide](/blog/30HandlingDecoderErrors/) shows how to keep a record of each attempt.

## 4. Count processes as well as threads

With several processes, each process can create its own pool. Four processes requesting four threads each can therefore request sixteen decoding threads. That arithmetic says nothing about how many CPU cores the operating system makes available, or how much work other libraries are doing.

The manual recommends setting `QECTOR_THREADS=1` before starting sinter when you want one decoding thread per worker process. For a single Python process, try one thread first, then repeat in fresh processes with larger pools. Keep the decoder, input order and batch size fixed. Check that the outputs agree before comparing throughput.

If you change batch size as well, record it separately. A larger batch can spread the cost of a Python call over more shots. It can also make the first shot wait longer while the remaining measurements arrive. An experiment with a feedback deadline needs that waiting time in its accounting.

## Limits

This example compares two call paths in one process with a two-thread pool. It does not measure scaling, test concurrent calls on the same decoder object or compare CPU and GPU results. The adjacent-column XOR check applies to this repetition code. A different check matrix needs its own syndrome calculation.

## References

- [QECTOR Mega 5.0.0 user manual](https://doi.org/10.5281/zenodo.25175013), pages 10–11 and 30–31.
- [Release test results](https://doi.org/10.5281/zenodo.25176184), CPU scaling measurements.
