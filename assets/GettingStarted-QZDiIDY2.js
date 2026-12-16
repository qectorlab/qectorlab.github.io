import{j as e}from"./vendor-react-BiHfrq0e.js";import{S as o,M as s,N as a,L as n,j as i,s as c,C as r,c as l}from"./index-DNRDqWYq.js";import{s as d}from"./step5-CSZpMbrq.js";import"./vendor-ui-CMf3U_f0.js";const m=`import qector_mega as qm

print("qector_mega:", qm.__version__)
# With no key, the Community core (35 classes) is active.
print("license_info:", qm.license_info())
`,p=`import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(
    str(dem), method="sparse_blossom", enable_correlations=True
)

shots = 2_000
sampler = circuit.compile_detector_sampler(seed=7)
dets, obs = sampler.sample(shots, separate_observables=True)
preds = dec.decode_batch_to_observables(dets.astype(np.uint8))
fails = int(np.count_nonzero(preds[:, 0] != obs[:, 0].astype(np.uint8)))
print(f"logical errors (correlated SparseBlossom): {fails} / {shots}")
`,u=`import numpy as np
import qector_mega as qm

# A qubit that sits in more than two checks makes the code non-graphlike:
# use BPOSDDecoder or BpLsdDecoder. Orders 0-4 are in the Community core.
checks, n_qubits = qm.py_generate_triangular_color_code_4_8_8_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

decoder = qm.BPOSDDecoder(
    checks,
    n_qubits=n_qubits,
    error_rate=0.02,
    osd_order=4,
    osd_method="osd_cs",
)

error = np.zeros(n_qubits, dtype=np.uint8)
error[[2, 9]] = 1  # two data-qubit flips
syndrome = (H @ error) % 2
correction = np.asarray(decoder.decode(syndrome), dtype=np.uint8)
assert np.array_equal((H @ correction) % 2, syndrome)
print(f"H shape={H.shape}, syndrome weight={int(syndrome.sum())}, "
      f"correction weight={int(correction.sum())}, syndrome faithful")
`,h=[{n:"01",title:"Install & Check Offline Licence State",summary:"Install the prebuilt wheel and confirm the compiled Rust core loads cleanly. The 35-class core capability runs immediately with no licence key.",pre:`pip install ${i}`,code:m,filename:"step1_check.py",output:`qector_mega: 5.0.0
license_info: {'valid': True, 'error': None, 'tier': 'community', 'features': ['core'], ...}`,outputNote:"The dictionary goes on with the licence fields (id, dates, seats), all empty without a key."},{n:"02",title:"First Checked Decode (H·c = s mod 2)",summary:"Build a distance-5 repetition code, pass a uint8 NumPy syndrome array (Python lists raise TypeError), and verify that UnionFindDecoder and SparseBlossomDecoder both satisfy the residual faithfulness invariant.",code:c,filename:"step2_first_decode.py",output:`UnionFindDecoder [0 0 1 0 0]
SparseBlossomDecoder [0 0 1 0 0]`},{n:"03",title:"Decode a Stim Surface-Code DEM (Correlated MWPM)",summary:"Feed a Stim Detector Error Model straight into DemDecoder.from_dem_str() with correlated matching enabled and score predicted logical observables directly in batch.",pre:"pip install stim",code:p,filename:"step3_stim_dem.py",output:"logical errors (correlated SparseBlossom): 6 / 2000",outputNote:"The sampler seed is fixed, so stim 1.16.0 reproduces this count."},{n:"04",title:"Non-Graphlike Decoding with Overflow-Free BP-OSD",summary:"Any check matrix with qubit degree > 2 is a hypergraph. Use BPOSDDecoder or BpLsdDecoder (orders 0–4 included in Community core) with tabulated φ(x) = -ln tanh(x/2) that never overflows in binary64.",code:u,filename:"step4_bposd.py",output:"H shape=(8, 17), syndrome weight=4, correction weight=2, syndrome faithful"},{n:"05",title:"Scale Sweeps with the Built-In Sinter Plugin",summary:"Pass custom_decoders=qector_decoders() from qector_mega.sinter_plugin into sinter.collect() to decode bit-packed shots natively across workers (8 registered decoders).",pre:"pip install sinter stim",code:d,filename:"step5_sinter.py",output:`{'d': 3, 'p': 0.002} 0 / 2000
{'d': 3, 'p': 0.004} 5 / 2000
{'d': 5, 'p': 0.002} 1 / 2000
{'d': 5, 'p': 0.004} 2 / 2000`,outputNote:"One example run. Sinter draws fresh samples, so the error counts change from run to run."}];function g(){return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:`Getting Started · QECTOR Mega v${s}`,description:"15-minute hands-on tutorial for QECTOR Mega v5.0.0: install qector-mega==5.0.0, checked decoding, Stim DemDecoder with correlations, overflow-free BP-OSD, and Sinter."}),e.jsx("section",{className:"pt-14 pb-12 md:py-20 section-padding",children:e.jsxs("div",{className:"max-w-4xl mx-auto",children:[e.jsxs("span",{className:"eyebrow-pill mb-5",children:["15-Minute Hands-On Guide · qector_mega v",s]}),e.jsx("h1",{className:"text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50",children:e.jsx(a,{text:"Getting Started",triggerOnView:!1})}),e.jsxs("p",{className:"text-lg text-slate-300 leading-relaxed",children:["Five runnable steps covering the Community ",e.jsx("code",{className:"font-mono text-cyan-200",children:"core"})," workflow in ",e.jsxs("code",{className:"font-mono text-cyan-200",children:["qector_mega ",s]}),", no licence key required. Requires Python 3.9–3.13 and NumPy ≥ 1.24. Every script below was run against the released wheel, and its output is shown under it."]}),e.jsxs("p",{className:"mt-4 text-sm text-slate-400",children:["If ",e.jsx("code",{className:"font-mono text-cyan-200",children:"pip"})," answers “No matching distribution found”, see"," ",e.jsx(n,{to:"/installer#troubleshooting",className:"link-accent",children:"installation troubleshooting"}),"."]})]})}),e.jsx("section",{className:"section-padding pb-20",children:e.jsxs("div",{className:"max-w-4xl mx-auto space-y-8",children:[h.map(t=>e.jsxs("div",{className:"card-surface",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2 mb-2",children:[e.jsxs("span",{className:"font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-300/15 text-cyan-200 border border-cyan-300/30 whitespace-nowrap",children:["Step ",t.n]}),e.jsx("h2",{className:"text-xl font-bold text-slate-100",children:t.title})]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed mb-4",children:t.summary}),t.pre&&e.jsx(r,{code:t.pre,language:"bash"}),e.jsx(r,{code:t.code.trim(),language:"python",filename:t.filename}),e.jsx(r,{code:t.output,language:"output",className:"!mb-0"}),t.outputNote&&e.jsx("p",{className:"mt-2.5 text-xs text-slate-400",children:t.outputNote})]},t.n)),e.jsxs("div",{className:"card-featured flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-slate-50 mb-1",children:"Next: Read the 52-Page User Manual"}),e.jsx("p",{className:"text-sm text-slate-300",children:"Dive into typed exceptions, SoftOutputDecoder complementary gaps, GPU f64 parity, and QM4 activation."})]}),e.jsxs("div",{className:"flex flex-wrap gap-3 shrink-0",children:[e.jsx("a",{href:l[2].url,target:"_blank",rel:"noopener noreferrer",className:"btn-cyan text-sm",children:"User Manual PDF (DOI)"}),e.jsx(n,{to:"/technical-reference",className:"btn-outline text-sm",children:"API Index (159)"})]})]})]})})]})}export{g as default};
