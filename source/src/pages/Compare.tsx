import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { AlertTriangle, ExternalLink } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    feature: 'Exact Graphlike MWPM',
    qector: 'SparseBlossom & Blossom: 98/98 LER parity vs PyMatching 2.4.0 (d\u00a0=\u00a03–99); 1.58× median speedup (1.08–8.94×); 1/6–1/3 multithread PSS',
    pymatching: 'Fast C++ Sparse Blossom; faster DEM build (5.5–8.4× at d\u00a0≥\u00a059) and lower build peak RAM (4.1–4.4× at d\u00a0=\u00a021–51)',
    ldpc: 'Not an MWPM decoder',
    fusion: 'Fast Rust parallel MWPM (partitioned fusion)',
  },
  {
    feature: 'Correlated Matching',
    qector: 'DemDecoder(enable_correlations=True): 5.2–15.4× lower LER vs plain; tied with PyMatching-corr d\u00a0≥\u00a05, beats d=3; 1.38× median throughput',
    pymatching: 'Supported (PyMatching 2.4.0 correlated matching)',
    ldpc: 'N/A',
    fusion: 'Custom edge reweighting',
  },
  {
    feature: 'qLDPC / Hypergraphs (BP-OSD & BP-LSD)',
    qector: 'BPOSDDecoder & BpLsdDecoder: 12/12 paired wins vs ldpc 2.4.1 on [[144,12,12]] Gross code (reproduced 12/12); tabulated φ(x) avoids binary64 tanh overflow',
    pymatching: 'Requires graphlike decomposition (hyperedges split)',
    ldpc: 'Reference C++/Python BP-OSD & BP-LSD (binary64 tanh(x/2) overflow above x ≈ 38.12 filed as ldpc#126)',
    fusion: 'Graphlike matching only',
  },
  {
    feature: 'Residual Faithfulness Enforcement',
    qector: 'Type-enforced in Rust (UnverifiedCorrection → Correction): 0/6.5M unfaithful, 37 typed refusals',
    pymatching: 'Exact on graphlike graphs',
    ldpc: 'OSD guarantees residual solve unless NaN/overflow occurs',
    fusion: 'Exact on matching graphs',
  },
  {
    feature: 'GPU Acceleration',
    qector: 'CUDA f64 BP-OSD (0/3.4M discordant vs CPU on Tesla T4), bit-identical CUDA UF, OpenCL (Linux full wheel)',
    pymatching: 'CPU only',
    ldpc: 'CPU only',
    fusion: 'CPU / multi-threaded Rust',
  },
  {
    feature: 'Soft Output, Streaming, Servers & C ABI',
    qector: 'SoftOutputDecoder, Streaming/SlidingWindow/SpaceTime, 8 Sinter decoders, Qiskit, 13-tool MCP, gRPC, 32-symbol frozen C ABI',
    pymatching: 'Sinter integration, complementary gap',
    ldpc: 'Sinter via custom wrapper',
    fusion: 'Rust/Python bindings, web visualizer',
  },
  {
    feature: 'Licence & Distribution',
    qector: 'Proprietary closed-source wheels (LicenseRef-Qector-Proprietary); 35 core classes keyless; offline QM4 commercial tokens',
    pymatching: 'Apache-2.0 (open source)',
    ldpc: 'MIT (open source)',
    fusion: 'MIT (open source)',
  },
];

export default function Compare() {
  return (
    <>
      <SEO
        title={`Compare QECTOR Mega v${MEGA_VERSION} vs PyMatching, ldpc & fusion-blossom`}
        description="Honest feature and r6 measured comparison of QECTOR Mega v5.0.0 against PyMatching 2.4.0, ldpc 2.4.1, and fusion-blossom, including both verified speedups/accuracy wins and documented limitations."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-6xl mx-auto">
          <span className="eyebrow-pill mb-5">r6 Measured Comparison · Strengths &amp; Tradeoffs</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`How QECTOR Mega v${MEGA_VERSION} Compares`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            PyMatching, <code className="font-mono text-cyan-200">ldpc</code>, and{' '}
            <code className="font-mono text-cyan-200">fusion-blossom</code> are open-source decoders. The measurements below come from the{' '}
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
              78-page Release Test Results Report (DOI {MEGA_ZENODO_RECORDS[1].doi})
            </a>. Check both build time and decode time when choosing a library.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="card-surface overflow-x-auto" tabIndex={0} role="region" aria-label="Decoder comparison matrix">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 font-mono uppercase tracking-wider text-cyan-300">
                  <th className="py-3 pr-4">Dimension</th>
                  <th className="py-3 pr-4 text-cyan-200">QECTOR Mega v{MEGA_VERSION}</th>
                  <th className="py-3 pr-4">PyMatching 2.4.0</th>
                  <th className="py-3 pr-4">ldpc 2.4.1</th>
                  <th className="py-3">fusion-blossom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-3.5 pr-4 font-semibold text-slate-100">{row.feature}</td>
                    <td className="py-3.5 pr-4 text-slate-100 leading-relaxed">{row.qector}</td>
                    <td className="py-3.5 pr-4 leading-relaxed">{row.pymatching}</td>
                    <td className="py-3.5 pr-4 leading-relaxed">{row.ldpc}</td>
                    <td className="py-3.5 leading-relaxed">{row.fusion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card-surface border-gold-400/25 flex items-start gap-3 text-sm text-slate-300">
            <AlertTriangle size={18} className="text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <div className="font-bold text-slate-100">When to Choose an Open-Source Alternative</div>
              <p className="leading-relaxed">
                Choose <strong className="text-slate-100">PyMatching 2.4.0</strong> if you need Apache-2.0 source code,
                rapid repeated DEM construction at very large distances (<code className="text-cyan-200">d &gt;= 59</code>,
                where QECTOR Mega’s DEM build is 5.5–8.4× slower), or lowest build-time peak memory. Choose{' '}
                <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> when you want one verified Rust
                engine combining 1.58× median MWPM decode latency, 1/6–1/3 multithreaded RSS, overflow-free qLDPC
                BP-OSD/LSD, Tesla T4 f64 GPU parity, streaming, and commercial support/C ABI OEM licensing.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs">
                <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1">
                  Full r6 benchmark tables (DOI {MEGA_ZENODO_RECORDS[1].doi}) <ExternalLink size={12} aria-hidden="true" />
                </a>
                <Link to="/pricing" className="link-accent">
                  Request evaluation / commercial licensing →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
