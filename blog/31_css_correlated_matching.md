# How one Y error links the two halves of a CSS decoder

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

At one physical position, a Y error has both an X component and a Z component. A decoder that looks at the two components separately can see two plausible stories about two different positions. A decoder that knows about their common cause can use one story to revise the other.

The challenge in testing that idea is keeping four arrays straight. There are two sets of measurements and two proposed corrections. The X checks tell us about Z errors and the Z checks tell us about X errors. We will build an example where mixing up the two would still give arrays of the expected shape.

## What the check labels mean

A CSS code has separate checks built from X operators and from Z operators. Its name comes from Calderbank, Shor and Steane. A check changes sign when the physical error anticommutes with it. On one qubit X anticommutes with Z. On several qubits each such overlap contributes a minus sign, so only the parity of the overlaps matters.

Write H_X for the binary matrix of X checks and H_Z for the Z checks. Ignoring an overall phase, write an error as two binary vectors x and z. An X has components (1,0), a Z has (0,1), and a Y has (1,1). The syndrome of the X checks is H_X times z modulo two. The syndrome of the Z checks is H_Z times x modulo two.

This crossed relationship also holds when checking the decoder's answer. The first returned correction acts in the X direction. Validate it with the Z checks. Validate the second with the X checks.

## Draw one physical error per site

For independent depolarizing noise of total probability p, each of X, Y and Z has probability p divided by three. The chance of an X component is two thirds of p. The same holds for a Z component. Their joint probability is p divided by three because only Y contributes both.

Drawing two independent binary arrays with those same marginal probabilities would give a joint probability of four ninths of p squared. At small p that is much smaller. Such a generator would remove the very correlation that we want to test.

Use NumPy and QECTOR Mega 5.0.0, no key. The integers zero through three below mean identity, X, Y and Z in that order. Run the blocks together.

```python
import numpy as np
import qector_mega as qm

code = qm.LogicalCode.rotated_surface(5)
n = code.n_qubits
def matrix(checks):
    H = np.zeros((len(checks), n), dtype=np.uint8)
    for j, row in enumerate(checks):
        H[j, row] = 1
    return H

hx, hz = matrix(code.hx_checks), matrix(code.hz_checks)
assert not np.any(hx @ hz.T % 2)
p = 0.09
pauli = np.random.default_rng(7).choice(
    4, size=(2000, n), p=[1-p, p/3, p/3, p/3])
x = ((pauli == 1) | (pauli == 2)).astype(np.uint8)
z = ((pauli == 2) | (pauli == 3)).astype(np.uint8)
sx, sz = z @ hx.T % 2, x @ hz.T % 2
print("shapes", sx.shape, sz.shape)
print("shared positions", int((x & z).sum()))
```

```text
shapes (2000, 12) (2000, 12)
shared positions 1534
```

The two sets of checks have the same number of rows here. An accidental swap can therefore pass a shape assertion. The first assertion in the script instead checks that every X check overlaps every Z check an even number of times, a requirement for the checks to commute.

## Decode twice and keep both logical components

The release describes correlated matching as a two-pass procedure. Evidence from a first matching changes the weights used in a later matching for the same shot. A weight is the cost assigned to an explanation. A component supported by a likely shared cause can become cheaper.

Run the same arrays in both modes. The logical Z operator detects a residual X action. The logical X operator detects a residual Z action. A shot with both kinds of logical flip counts once under the rule used here.

```python
fail = {}
for mode in (False, True):
    dec = qm.CssMatchingDecoder(code.hx_checks, code.hz_checks, n, p,
                                enable_correlations=mode)
    cx, cz = dec.batch_decode(sx, sz)
    assert np.array_equal(cx @ hz.T % 2, sz)
    assert np.array_equal(cz @ hx.T % 2, sx)
    lx = (x ^ cx)[:, code.logical_z].sum(axis=1) % 2
    lz = (z ^ cz)[:, code.logical_x].sum(axis=1) % 2
    fail[mode] = (lx | lz).astype(bool)
    print("correlations", mode, "failed", int(fail[mode].sum()))
print("rescued", np.count_nonzero(fail[False] & ~fail[True]))
print("lost", np.count_nonzero(~fail[False] & fail[True]))
```

```text
correlations False failed 150
correlations True failed 146
rescued 18
lost 14
```

The difference between rescued and lost shots should equal the difference between the two failure totals. This accounting is worth checking before drawing conclusions from [paired measurements](/blog/26PairedDecoderBenchmarks/). A second pass can change a previously correct decision in the wrong direction.

## Choose the right representation

This experiment starts from check supports and a data error probability. It assumes perfect measurement. A noisy circuit supplies detectors across time and can include several fault mechanisms with the same detector effects. For that input use the [detector model pipeline](/blog/13DemPipeline/). Its correlations can arise from gate faults as well as single-site Y errors.

The [distance-three layout](/blog/12RotatedSurfaceD3/) is a convenient place to debug a larger implementation. Force a single X, a single Z and then a Y at one site. Before decoding, verify that the Y experiment produces the X-check readings from the Z experiment and the Z-check readings from the X experiment.

## Read the disagreements

The totals differ by four shots in this run. The two methods actually disagree on 32 outcomes. Of these, 18 favor the second pass and 14 favor the first. Under a simple null hypothesis that each direction is equally likely, the expected split is 16 and 16. A difference of two from that expectation in either cell is modest. This batch gives little evidence for a preferred method.

You can inspect the composition of the disagreements without rerunning the sampler. Count the rows with a shared X and Z position in each group. Keep in mind that a shot can contain several faults. Finding a Y somewhere on a failed shot does not establish that the Y caused the failure.

```python
has_y = (x & z).any(axis=1)
for label, mask in [("rescued", fail[False] & ~fail[True]),
                    ("lost", fail[True] & ~fail[False])]:
    print(label, "with Y", np.count_nonzero(has_y & mask),
          "without Y", np.count_nonzero(~has_y & mask))
```

```text
rescued with Y 18 without Y 0
lost with Y 11 without Y 3
```

A follow-up experiment could vary the joint probability while holding the marginal rates fixed. Specify that change before generating the next sample and keep paired rows within each setting.

## Limits

These 2,000 shots come from a single simulated distance and probability. There are no measurement faults, erasures or correlations between different sites. The two-pass rule uses information about related errors but does not sum the probability of every logical class. This example establishes neither a threshold nor a general advantage for one mode.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
