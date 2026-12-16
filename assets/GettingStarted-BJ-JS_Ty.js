import{j as e}from"./vendor-react-BiHfrq0e.js";import{S as o,M as a,L as s,e as i,s as c,C as n,d}from"./index-Bpvgtj-w.js";import l from"./RelatedArticles-COX_9BHQ.js";import{P as m}from"./PageHero-Cev8t73B.js";import{s as p}from"./step5-CSZpMbrq.js";import{p as h,E as u}from"./vendor-ui-5CBlfWMA.js";import"./PostCard-CigWckxN.js";import"./blogData-KkLhJwY6.js";const _=`import qector_mega as qm

print("qector_mega:", qm.__version__)
# With no key, the Community core (35 classes) is active.
print("license_info:", qm.license_info())
`,x=`import numpy as np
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
`,y=`import numpy as np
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
`,r=[{n:"01",title:"Install, and read the licence state",summary:"Install the wheel and check that the compiled extension loads. With no key the tier is “community”, and the 35 core classes are ready to use.",pre:`pip install ${i}`,code:_,filename:"step1_check.py",output:`qector_mega: 5.0.0
license_info: {'valid': True, 'error': None, 'tier': 'community', 'features': ['core'], ...}`,outputNote:"The dictionary goes on with the licence fields (id, dates, seats), all empty without a key."},{n:"02",title:"Decode one syndrome, and check the answer",summary:"Build a distance-5 repetition code and pass its syndrome as a NumPy uint8 array (a Python list raises TypeError). Two decoders return a correction, and each one reproduces the syndrome.",code:c,filename:"step2_first_decode.py",output:`UnionFindDecoder [0 0 1 0 0]
SparseBlossomDecoder [0 0 1 0 0]`},{n:"03",title:"Decode a surface code from Stim",summary:"Give DemDecoder the detector error model that Stim prints, switch correlated matching on, and count how many of 2,000 shots end in a logical error.",pre:"pip install stim",code:x,filename:"step3_stim_dem.py",output:"logical errors (correlated SparseBlossom): 6 / 2000",outputNote:"The sampler seed is fixed, so stim 1.16.0 reproduces this count."},{n:"04",title:"Decode a code that matching cannot handle",summary:"When a qubit sits in more than two checks, matching no longer applies. BPOSDDecoder runs belief propagation, then OSD, and always returns a correction when one exists. Orders 0 to 4 need no key.",code:y,filename:"step4_bposd.py",output:"H shape=(8, 17), syndrome weight=4, correction weight=2, syndrome faithful"},{n:"05",title:"Run a sweep with sinter",summary:"Pass custom_decoders=qector_decoders() to sinter.collect and name a decoder such as qector_sparse. sinter then samples, decodes and counts errors across worker processes.",pre:"pip install sinter stim",code:p,filename:"step5_sinter.py",output:`{'d': 3, 'p': 0.002} 0 / 2000
{'d': 3, 'p': 0.004} 5 / 2000
{'d': 5, 'p': 0.002} 1 / 2000
{'d': 5, 'p': 0.004} 2 / 2000`,outputNote:"One example run. Sinter draws fresh samples, so the error counts change from run to run."}];function D(){return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:`Getting started · QECTOR Mega v${a}`,description:"A 15-minute tutorial for QECTOR Mega v5.0.0 in five runnable scripts, each shown with the output it printed. No licence key is needed."}),e.jsx(m,{narrow:!0,eyebrow:"Tutorial",title:"Five scripts, fifteen minutes, no licence key.",lead:e.jsxs(e.Fragment,{children:["Each step is a complete script with the output it printed against the released wheel. You need CPython 3.9 to 3.13 and NumPy 1.24 or later. If ",e.jsx("code",{className:"font-mono text-cyan-200",children:"pip"})," answers “No matching distribution found”, see"," ",e.jsx(s,{to:"/installer#troubleshooting",className:"link-accent",children:"installation troubleshooting"}),"."]}),actions:e.jsxs(e.Fragment,{children:[e.jsxs("a",{href:"#step-01",className:"btn-cyan text-sm",children:["Start with step 1",e.jsx(h,{size:15,"aria-hidden":"true"})]}),e.jsx(s,{to:"/how-it-works",className:"btn-outline text-sm",children:"How it works first"})]}),facts:[{label:"Steps",value:"5, each runnable alone"},{label:"Licence key",value:"Not needed"},{label:"Also installs",value:"stim and sinter, from step 3"},{label:"Outputs",value:"Printed by the 5.0.0 wheel"}]}),e.jsx("section",{className:"section-padding pb-8","aria-label":"Steps of the tutorial",children:e.jsx("div",{className:"max-w-6xl mx-auto",children:e.jsx("ol",{className:"jump",children:r.map(t=>e.jsx("li",{children:e.jsxs("a",{href:`#step-${t.n}`,children:[t.n," · ",t.title]})},t.n))})})}),e.jsx("section",{className:"section-padding pb-16",children:e.jsx("div",{className:"max-w-6xl mx-auto",children:e.jsx("ol",{className:"tutorial",children:r.map(t=>e.jsxs("li",{id:`step-${t.n}`,className:"scroll-mt-28",children:[e.jsxs("div",{className:"tutorial__intro",children:[e.jsx("span",{className:"tutorial__n",children:t.n}),e.jsx("h2",{children:t.title}),e.jsx("p",{children:t.summary}),t.outputNote&&e.jsx("p",{className:"tutorial__note",children:t.outputNote})]}),e.jsxs("div",{className:"tutorial__code",children:[t.pre&&e.jsx(n,{code:t.pre,language:"bash"}),e.jsx(n,{code:t.code.trim(),language:"python",filename:t.filename}),e.jsx(n,{code:t.output,language:"output",className:"!mb-0"})]})]},t.n))})})}),e.jsx("section",{className:"section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70","aria-labelledby":"tutorial-next",children:e.jsxs("div",{className:"max-w-6xl mx-auto",children:[e.jsx("h2",{id:"tutorial-next",className:"sub-head",children:"Where to go next"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[e.jsxs(s,{to:"/manual",className:"concept concept--link",children:[e.jsx("span",{className:"concept__name",children:"Manual"}),e.jsx("h3",{children:"Data types, errors and batches"}),e.jsx("p",{children:"What to pass in, what comes back, and the symptoms people meet first."})]}),e.jsxs(s,{to:"/how-it-works#decoders",className:"concept concept--link",children:[e.jsx("span",{className:"concept__name",children:"Decoders"}),e.jsx("h3",{children:"Choose a decoder for your code"}),e.jsx("p",{children:"Fifteen decoder families, with what is proved about each and the capability it needs."})]}),e.jsxs("a",{href:d[2].url,target:"_blank",rel:"noopener noreferrer",className:"concept concept--link",children:[e.jsxs("span",{className:"concept__name",children:["PDF ",e.jsx(u,{size:12,className:"inline","aria-hidden":"true"})]}),e.jsx("h3",{children:"The 52-page user manual"}),e.jsx("p",{children:"Sixteen executed examples, the full API index and the benchmarking method."})]})]})]})}),e.jsx(l,{ids:["01QecFoundations","13DemPipeline","30HandlingDecoderErrors","25SyndromeAudit","21QectorMegaV5Architecture","26PairedDecoderBenchmarks"]})]})}export{D as default};
