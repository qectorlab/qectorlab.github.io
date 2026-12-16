# Handling decoder errors without losing a shot

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

Suppose a detector reports a fault and your decoder cannot explain it. Returning a row of zeros would tell the next stage to do nothing. Dropping the row would leave you with one fewer prediction than measurement. If the next stage pairs rows by position, every prediction after the gap could be scored against the wrong experiment.

Give each shot an identifier before decoding. Keep that identifier through every attempt, including attempts that end in an exception. A small example shows why the exception type matters and which decisions belong to the caller.

## 1. Four calls to the same decoder

A five-bit repetition code compares each adjacent pair of bits. There are four comparisons, so one shot produces four binary readings, the *syndrome*. The decoder returns five bits indicating which positions to flip. The [syndrome audit](/blog/25SyndromeAudit/) works through all 32 possible input error patterns.

Run the blocks in order with NumPy and QECTOR Mega 5.0.0. They need no licence key. The first call supplies four binary readings. The second loses a reading. The third includes a value that a binary sensor cannot report. The fourth supplies the right numbers in a Python list.

```python
import numpy as np
import qector_mega as qm

checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
decoder = qm.SparseBlossomDecoder(checks, n_qubits=5)
shots = [
    (41, np.array([0, 1, 0, 0], dtype=np.uint8)),
    (42, np.array([0, 1, 0], dtype=np.uint8)),
    (43, np.array([0, 2, 0, 0], dtype=np.uint8)),
    (44, [0, 1, 0, 0]),
]

outcomes = {}
for shot_id, syndrome in shots:
    try:
        correction = decoder.decode(syndrome)
    except (qm.NativeError, TypeError) as exc:
        outcomes[shot_id] = (type(exc).__name__, None)
    else:
        outcomes[shot_id] = ("returned", correction)

for shot_id, (status, row) in outcomes.items():
    print(shot_id, status, row)
```

```text
41 returned [1 1 0 0 0]
42 LengthMismatchError None
43 ConfigError None
44 TypeError None
```

On shot 41 the proposed flips affect positions 0 and 1. The first comparison sees two flips and stays quiet. The second sees one and fires. Neither of the last two sees a flip. That reproduces the four readings. Whether these were the actual flips is a separate question.

For shot 42, padding with a zero would turn a missing measurement into an assertion that the last pair agreed. Recover the original reading or mark the input incomplete. For shot 43, find out what the producer meant by 2. A value used to mark a missing sensor needs a policy of its own. Taking the remainder modulo two would silently erase that distinction.

Shot 44 has a simpler repair. We know how the list was constructed, so we can verify its values and pass the array the binding expects.

```python
shot_id, values = shots[-1]
assert len(values) == len(checks)
assert all(bit in (0, 1) for bit in values)
retry = decoder.decode(np.array(values, dtype=np.uint8))
print("retry", shot_id, retry)
print("first attempt", shot_id, outcomes[shot_id][0])
```

```text
retry 44 [1 1 0 0 0]
first attempt 44 TypeError
```

Validate before converting. A conversion to an integer type can discard information, for example the fractional part of a floating-point reading. Here the assertions document the example. Use explicit validation in a pipeline where Python may run with assertions disabled.

## 2. Catch the specific error first

The Python binding can raise a built-in `TypeError` before the engine receives a syndrome. Keep the protected block small so a programming mistake elsewhere does not become a recorded decoder failure. During development, let unexpected types stop the run.

The engine groups its exceptions under `qm.NativeError`. Python checks exception handlers from top to bottom. Check the class hierarchy on the installed wheel to see which handler would intercept a more specific error.

```python
print(issubclass(qm.SearchExhaustedError, qm.DecodeError))
print(issubclass(qm.DecodeError, qm.NativeError))
print(issubclass(qm.NativeError, ValueError))
print(issubclass(TypeError, qm.NativeError))
print(qm.TimeoutError is TimeoutError)
```

```text
True
True
True
False
False
```

Place a handler for `qm.SearchExhaustedError` above one for `qm.DecodeError`. A broad `ValueError` handler would also catch errors such as a missing device. Use the qualified name `qm.TimeoutError` when handling a decoder deadline.

## 3. Decide what can change before retrying

The manual groups failures by what the caller can do next. The table uses names from the `qector_mega` module.

| Exception | What to check before another attempt |
|---|---|
| `LengthMismatchError` | Compare the input length with the number and order of checks. |
| `ConfigError` | Inspect the argument, binary values and required licence capabilities. |
| `TimeoutError` | Increase the time budget only if the experiment allows it. |
| `ResourceExhaustedError` | Identify the memory or work limit and decide whether it can be raised. |
| `SearchExhaustedError` | Allow a wider search or record a second attempt using a different decoder. |
| `UnreachableError` | Verify the check matrix and syndrome. If the syndrome is impossible for that matrix, more search cannot help. |
| `HardwareError` | Check backend availability, device libraries and licence on this host. |
| `CancelledError` | Check why the caller cancelled. Use a fresh token if work should resume. |
| `DecodeError` | Read the backend message and preserve the input for diagnosis. |
| `IonQError` | Inspect the IonQ interface message before deciding whether to repeat the request. |

A retry can change what you are measuring. Suppose a deadline is part of the experiment. A successful second attempt after the deadline can help diagnose the first failure, but the original deadline was still missed. Keep the two outcomes in separate records.

## 4. Check status even when the call returns

Three interfaces in the manual require an extra check. With `UltraBeamDecoder.decode`, unpack the correction and the `faithful` flag. A failed search can return zeros with a false flag. With `DenseCudaPredecoder`, inspect the `solved` mask for each row and pass deferred rows to the next stage with their identifiers. With `MultiBlockTick.tick`, check each block for `None` before using it.

The [release study](/blog/21QectorMegaV5Architecture/) recorded 37 typed refusals across 6.5 million shots. Its finding of zero unfaithful returned corrections concerns the answers that were returned. A fair [paired comparison](/blog/26PairedDecoderBenchmarks/) also needs the shots where one method produced no answer.

## Limits

The example exercises malformed inputs and a type conversion on one CPU decoder. It inspects the exception hierarchy without forcing a timeout, exhausting memory or testing hardware failures. It does not test the three status interfaces. The two deliberately invalid syndromes tell us nothing about the expected refusal rate on a valid workload.

## References

- [QECTOR Mega 5.0.0 user manual](https://doi.org/10.5281/zenodo.25175013), pages 17 and 19–20.
- [Release test results](https://doi.org/10.5281/zenodo.25176184), decoder matrix and refusal counts.
