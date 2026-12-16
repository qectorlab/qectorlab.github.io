import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import ReleaseHero from '../components/ReleaseHero';
import SectionHeader from '../components/SectionHeader';
import MetricsBand from '../components/MetricsBand';
import CodeBlock from '../components/CodeBlock';
import CopyTextButton from '../components/CopyEmailButton';
import {
  MEGA_EVIDENCE_METRICS,
  MEGA_LINKS,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import {
  Archive,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';

const QECSimulator = lazy(() => import('../components/QECSimulator'));

import QUICKSTART_CODE from '../content/tutorial/step2.py?raw';

const CAPABILITY_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    tag: 'Rust Type System',
    title: 'Type-Enforced Residual Faithfulness',
    desc: 'Every decoder transitions UnverifiedCorrection through an internal GF(2) parity gate before returning Correction. Across 6.5M decoded shots (658 decoder-matrix rows), zero unfaithful corrections escaped.',
    proof: '0 / 6,500,000 unfaithful · 37 typed refusals',
  },
  {
    icon: Zap,
    tag: 'Exact & Correlated Matching',
    title: 'Sparse Blossom & Correlated MWPM',
    desc: 'Shot-for-shot LER parity with PyMatching 2.4.0 across all 98 circuit-noise points (d\u00a0=\u00a03–99, up to 970,200 detectors) with 1.58× median latency speedup and 1/6–1/3 multithreaded PSS memory.',
    proof: '1.08–8.94× single-shot speedup · 98/98 parity',
  },
  {
    icon: Layers,
    tag: 'qLDPC & Hypergraphs',
    title: 'Overflow-Free BP-OSD & BP-LSD',
    desc: 'Beats ldpc 2.4.1 in 12/12 paired comparisons on the [[144,12,12]] Gross code (repeated in a second run 12/12) via tabulated φ(x) = -ln tanh(x/2) that eliminates binary64 tanh overflow.',
    proof: '12/12 paired wins · z\u00a0=\u00a0-3.30 to -8.00',
  },
  {
    icon: Cpu,
    tag: 'CUDA f64 & Streaming',
    title: 'GPU Bit-Parity, Soft Output & Real-Time',
    desc: 'Tesla T4 r6 f64 CUDA BP-OSD matches CPU f64 with 0/3.4M discordant shots. Includes complementary-gap SoftOutputDecoder, 3D SpaceTime/Streaming, 13-tool MCP, gRPC, and 32-symbol C ABI.',
    proof: '0 / 3.4M GPU/CPU discordant · 14/14 checks',
  },
];

export default function Home() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Verified Quantum Error Correction for Python`}
        description="QECTOR Mega v5.0.0 · Rust-core Python quantum error correction engine with type-enforced residual faithfulness (0 unfaithful in 6.5M shots), 65 classes, GPU f64 parity, and offline QM4 licensing."
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />

      {/* Hero */}
      <ReleaseHero />

      {/* Verified Metrics Band */}
      <MetricsBand
        metrics={MEGA_EVIDENCE_METRICS}
        heading="Verified r6 Release Test Results"
        detailed
        className="relative z-10 pb-6"
      />

      {/* Engine Capabilities & Visual Showcase */}
      <section className="section-feature section-padding" aria-labelledby="engine-overview">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Architecture & Proof"
            heading="One Compiled Rust Core. Twelve Capabilities."
            description="Built for quantum hardware teams, qLDPC researchers, and high-throughput fault-tolerance pipelines, with every claim bounded by our 78-page Release Test Results Report."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-cyan-300/20 bg-[#050b1a] shadow-[0_24px_60px_-20px_rgba(34,211,238,0.18)]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/engine-arch-640.avif 640w, /images/engine-arch-1200.avif 1200w"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/engine-arch-640.webp 640w, /images/engine-arch.webp 1200w"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <img
                    src="/images/engine-arch.png"
                    alt="Isometric visualization of QECTOR Mega v5.0.0 stacked space-time syndrome lattices feeding a parallel compute matrix"
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </picture>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="kicker">
                <Lock size={14} aria-hidden="true" />
                Proprietary Compiled Wheels · Zero Telemetry · Offline Ed25519
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-50 leading-tight">
                35 Core Classes Run Without a Key. Commercial Capabilities Unlock Offline.
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Install the exact same prebuilt wheel from PyPI or GitHub Releases. The Community{' '}
                <code className="font-mono text-cyan-200">core</code> capability runs locally with no licence key
                (SparseBlossom, Blossom, Union-Find, BP-OSD &amp; BP-LSD orders 0–4, SoftOutput, DEM, Sinter, Qiskit).
                Commercial <code className="font-mono text-gold-300">QM4..</code> tokens unlock higher-order qLDPC,
                Belief-Matching, real-time streaming, CUDA/OpenCL GPU, vendor presets, native MCP/gRPC, FPGA host, and
                the 32-symbol frozen C ABI, verified offline with zero network calls.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/decoder" className="btn-cyan text-sm">
                  Explore All 65 Classes
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/pricing" className="btn-outline text-sm">
                  Licensing &amp; Capabilities
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAPABILITY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="kicker">
                        <Icon size={16} aria-hidden="true" />
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-100 mb-2.5">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center gap-2 text-xs font-mono text-emerald-300">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>{item.proof}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive QEC Simulator + Quickstart */}
      <section className="section-band section-padding border-y border-slate-800/70 bg-[#050b1b]/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Hands-On Verification"
            heading="Inspect the Syndrome Contract Live"
            description="Toggle physical qubit errors on a d&nbsp;=&nbsp;3 planar stabilizer slice and run exact MWPM in your browser, or install the wheel and run the same check locally."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="card-surface min-h-[420px] flex items-center justify-center text-sm text-slate-400">
                    Loading interactive stabilizer simulator…
                  </div>
                }
              >
                <QECSimulator />
              </Suspense>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <span className="kicker">
                  <Terminal size={14} aria-hidden="true" />
                  Python Quickstart (qector_mega {MEGA_VERSION})
                </span>
                <Link to="/getting-started" className="link-accent text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                  Full 15-minute tutorial <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <CodeBlock code={QUICKSTART_CODE} language="python" filename="quickstart_v5.py" />
              <div className="card-surface !p-5 space-y-2.5 text-sm text-slate-300">
                <div className="font-semibold text-slate-100">Strict Input &amp; Error Discipline</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Requires NumPy <code className="text-cyan-200">&gt;=1.24</code> with explicit{' '}
                  <code className="text-cyan-200">uint8</code> syndrome arrays (Python lists raise{' '}
                  <code className="text-cyan-200">TypeError</code>). All native failures raise typed subclasses of{' '}
                  <code className="text-gold-300">NativeError(ValueError)</code>, so a bad correction is never
                  returned silently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Record Zenodo Corpus Strip */}
      <section className="section-feature section-padding" aria-labelledby="zenodo-suite">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Permanent Archival Evidence"
            heading="Five Zenodo DOI Deposits for v5.0.0"
            description="Every architectural claim, benchmark measurement, API signature, and compiled wheel digest is permanently archived with open DOIs and CycloneDX SBOMs."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {MEGA_ZENODO_RECORDS.map((rec) => (
              <a
                key={rec.doi}
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="badge-v5">{rec.date}</span>
                    <ExternalLink
                      size={14}
                      aria-hidden="true"
                      className="text-slate-500 group-hover:text-cyan-300 transition-colors"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">
                    {rec.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{rec.scope}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/80 font-mono text-xs text-cyan-300">
                  doi:{rec.doi}
                </div>
              </a>
            ))}
            <a
              href={MEGA_LINKS.zenodoCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex flex-col justify-between border-dashed"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="kicker">
                    <Archive size={15} aria-hidden="true" />
                    Community
                  </span>
                  <ExternalLink
                    size={14}
                    aria-hidden="true"
                    className="text-slate-500 group-hover:text-cyan-300 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2">
                  QECTOR Research Archive
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  All five v{MEGA_VERSION} records and the archived v3 deposits in one Zenodo community.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 font-mono text-xs text-cyan-300">
                zenodo.org/communities/id01t
              </div>
            </a>
          </div>

          <div className="text-center">
            <Link to="/evidence" className="btn-outline text-sm">
              Open Full Evidence &amp; Verification Registry
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Commercial Licensing CTA Banner */}
      <section className="section-band section-padding">
        <div className="max-w-5xl mx-auto card-featured text-center">
          <span className="eyebrow-pill-gold mb-4">Direct Commercial &amp; Evaluation Licensing</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-50 mb-4">
            Deploy QECTOR Mega v{MEGA_VERSION} in Your Stack
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Evaluate the 35-class <code className="font-mono text-cyan-200">core</code> suite immediately via PyPI or
            GitHub Releases. For commercial deployment, higher-order qLDPC, Tesla/CUDA GPU parity, real-time streaming,
            or 32-symbol C ABI OEM integration, contact engineering directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan">
              <Mail size={17} aria-hidden="true" />
              Contact admin@qector.store
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to="/pricing" className="btn-outline">
              View Licensing &amp; Capabilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
