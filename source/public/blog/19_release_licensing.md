# What a wheel installs and what a licence key enables

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [Wheel archive](https://doi.org/10.5281/zenodo.25227313) · [Linux wheel provenance](https://doi.org/10.5281/zenodo.25180612)

A package installation can succeed, the import can work and a decoder constructor can still refuse the request. These events answer three different questions. Can the Python environment load the wheel? Does the build include the requested backend? Is the requested capability available to this process?

You can check the first and third questions without printing a key or sharing a machine identifier. We will use a small core decoder and a streaming constructor as contrasting examples, then look at what to keep in an installation record.

## Select the artifact first

A wheel is a built Python distribution. Its filename carries tags identifying the interpreter, binary interface and platform it targets. QECTOR Mega 5.0.0 ships seven wheels. Five target CPython 3.9 through 3.13 on Linux x86-64 with the manylinux 2.35 tag. The other two target 64-bit Windows on x86 and macOS 11 or later on Apple silicon through the stable Python binary interface.

The Linux wheels contain the GPU classes with their device paths. The Windows and macOS releases provide CPU decoding. A key cannot add a missing native implementation to a wheel. Conversely, having a class name available for import gives no assurance that the machine has its runtime libraries or a usable device.

The [installer page](/installer/) lists the release files. Record the actual filename you selected and its published digest. A version string alone cannot distinguish the seven builds. When working in a notebook, make sure the installer and the notebook kernel refer to the same environment.

## Inspect a process with no key

Run the examples in a fresh environment where no key is configured. They use NumPy and QECTOR Mega 5.0.0. A process with additional capabilities will naturally report a different feature list and can take a different branch in the last example.

The first check compares the distribution metadata with the version exported by the imported module. It prints only the version and feature names. There is no need to dump a complete licence record in a support ticket.

```python
from importlib.metadata import version
import numpy as np
import qector_mega as qm

print("distribution", version("qector-mega"))
print("module", qm.__version__)
print("features", qm.license_info()["features"])
```

```text
distribution 5.0.0
module 5.0.0
features ['core']
```

The distribution name contains a hyphen. The import uses an underscore. If the versions differ, investigate which environment supplied the module before looking at a capability. Restart a long-lived interpreter after changing its installed extension.

## Check an actual decode

A small known input tests more of the installation than importing a name. Here the two middle sensors report a discrepancy and flipping the middle bit accounts for both. The last line also checks that the answer reproduces the input.

```python
checks = [[j, j + 1] for j in range(4)]
row = np.array([0, 1, 1, 0], dtype=np.uint8)
core = qm.SparseBlossomDecoder(checks, n_qubits=5)
c = core.decode(row)
print("answer", c)
print("explains input", np.array_equal(c[:-1] ^ c[1:], row))
```

```text
answer [0 0 1 0 0]
explains input True
```

The core group contains 35 classes available with no key in this release. It includes matching and Union-Find, as well as BP-OSD at orders zero through four. Higher BP-OSD orders five through eight require `qldpc_advanced`. An argument change can therefore introduce a new capability requirement even when the class name stays the same.

## Check the boundary at construction

A streaming decoder keeps state between measurement rounds. It belongs to the `streaming_realtime` group. Continue with the same checks and capture the exception type. In a real program, preserve the diagnostic locally because a configuration error can also indicate an invalid argument.

```python
try:
    stream = qm.StreamingDecoder(checks, n_qubits=5, window=3)
except qm.ConfigError as exc:
    print(type(exc).__name__)
    print("mentions capability", "streaming_realtime" in str(exc))
else:
    print("stream constructed")
```

```text
ConfigError
mentions capability True
```

The preceding core test and the capability name together narrow the diagnosis. Reinstalling an identical wheel will leave an absent capability absent. If the application must process successive rounds, check the [windowed decoding example](/blog/32StreamingWindows/) for the data format and lifecycle as well.

## Where the key comes from

The manual lists four sources in priority order. An explicit activation inside the process comes first, followed by `QECTOR_LICENSE_KEY`, then the file named by `QECTOR_LICENSE_FILE`, then the default file at `.config/qector/license.key` under the user’s home directory. A stale setting earlier in the list can explain why changing a later file appears to have no effect.

For a reproducible diagnostic, start a fresh process with the intended source configured. Record the source category and required feature name. Keep the token out of notebook cells, terminal transcripts, screenshots, bug reports and version control. Check the environment seen by the actual worker if a job starts multiple processes.

The manual describes local signature verification. It also distinguishes runtime capabilities from the terms covering use and distribution. The compiled wheels are proprietary. A successful call establishes which functionality ran. Consult the [licence page](/license/) and the applicable agreement for the scope of permitted use.

## What to send when asking for help

A useful report includes the exact wheel name, Python and NumPy versions, operating system, class and constructor arguments, exception type and a minimal synthetic input. Include whether the small core example worked. Remove identifiers and secrets from any message before sharing it. The [typed error guide](/blog/30HandlingDecoderErrors/) separates invalid inputs from resource and backend problems.

For a batch job, save this small diagnostic at startup with the run configuration. If one worker fails while the others succeed, compare the module version, available feature names and environment configuration on the affected process. A test from a different interactive session cannot establish what that worker loaded. Rerun the minimal example under the same interpreter and account as the job. This also keeps private experiment data out of the initial investigation.

## Limits

This walkthrough covers a no-key process and one core correction. It does not test activation, renewal, device availability or every platform wheel. The release inventory refers to version 5.0.0. Other versions can have different tags and capability assignments. The examples cannot determine the rights granted by an individual agreement.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Wheel archive](https://doi.org/10.5281/zenodo.25227313)
- [Linux wheel provenance](https://doi.org/10.5281/zenodo.25180612)
