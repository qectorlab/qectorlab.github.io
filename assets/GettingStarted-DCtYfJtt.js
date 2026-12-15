import{j as e}from"./vendor-react-BiHfrq0e.js";import{S as s,M as n,N as a,h as o,C as r,c as i,L as c}from"./index-C3AkQmw8.js";import"./vendor-ui-B2YpHxsR.js";const d=`import qector_mega as qm

print("qector_mega:", qm.__version__)
print("license_info:", qm.license_info())  # Community core (35 classes) works with no key
`,l=`import numpy as np
import qector_mega as qm

# Distance-5 repetition code: 5 data qubits, 4 parity checks.
checks, n_qubits = qm.py_generate_repetition_code_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

error = np.array([0, 0, 1, 0, 0], dtype=np.uint8)
syndrome = (H @ error) % 2  # uint8 numpy array required

for dec in (qm.UnionFindDecoder(checks, n_qubits), qm.SparseBlossomDecoder(checks, n_qubits)):
    corr = np.asarray(dec.decode(syndrome), dtype=np.uint8)
    assert np.array_equal((H @ corr) % 2, syndrome)  # type-enforced H·c = s (mod 2)
    print(type(dec).__name__, corr)
`,m=`import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(str(dem), method="sparse_blossom", enable_correlations=True)

shots = 2_000
dets, obs = circuit.compile_detector_sampler(seed=7).sample(shots, separate_observables=True)
preds = dec.decode_batch_to_observables(dets.astype(np.uint8))
fails = int(np.count_nonzero(preds[:, 0] != obs[:, 0].astype(np.uint8)))
print(f"logical errors (correlated SparseBlossom): {fails} / {shots}")
`,p=`import numpy as np
import qector_mega as qm

# Non-graphlike checks (weight > 2 per qubit) route to BPOSDDecoder or BpLsdDecoder.
# Core Community tier includes OSD/LSD orders 0..4 with overflow-free tabulated phi(x).
checks, n_qubits = qm.py_generate_triangular_color_code_4_8_8_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

decoder = qm.BPOSDDecoder(checks, n_qubits=n_qubits, error_rate=0.02, osd_order=4, osd_method="osd_cs")

rng = np.random.default_rng(1)
error = (rng.random(n_qubits) < 0.02).astype(np.uint8)
syndrome = (H @ error) % 2
correction = np.asarray(decoder.decode(syndrome), dtype=np.uint8)
assert np.array_equal((H @ correction) % 2, syndrome)
print(f"H shape={H.shape}, weight={int(correction.sum())}, syndrome faithful")
`,_=`import sinter
import stim
from qector_mega.sinter_plugin import qector_decoders


def main():
    tasks = [
        sinter.Task(
            circuit=stim.Circuit.generated(
                "surface_code:rotated_memory_z",
                distance=d,
                rounds=d,
                after_clifford_depolarization=p,
            ),
            json_metadata={"d": d, "p": p},
        )
        for d in (3, 5)
        for p in (0.002, 0.004)
    ]

    stats = sinter.collect(
        num_workers=2,
        tasks=tasks,
        decoders=["qector_sparse"],
        custom_decoders=qector_decoders(),
        max_shots=2_000,
        max_errors=50,
    )
    for s in sorted(stats, key=lambda s: (s.json_metadata["d"], s.json_metadata["p"])):
        print(s.json_metadata, s.errors, "/", s.shots)


if __name__ == "__main__":
    main()
`,u=[{n:"01",title:"Install & Check Offline Licence State",summary:"Install the prebuilt wheel and confirm the compiled Rust core loads cleanly. The 35-class core capability runs immediately with no licence key.",pre:`pip install ${o}`,code:d,filename:"step1_check.py"},{n:"02",title:"First Checked Decode (H·c = s mod 2)",summary:"Build a distance-5 repetition code, pass a uint8 NumPy syndrome array (Python lists raise TypeError), and verify that UnionFindDecoder and SparseBlossomDecoder both satisfy the residual faithfulness invariant.",code:l,filename:"step2_first_decode.py"},{n:"03",title:"Decode a Stim Surface-Code DEM (Correlated MWPM)",summary:"Feed a Stim Detector Error Model straight into DemDecoder.from_dem_str() with correlated matching enabled and score predicted logical observables directly in batch.",pre:"pip install stim",code:m,filename:"step3_stim_dem.py"},{n:"04",title:"Non-Graphlike Decoding with Overflow-Free BP-OSD",summary:"Any check matrix with qubit degree > 2 is a hypergraph. Use BPOSDDecoder or BpLsdDecoder (orders 0–4 included in Community core) with tabulated φ(x) = -ln tanh(x/2) that never overflows in binary64.",code:p,filename:"step4_bposd.py"},{n:"05",title:"Scale Sweeps with the Built-In Sinter Plugin",summary:"Pass custom_decoders=qector_decoders() from qector_mega.sinter_plugin into sinter.collect() to decode bit-packed shots natively across workers (8 registered decoders).",pre:"pip install sinter stim",code:_,filename:"step5_sinter.py"}];function x(){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:`Getting Started · QECTOR Mega v${n}`,description:"15-minute hands-on tutorial for QECTOR Mega v5.0.0: install qector-mega==5.0.0, checked decoding, Stim DemDecoder with correlations, overflow-free BP-OSD, and Sinter."}),e.jsx("section",{className:"pt-14 pb-12 md:py-20 section-padding",children:e.jsxs("div",{className:"max-w-4xl mx-auto",children:[e.jsxs("span",{className:"eyebrow-pill mb-5",children:["15-Minute Hands-On Guide · qector_mega v",n]}),e.jsx("h1",{className:"text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50",children:e.jsx(a,{text:"Getting Started",triggerOnView:!1})}),e.jsxs("p",{className:"text-lg text-slate-300 leading-relaxed",children:["Five runnable steps covering the Community ",e.jsx("code",{className:"font-mono text-cyan-200",children:"core"})," workflow in ",e.jsxs("code",{className:"font-mono text-cyan-200",children:["qector_mega ",n]}),"—no licence key required. Requires Python 3.9–3.13 and NumPy >= 1.24."]})]})}),e.jsx("section",{className:"section-padding pb-20",children:e.jsxs("div",{className:"max-w-4xl mx-auto space-y-8",children:[u.map(t=>e.jsxs("div",{className:"card-surface",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[e.jsxs("span",{className:"font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-300/15 text-cyan-200 border border-cyan-300/30",children:["Step ",t.n]}),e.jsx("h2",{className:"text-xl font-bold text-slate-100",children:t.title})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed mb-4",children:t.summary}),t.pre&&e.jsx(r,{code:t.pre,language:"bash"}),e.jsx(r,{code:t.code.trim(),language:"python",filename:t.filename})]},t.n)),e.jsxs("div",{className:"card-featured flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-slate-50 mb-1",children:"Next: Read the 52-Page User Manual"}),e.jsx("p",{className:"text-sm text-slate-300",children:"Dive into typed exceptions, SoftOutputDecoder complementary gaps, GPU f64 parity, and QM4 activation."})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 shrink-0",children:[e.jsx("a",{href:i[2].url,target:"_blank",rel:"noopener noreferrer",className:"btn-cyan text-sm",children:"User Manual PDF (DOI)"}),e.jsx(c,{to:"/technical-reference",className:"btn-outline text-sm",children:"API Index (159)"})]})]})]})})]})}export{x as default};
