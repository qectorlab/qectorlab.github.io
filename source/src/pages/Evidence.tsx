import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { CorrelatedMatchingChart, GrossCodeChart, GrossCodeTable, LatencyChart, ThreadScalingChart } from '../components/ResultCharts';
import CodeBlock from '../components/CodeBlock';
import MetricsBand from '../components/MetricsBand';
import {
  LEGACY_V3_ZENODO_RECORDS,
  MEGA_EVIDENCE_METRICS,
  MEGA_LINKS,
  MEGA_RELEASE_DATE,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { AlertTriangle, CheckCircle2, ExternalLink, FileText, ShieldCheck } from 'lucide-react';

const VERIFICATION_TABLE = [
  {
    suite: 'Residual Faithfulness Contract',
    hardware: 'Intel Xeon 2.00 GHz (8 vCPU / 4 cores) + Tesla T4 (r6 e409dda)',
    result: '0 unfaithful corrections in 6,500,000 decoded shots across 658 decoder-matrix rows (37 typed refusals counted as failures)',
    scope: 'Type-enforced in Rust; 3 flag-reporting exceptions documented (UltraBeamDecoder, DenseCudaPredecoder, MultiBlockTick)',
  },
  {
    suite: 'Exact Matching vs PyMatching 2.4.0',
    hardware: 'Intel Xeon 2.00 GHz, Stim/sinter 1.16.0',
    result: '98/98 circuit-noise points (d\u00a0=\u00a03–99, up to 970,200 detectors) shot-for-shot LER parity; 1.58× median single-shot latency speedup (1.08–8.94×); p99.9 1.15–2.43× faster; 8 threads 3.4–4.6× with 1/6–1/3 PSS memory',
    scope: '11 follow-up discordant shots all verified complementary-gap 0 equal-weight ties; DEM build 5.5–8.4× slower at d\u00a0≥\u00a059',
  },
  {
    suite: 'Correlated Matching',
    hardware: 'Intel Xeon 2.00 GHz, circuit noise p=0.5%',
    result: '5.2×–15.4× fewer logical failures than plain matching at d\u00a0=\u00a015–21; tied with PyMatching-correlated for d\u00a0≥\u00a05 (|z|\u00a0≤\u00a01.41), beats it at d\u00a0=\u00a03; 1.38× median throughput (0.75–1.90×)',
    scope: 'Paired identical-shot Stim circuits',
  },
  {
    suite: 'qLDPC Gross Code [[144,12,12]] vs ldpc 2.4.1',
    hardware: 'Intel Xeon 2.00 GHz, 20,000 paired shots per point (p=5,6,7%)',
    result: '12/12 paired wins (McNemar z\u00a0=\u00a0-3.30 to -8.00, p\u00a0≤\u00a00.0013), repeated in a second run 12/12 (z\u00a0=\u00a0-4.13 to -8.43); 2.0–2.5× faster OSD-0 & 2.5–5.3× faster OSD-CS4 on d\u00a0≤\u00a09',
    scope: 'Root cause proved: ldpc tanh(x/2) rounds to 1.0 in binary64 for x\u00a0>\u00a038.12 → +inf/NaN (filed upstream as quantumgizmos/ldpc#126)',
  },
  {
    suite: 'GPU Parity & Smoke Suite (r6)',
    hardware: 'NVIDIA Tesla T4',
    result: '14/14 GPU checks PASS; 110/110 licensed smoke tests; 263×2 Rust GPU unit tests; CUDABpOsdDecoder f64 achieves 0/3.4M discordant shots vs CPU f64 (1.9–7.8× 1 CPU thread, PCIe included)',
    scope: 'CUDABatchDecoder (UF) bit-identical to CPU; r6 f64 rewrite takes 2.4–4.3× r5 f32 time to eliminate 4,743 f32 discordances',
  },
  {
    suite: 'Small-Code MLD, Soft Output & Streaming',
    hardware: 'Intel Xeon 2.00 GHz',
    result: 'TensorNetworkDecoder matches exact 2^18 MLD oracle on L=3 toric code outside ties; SoftOutputDecoder drops d=11 p=0.3% LER from 2.5e-4 to 5e-6 at 1% discard; StreamingDecoder within -6..+13/10,000 of full 3D PyMatching',
    scope: 'SoftOutputDecoder overstates probability above ~3 nats (1.4–7.6× observed vs predicted at 4–14 nats)',
  },
  {
    suite: 'Release Gates (r6 e409dda)',
    hardware: 'CI + Linux/macOS/Windows release builders',
    result: '3,027 full+proptest Rust lib tests (2,601 default), 25/24 doc-tests, 101/82 integration tests (14 binaries), 1,980 manifest SHA-256 entries, 7/7 SHA256SUMS wheels',
    scope: 'Single CPU/GPU test hardware models; no independent third-party reproduction yet',
  },
];

const BIBTEX_V5 = `@software{lessard2026qectormega,
  author       = {Guillaume Lessard},
  title        = {{QECTOR Mega v5.0.0: Verified Quantum Error Correction Decoding Engine for Python}},
  year         = {2026},
  month        = dec,
  version      = {5.0.0},
  publisher    = {iD01t Productions / Zenodo},
  doi          = {10.5281/zenodo.25227313},
  url          = {https://doi.org/10.5281/zenodo.25227313},
  note         = {White Paper (10.5281/zenodo.25178874), 78-page Release Test Results Report (10.5281/zenodo.25176184), User Manual (10.5281/zenodo.25175013), Provenance \\& SBOM (10.5281/zenodo.25180612), Wheel Archive (10.5281/zenodo.25227313)}
}`;

export default function Evidence() {
  return (
    <>
      <SEO
        title={`Evidence & Reports · QECTOR Mega v${MEGA_VERSION}`}
        description="QECTOR Mega v5.0.0 five-record Zenodo evidence corpus (DOIs 25178874, 25176184, 25175013, 25180612, 25227313), 78-page r6 Release Test Results Report, and legacy v3 archive."
      />

      <PageHero
        narrow
        eyebrow="Evidence"
        title="Every number on this site, with its source."
        lead={
          <>
            The measurements of QECTOR Mega v{MEGA_VERSION} come from one release build, r6, and are archived in five
            Zenodo records with permanent DOIs. This page shows the main results, where each one was measured, and what
            was not tested.
          </>
        }
        actions={
          <>
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <FileText size={16} aria-hidden="true" />
              Test report, 78 pages
            </a>
            <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              White paper
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Wheels and SHA256SUMS
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Build', value: 'r6 (e409dda)' },
          { label: 'Released', value: MEGA_RELEASE_DATE },
          { label: 'Test hardware', value: 'One Xeon model, one Tesla T4' },
          { label: 'Records', value: '5 Zenodo DOIs' },
        ]}
      />

      {/* Metrics Summary */}
      <MetricsBand metrics={MEGA_EVIDENCE_METRICS} heading="Headline r6 Measurements" detailed narrow className="pb-6" />

      {/* Measured results */}
      <section className="section-feature section-padding" aria-labelledby="evidence-measured">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-measured"
            index="01"
            eyebrow="Measured results"
            heading="Compared on identical shots."
            description="Each chart pairs a QECTOR Mega decoder with a reference decoder on the same shots. Open “View as a table” under a chart for the numbers."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <CorrelatedMatchingChart />
            <LatencyChart />
            <GrossCodeChart />
            <div className="grid gap-4">
              <ThreadScalingChart />
              <div className="limits">
                <h3>Read these results with their limits</h3>
                <ul>
                  <li>No threshold value is given for any decoder.</li>
                  <li>All CPU measurements come from one Xeon model and all GPU measurements from one Tesla T4, on Linux.</li>
                  <li>No independent group has reproduced the results.</li>
                  <li>Building a matching decoder takes 5.5 to 8.4 times PyMatching’s time at d ≥ 59.</li>
                </ul>
              </div>
            </div>
          </div>
          <h3 className="mt-10 mb-3 text-lg font-semibold text-slate-100">Gross code: failure counts behind the chart</h3>
          <GrossCodeTable />
        </div>
      </section>

      {/* 5-Record v5.0.0 Zenodo Corpus */}
      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="card-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-2xl font-bold text-slate-100">QECTOR Mega v{MEGA_VERSION} Evidence Corpus (5 Zenodo DOIs)</h2>
              <span className="badge-v5">Current v5.0.0 Suite</span>
            </div>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="QECTOR Mega v5.0.0 Zenodo Evidence Corpus">
              <table className="w-full min-w-[720px] text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-800 font-mono text-xs uppercase tracking-wider text-cyan-300">
                    <th className="py-3 pr-4">Record</th>
                    <th className="py-3 pr-4">Permanent DOI</th>
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3">Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  {MEGA_ZENODO_RECORDS.map((r) => (
                    <tr key={r.doi} className="align-top">
                      <td className="py-3.5 pr-4 font-semibold text-slate-100">{r.title}</td>
                      <td className="py-3.5 pr-4 whitespace-nowrap">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-cyan-300 hover:underline inline-flex items-center gap-1"
                        >
                          {r.doi}
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-xs whitespace-nowrap">{r.date}</td>
                      <td className="py-3.5 text-xs leading-relaxed">{r.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Measured Verification Table */}
          <div className="card-surface">
            <div className="kicker mb-2">
              <ShieldCheck size={15} aria-hidden="true" />
              r6 (e409dda) Measured Results &amp; Explicit Scope
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Verification Breakdown</h2>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="r6 Verification Breakdown">
              <table className="w-full min-w-[820px] text-[13px] text-left">
                <thead>
                  <tr className="border-b border-slate-800 font-mono text-xs uppercase tracking-wider text-cyan-300">
                    <th className="py-3 pr-4">Suite</th>
                    <th className="py-3 pr-4">Hardware / Baseline</th>
                    <th className="py-3 pr-4">Measured Result</th>
                    <th className="py-3">Documented Boundary / Caveat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  {VERIFICATION_TABLE.map((row) => (
                    <tr key={row.suite} className="align-top">
                      <td className="py-3.5 pr-4 font-semibold text-slate-100">{row.suite}</td>
                      <td className="py-3.5 pr-4 text-slate-400">{row.hardware}</td>
                      <td className="py-3.5 pr-4 text-slate-200 leading-relaxed">{row.result}</td>
                      <td className="py-3.5 text-slate-400 leading-relaxed">{row.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-gold-400/5 border border-gold-400/20 flex items-start gap-3 text-xs text-slate-300">
              <AlertTriangle size={16} className="text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-gold-200">Scope note:</strong> All numbers above are measured on a single
                Xeon + Tesla T4 host (r6) and have not yet undergone independent third-party reproduction. No
                finite-size-scaling threshold is claimed. See the{' '}
                <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                  78-page Test Results Report
                </a>{' '}
                for full tables, seeds, and Appendices A–G.
              </p>
            </div>
          </div>

          {/* BibTeX Citation */}
          <div className="card-surface">
            <h2 className="text-2xl font-bold text-slate-100 mb-3">Cite QECTOR Mega v{MEGA_VERSION}</h2>
            <p className="text-sm text-slate-300 mb-4">
              Cite the software archive for the exact wheels. Cite the test report separately for performance measurements.
            </p>
            <CodeBlock code={BIBTEX_V5} language="bibtex" filename="qector_mega_5_0_0.bib" />
            <div className="flex flex-wrap gap-4 mt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 size={14} aria-hidden="true" />
                Release wheels &amp; SHA256SUMS: github.com/GuillaumeLessard/qector-mega
              </span>
              <Link to="/compare" className="link-accent">
                Head-to-head comparison vs PyMatching &amp; ldpc →
              </Link>
            </div>
          </div>

          {/* Legacy v3 Archive */}
          <div className="card-surface border-gold-400/20">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xl font-bold text-slate-100">Legacy v3 Archive (QECTOR Decoder v3 · Aug 2026)</h2>
              <span className="badge-legacy">Archived v3</span>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Preserved for citation continuity and existing <code className="text-slate-300">qector-decoder-v3</code>{' '}
              users. Superseded by the QECTOR Mega v{MEGA_VERSION} corpus above.
            </p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Legacy v3 Zenodo archive">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-800 font-mono uppercase text-gold-300">
                    <th className="py-2.5 pr-4">Record</th>
                    <th className="py-2.5 pr-4">DOI</th>
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5">Access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-400">
                  {LEGACY_V3_ZENODO_RECORDS.map((r) => (
                    <tr key={r.doi}>
                      <td className="py-2.5 pr-4 text-slate-200">{r.title}</td>
                      <td className="py-2.5 pr-4 font-mono">
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-cyan-300/80 hover:underline">
                          {r.doi}
                        </a>
                      </td>
                      <td className="py-2.5 pr-4 font-mono">{r.date}</td>
                      <td className="py-2.5">{r.access}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
