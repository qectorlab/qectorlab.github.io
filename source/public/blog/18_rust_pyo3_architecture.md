# What crosses the Python and Rust boundary during a decode

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013)

A five-bit decoder takes a four-element array and gives you five elements back. It is tempting to think of that call as a small piece of Python arithmetic. In QECTOR Mega the array also crosses a language boundary. Python supplies the object and the compiled Rust engine works on the decoding problem.

That boundary is a useful place to start debugging. If the caller handed over a list, a column in the wrong order or a byte outside the allowed range, tuning the decoding algorithm will do little good. We can distinguish several of these cases with a program small enough to inspect by hand.

## What is installed

The distribution name used by the package installer is `qector-mega`. The Python import name is `qector_mega`. The release ships compiled wheels containing a native extension and type stubs. PyO3 connects the Python interface to Rust. NumPy supplies an array representation with an explicit element type, dimensions and memory layout.

A type stub helps an editor show which methods are available. It cannot tell whether the third entry of your syndrome belongs to the intended check. That information comes from the ordered collection of checks you passed to the constructor.

For the example, label the bits zero through four and let each check compare one adjacent pair. The decoder object keeps the problem definition across calls. One syndrome contains four binary readings. One correction has a position for each of the five data bits.

## Inspect the input before calling

Use NumPy and QECTOR Mega 5.0.0 in a fresh interpreter. The Union-Find class here needs no key. Run the blocks in order.

```python
import numpy as np
import qector_mega as qm

checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
dec = qm.UnionFindDecoder(checks, n_qubits=5)
s = np.array([0, 1, 1, 0], dtype=np.uint8)
print(s.shape, s.dtype, s.flags.c_contiguous)
c = dec.decode(s)
print(c, c.shape)
print("reconstructed", c[:-1] ^ c[1:])
```

```text
(4,) uint8 True
[0 0 1 0 0] (5,)
reconstructed [0 1 1 0]
```

The unsigned eight-bit type can represent values from zero through 255. Only two values are meaningful here. A correctly typed array can therefore contain invalid data. A correctly shaped array can also use an incompatible order. Preserve the ordered checks with any serialized batch and test a few known input patterns when changing the code that builds those arrays.

The two middle checks both touch the central bit. Flipping that bit changes exactly those two comparisons. The last line reconstructs the readings outside the engine, using an independent expression for this particular matrix.

## Reuse storage without losing an answer

Some methods take an output array supplied by the caller. For a loop over many inputs, this lets the caller choose when to create that array. There is also a subtle ownership question. What happens to a previous result when the next call fills the same storage?

```python
buffer = np.zeros(5, dtype=np.uint8)
dec.decode_into(s, buffer)
reference = buffer
snapshot = buffer.copy()
dec.decode_into(np.zeros_like(s), buffer)
print("saved copy", snapshot)
print("saved reference", reference)
print("same object", reference is buffer)
```

```text
saved copy [0 0 1 0 0]
saved reference [0 0 0 0 0]
same object True
```

Appending the buffer itself to a Python list would keep another reference to that object. A list of these references could end up displaying the final correction over and over. If the consumer needs all rows, copy each answer before reusing the buffer or allocate a batch output. If it only needs a count, update the count before issuing the next call.

This experiment shows the effect on the visible array. It says nothing about temporary storage inside the extension. The white paper separately describes a C entry point for fast Union-Find using caller-owned scratch storage. A claim about that entry point does not automatically transfer to a Python method with a similar name.

## Tell a binding failure from an engine refusal

Here are three malformed inputs. They differ in representation, length and content. Print the exception type and whether it belongs to the engine's error hierarchy.

```python
cases = [[0, 1, 1, 0], s[:3], np.array([0, 2, 1, 0], dtype=np.uint8)]
for value in cases:
    try:
        dec.decode(value)
    except (TypeError, qm.NativeError) as exc:
        print(type(exc).__name__, isinstance(exc, qm.NativeError))
```

```text
TypeError False
LengthMismatchError True
ConfigError True
```

A Python list can fail argument conversion before the decoder examines any parity equation. The other inputs already have the expected array type. A short row cannot supply all the checks and a two is an invalid reading. These cases require different corrections at the producer. See the [error handling guide](/blog/30HandlingDecoderErrors/) for retry decisions.

Once an algorithm proposes an answer, the engine has another responsibility. The [residual gate](/blog/21QectorMegaV5Architecture/) checks that the proposed correction explains the syndrome. The white paper describes separate Rust types before and after the check. This separation helps keep a candidate from being returned as a verified result in the ordinary correction path.

## Choose the interface that matches the workload

A single call is convenient for inspecting errors. A [batch call](/blog/34BatchThreads/) moves many rows through the same interface and uses a shared worker pool. For a Stim workflow the packed observable methods can keep detector bits packed on the Python side. Check the output's meaning before comparing these routes. Predicting an observable and returning a correction on data qubits have different shapes and purposes.

The manual documents a C application binary interface of 32 exported symbols for the 5.x line. An application using that interface has its own responsibilities for handles, lengths and error codes. The Python example relies on Python objects for lifetime management and Python exceptions for failures.

One practical way to test a wrapper is to pass a different synthetic syndrome on each call and keep both the original arrays and their copies. Check that the first saved answer remains intact after the second call. A test that always submits an all-zero row could pass even if every output shared a single buffer. Distinct inputs expose a storage mistake that is otherwise easy to attribute to the decoding algorithm. This matters particularly when a consumer reads the answer later on a queue.

## Limits

The example checks values and object identity for one class. It makes no claim about the Python interpreter lock, sharing an instance between threads, internal allocations or speed across languages. It does not exercise the C interface or prove that another method accepts the same array layouts.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
