import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import SectionHeader from '../components/SectionHeader';
import CodeBlock from '../components/CodeBlock';
import CopyTextButton from '../components/CopyEmailButton';
import {
  MEGA_EVIDENCE_METRICS,
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_RELEASE_DATE,
  MEGA_VERSION,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';

const QECSimulator = lazy(() => import('../components/QECSimulator'));

const QUICKSTART_CODE = `pip install ${MEGA_INSTALL_SPEC}

python - <<'PY'
import numpy as np
import qector_mega as qm

# Rotated surface code d=5 via Stim DEM or parity-check matrix
checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
syndrome = np.array([0, 1, 0, 0], dtype=np.uint8)

dec = qm.SparseBlossomDecoder(checks, n_qubits=5)
correction = dec.decode(syndrome)  # type-enforced H·c = s (mod 2)
print("v" + qm.__version__, "correction:", correction, "info:", qm.license_info())
PY`;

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
    desc: 'Shot-for-shot LER parity with PyMatching 2.4.0 across all 98 circuit-noise points (d=3..99, up to 970,200 detectors) with 1.58× median latency speedup and 1/6–1/3 multithreaded PSS memory.',
    proof: '1.08–8.94× single-shot speedup · 98/98 parity',
  },
  {
    icon: Layers,
    tag: 'qLDPC & Hypergraphs',
    title: 'Overflow-Free BP-OSD & BP-LSD',
    desc: 'Beats ldpc 2.4.1 in 12/12 paired comparisons on the [[144,12,12]] Gross code (independently reproduced 12/12) via tabulated φ(x) = -ln tanh(x/2) that eliminates binary64 tanh overflow.',
    proof: '12/12 paired wins · z = -3.30 to -8.00',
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
        description="QECTOR Mega v5.0.0 — Rust-core Python quantum error correction engine with type-enforced residual faithfulness (0 unfaithful in 6.5M shots), 65 classes, GPU f64 parity, and offline QM4 licensing."
        alternates={[
          { lang: 'en', href: 'https://qector.store/' },
          { lang: 'fr', href: 'https://qector.store/fr/' },
          { lang: 'x-default', href: 'https://qector.store/' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden pt-10 pb-20 md:py-24">
        <picture className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <source
            type="image/avif"
            srcSet="/images/hero-bg-640.avif 640w, /images/hero-bg-1200.avif 1200w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/hero-bg-640.webp 640w, /images/hero-bg.webp 1200w"
            sizes="100vw"
          />
          <img
            src="/images/hero-bg.png"
            alt=""
            aria-hidden="true"
            width={1200}
            height={675}
            fetchPriority="high"
            className="w-full h-full object-cover object-right opacity-85"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/88 to-[#020617]/35 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-void to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full section-padding">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="eyebrow-pill">
                <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse-dot" aria-hidden="true" />
                QECTOR Mega v{MEGA_VERSION} · Released {MEGA_RELEASE_DATE}
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono text-slate-300 bg-slate-900/80 border border-slate-700/80">
                7 Prebuilt Wheels · Linux · Windows · macOS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] mb-6 text-slate-50">
              <NeuralReveal
                text="Quantum Error Correction."
                triggerOnView={false}
                className="block text-slate-50"
              />
              <span className="text-gradient-cyan block mt-1">
                Verified in Rust. Ready for Scale.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-8">
              <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> is a ~272,000-line Rust QEC
              decoding engine for Python ({MEGA_WHEELS_COUNT} closed-source binary wheels, 65 classes, 83 functions,
              32-symbol frozen C ABI). Every returned correction is checked against{' '}
              <code className="font-mono text-cyan-200 text-[0.95em]">H·c = s (mod 2)</code> inside the Rust type
              system, backed by a 78-page verification report and five Zenodo DOI deposits.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href={MEGA_LINKS.githubRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan text-sm sm:text-base"
              >
                <Download size={17} aria-hidden="true" />
                Get v{MEGA_VERSION} Wheels
              </a>
              <a href={MEGA_LINKS.licensingMailto} className="btn-gold text-sm sm:text-base">
                <Mail size={17} aria-hidden="true" />
                Commercial Licensing
              </a>
              <a
                href={MEGA_ZENODO_RECORDS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-sm sm:text-base"
              >
                <FileText size={17} aria-hidden="true" />
                Zenodo White Paper
              </a>
            </div>

            {/* Quick install + PyPI link bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <CopyTextButton
                text={`pip install ${MEGA_INSTALL_SPEC}`}
                className="bg-[#060e22]/90 border-cyan-300/30 text-cyan-200"
              />
              <a
                href={MEGA_LINKS.pypiRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-cyan-200 px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800 transition-colors"
              >
                PyPI · qector-mega {MEGA_VERSION}
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={MEGA_LINKS.githubDiscussion}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-cyan-200 px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800 transition-colors"
              >
                Launch Discussion #1
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Metrics Band */}
      <section className="relative z-10 -mt-6 pb-16 section-padding" aria-labelledby="verified-metrics">
        <h2 id="verified-metrics" className="sr-only">
          Verified r6 Release Test Results
        </h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MEGA_EVIDENCE_METRICS.map((m) => (
            <div key={m.label} className="card-surface flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-2">
                  {m.label}
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-slate-50 metric-num tracking-tight mb-1.5">
                  {m.value}
                </div>
                <div className="text-xs font-medium text-slate-200 mb-3">{m.sublabel}</div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-3 border-t border-slate-800/80">
                {m.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engine Capabilities & Visual Showcase */}
      <section className="section-feature section-padding" aria-labelledby="engine-overview">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Architecture & Proof"
            heading="One Compiled Rust Core. Twelve Capabilities."
            description="Built for quantum hardware teams, qLDPC researchers, and high-throughput fault-tolerance pipelines—with every claim bounded by our 78-page Release Test Results Report."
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
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 uppercase tracking-wider">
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
                the 32-symbol frozen C ABI—verified offline with zero network calls.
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
                      <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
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
            description="Toggle physical qubit errors on a d=3 planar stabilizer slice and run exact MWPM in your browser, or install qector-mega==5.0.0 locally in seconds."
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
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                  <Terminal size={14} aria-hidden="true" />
                  Python Quickstart (qector_mega {MEGA_VERSION})
                </span>
                <Link to="/getting-started" className="text-xs font-semibold text-cyan-300 hover:underline">
                  Full 15-min tutorial →
                </Link>
              </div>
              <CodeBlock code={QUICKSTART_CODE} language="python" filename="quickstart_v5.py" />
              <div className="card-surface !p-5 space-y-2.5 text-sm text-slate-300">
                <div className="font-semibold text-slate-100">Strict Input &amp; Error Discipline</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Requires NumPy <code className="text-cyan-200">&gt;=1.24</code> with explicit{' '}
                  <code className="text-cyan-200">uint8</code> syndrome arrays (Python lists raise{' '}
                  <code className="text-cyan-200">TypeError</code>). All native failures raise typed subclasses of{' '}
                  <code className="text-gold-300">NativeError(ValueError)</code> — never silent bad corrections.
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
