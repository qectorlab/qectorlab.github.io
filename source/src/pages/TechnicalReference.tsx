import { useState } from 'react';
import sinterExample from '../content/tutorial/step5.py?raw';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import ApiIndex from '../components/ApiIndex';
import CodeBlock from '../components/CodeBlock';
import { MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

interface RefEntry {
  id: string;
  name: string;
  capability: string;
  signature: string;
  summary: string;
  example: string;
}

const FEATURED_API: RefEntry[] = [
  {
    id: 'sparse-blossom',
    name: 'SparseBlossomDecoder',
    capability: 'core (no key)',
    signature: '(check_to_qubits, n_qubits=None, edge_weights=None)',
    summary:
      'Exact graphlike MWPM via event-driven region growth. Matches PyMatching 2.4.0 on 98/98 circuit-noise points (d\u00a0=\u00a03–99) with 1.58× median latency speedup and type-enforced H·c = s (mod 2).',
    example: `import numpy as np, qector_mega as qm
dec = qm.SparseBlossomDecoder([[0, 1], [1, 2], [2, 3]], n_qubits=4)
corr = dec.decode(np.array([0, 1, 0], dtype=np.uint8))`,
  },
  {
    id: 'dem-decoder',
    name: 'DemDecoder',
    capability: 'core (no key)',
    signature: '.from_dem_str(text, method="sparse_blossom", enable_correlations=False, osd_order=None, osd_method=None)',
    summary:
      'Compiles a Stim Detector Error Model directly into a graphlike or hypergraph decoder, with optional correlated matching (5.2–15.4× lower LER at p=0.5%, d\u00a0=\u00a015–21) and bit-packed batch observable decoding.',
    example: `import stim, qector_mega as qm
dem = stim.Circuit.generated("surface_code:rotated_memory_z", distance=5, rounds=5, after_clifford_depolarization=0.005).detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(str(dem), method="sparse_blossom", enable_correlations=True)`,
  },
  {
    id: 'bposd',
    name: 'BPOSDDecoder & BpLsdDecoder',
    capability: 'core (orders 0–4) · qldpc_advanced (orders 5–8)',
    signature: '(check_to_qubits, n_qubits, error_rate, bp_method=None, osd_order=None, ms_scaling_factor=None, bp_schedule=None, osd_method=None)',
    summary:
      'General GF(2) hypergraph & qLDPC decoders using tabulated φ(x) = -ln tanh(x/2) to avoid binary64 tanh overflow (ldpc#126). Beats ldpc 2.4.1 in 12/12 paired [[144,12,12]] Gross-code comparisons.',
    example: `import numpy as np, qector_mega as qm
checks, n = qm.py_generate_triangular_color_code_4_8_8_checks(5)
dec = qm.BPOSDDecoder(checks, n_qubits=n, error_rate=0.02, osd_order=4, osd_method="osd_cs")`,
  },
  {
    id: 'soft-output',
    name: 'SoftOutputDecoder',
    capability: 'core (no key)',
    signature: '.from_dem_str(text)',
    summary:
      'Returns observable predictions alongside complementary-gap confidence scores in nats. Supports single-shot decode_with_gap() and bit-packed batch decode_batch_packed_with_gaps().',
    example: `import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z", distance=5, rounds=5,
    after_clifford_depolarization=0.003,
)
dem = circuit.detector_error_model(decompose_errors=True)
dets = circuit.compile_detector_sampler(seed=42).sample(1)
soft = qm.SoftOutputDecoder.from_dem_str(str(dem))
pred, gap = soft.decode_with_gap(dets[0].astype(np.uint8))`,
  },
  {
    id: 'cuda-bposd',
    name: 'CUDABpOsdDecoder & CUDABatchDecoder',
    capability: 'gpu (Linux full wheel)',
    signature: 'CUDABpOsdDecoder(check_to_qubits, error_rate, n_qubits=None)',
    summary:
      'Tesla T4 r6 f64 CUDA BP-OSD uses uploaded CPU φ tables and no FMA contraction for 0/3.4M discordant shots vs CPU f64. CUDABatchDecoder provides bit-identical CUDA Union-Find batch decoding.',
    example: `# Requires a Linux full wheel, GPU capability and CUDA hardware.
import numpy as np
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(5)
syndromes_u8_2d = np.array([[0, 1, 1, 0], [1, 0, 0, 0]], dtype=np.uint8)
gpu_dec = qm.CUDABpOsdDecoder(checks, error_rate=0.05, n_qubits=n)
corrs = gpu_dec.batch_decode(syndromes_u8_2d)`,
  },
  {
    id: 'sinter-qiskit',
    name: 'sinter_plugin & qiskit_adapter',
    capability: 'core (no key)',
    signature: 'qector_mega.sinter_plugin.qector_decoders() -> dict',
    summary:
      'Registers 8 Sinter decoders (qector_sparse, qector_uf, qector_bposd, qector-bposd-cs7, qector-bp-lsd, qector-relay-bp, etc.) decoding bit-packed shots directly, plus Qiskit BitArray syndrome decoding.',
    example: sinterExample,
  },
];

export default function TechnicalReference() {
  const [selectedId, setSelectedId] = useState(FEATURED_API[0].id);
  const selected = FEATURED_API.find((e) => e.id === selectedId) ?? FEATURED_API[0];

  return (
    <>
      <SEO
        title={`Technical Reference & API Index · QECTOR Mega v${MEGA_VERSION}`}
        description="Complete QECTOR Mega v5.0.0 technical reference and searchable 159-entry API index extracted directly from the shipped qector_mega 5.0.0 wheel stubs."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-6xl mx-auto">
          <span className="eyebrow-pill mb-5">qector_mega v{MEGA_VERSION} · Machine-Checked Type Stubs</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Technical Reference" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            Key entry points and the complete 159-symbol API index extracted directly from{' '}
            <code className="font-mono text-cyan-200">qector_mega.pyi</code>,{' '}
            <code className="font-mono text-cyan-200">sinter_plugin.py</code>, and{' '}
            <code className="font-mono text-cyan-200">qiskit_adapter.py</code>. Also see the{' '}
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="link-accent">
              52-page User Manual (DOI {MEGA_ZENODO_RECORDS[2].doi})
            </a>
            .
          </p>
        </div>
      </section>

      {/* Interactive Featured Inspector */}
      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-100 mb-5">Flagship Entry Points</h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-2" role="tablist" aria-label="Featured API entries">
              {FEATURED_API.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={entry.id === selected.id}
                  onClick={() => setSelectedId(entry.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    entry.id === selected.id
                      ? 'bg-cyan-300/15 border-cyan-300/45 text-cyan-100'
                      : 'bg-[#091126]/65 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-mono text-sm font-bold">{entry.name}</div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">{entry.capability}</div>
                </button>
              ))}
            </div>
            <div className="lg:col-span-8 card-surface space-y-4" role="tabpanel">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-cyan-200 font-mono">{selected.name}</h3>
                <span className="badge-v5">{selected.capability}</span>
              </div>
              <code className="block text-xs font-mono text-slate-300 bg-slate-950/80 border border-slate-800 rounded-xl p-3 break-all">
                {selected.signature.startsWith('(') || selected.signature.startsWith('.') ? selected.name.split(' & ')[0] : ''}
                {selected.signature}
              </code>
              <p className="text-sm text-slate-300 leading-relaxed">{selected.summary}</p>
              <CodeBlock code={selected.example} language="python" filename={`${selected.id}.py`} />
            </div>
          </div>
        </div>
      </section>

      {/* Full 159-entry searchable API index */}
      <ApiIndex />
    </>
  );
}
