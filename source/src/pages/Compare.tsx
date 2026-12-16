import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { CorrelatedMatchingChart, GrossCodeChart, GrossCodeTable, LatencyChart } from '../components/ResultCharts';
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

      <PageHero
        narrow
        eyebrow="Compare"
        title="How QECTOR Mega compares with open-source decoders."
        lead={
          <>
            PyMatching, <code className="font-mono text-cyan-200">ldpc</code> and{' '}
            <code className="font-mono text-cyan-200">fusion-blossom</code> are open-source decoders. The charts below
            pair QECTOR Mega v{MEGA_VERSION} with two of them on identical shots, and the table lists where each
            library is the better choice.
          </>
        }
        actions={
          <>
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              Test report, 78 pages
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/how-it-works#decoders" className="btn-outline text-sm">
              Choose a decoder
            </Link>
          </>
        }
        facts={[
          { label: 'Against PyMatching 2.4.0', value: 'Same failures at 98 of 98 points' },
          { label: 'Against ldpc 2.4.1', value: 'Fewer failures in 12 of 12 pairs' },
          { label: 'Where PyMatching leads', value: 'Building a decoder from a large model' },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="compare-pymatching">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-pymatching"
            index="01"
            eyebrow="Against PyMatching 2.4.0"
            heading="The same failures, decoded sooner."
            description="On circuit-level surface-code memory experiments from d = 3 to d = 99, SparseBlossomDecoder fails exactly the shots PyMatching fails at all 98 test points. The difference is in speed, in both directions."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <LatencyChart />
            <CorrelatedMatchingChart />
          </div>
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>PyMatching builds its decoder faster.</strong> Building a matching decoder in QECTOR Mega takes 5.5
              to 8.4 times PyMatching’s time at d ≥ 59 and holds 4.1 to 4.4 times its peak memory at d = 21 to 51. If
              you rebuild large decoders often, measure both steps.
            </p>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="compare-ldpc">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-ldpc"
            index="02"
            eyebrow="Against ldpc 2.4.1"
            heading="Fewer failures on the gross code."
            description="On the [[144, 12, 12]] gross code under code-capacity noise, with the same settings and the same 20,000 shots per noise level, QECTOR Mega fails fewer shots in all 12 pairs. Where messages stay small, as on surface codes, the two libraries agree."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <GrossCodeChart />
            <GrossCodeTable />
          </div>
        </div>
      </section>

      <section className="section-feature section-padding pb-20" aria-labelledby="compare-table">
        <div className="max-w-6xl mx-auto space-y-8">
          <SectionHeader
            id="compare-table"
            index="03"
            eyebrow="Feature by feature"
            heading="What each library covers."
            description="A summary across four libraries. The open-source columns describe each project as its own documentation does."
          />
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
