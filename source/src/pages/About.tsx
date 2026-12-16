import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_RELEASE_DATE, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';

const TIMELINE = [
  {
    date: '2026-12-15',
    badge: `v${MEGA_VERSION}`,
    title: `QECTOR Mega v${MEGA_VERSION} Release`,
    desc: 'Shipped 7 cross-platform closed-source wheels (Linux full + macOS ARM64 + Windows x64) with SHA256SUMS, CycloneDX SBOMs, verification scripts, and the 5-record Zenodo documentation and provenance suite.',
  },
  {
    date: '2026-12-13',
    badge: 'r6 Proof',
    title: '78-Page Release Test Results Report (revision 3) & GPU f64 Parity',
    desc: 'Completed r6 (e409dda) verification across 6.5M decoded shots (0 unfaithful), 98/98 PyMatching parity points, 12/12 Gross-code qLDPC wins vs ldpc 2.4.1, and 0/3.4M Tesla T4 GPU/CPU f64 discordances.',
  },
  {
    date: '2026-11-06',
    badge: 'Legacy v3',
    title: 'QECTOR Decoder v3 (1.0.1) & Claude Plugin v2.0.1',
    desc: 'Maintenance release of the legacy v3 line with 18 wheels, code-family fixes, and air-gapped qector-secure Claude Code plugin.',
  },
  {
    date: '2026-09-04',
    badge: 'Legacy v3',
    title: 'QECTOR Workbench v1.0.7 (Windows & Linux)',
    desc: 'Portable desktop GUI and 85-tool MCP server built on the legacy v3 runtime.',
  },
  {
    date: '2026-08-06',
    badge: 'Legacy v3',
    title: 'QECTOR Decoder v3 v1.0.0 & Six-Record Zenodo Corpus',
    desc: 'First stable v3 release establishing the syndrome-faithfulness contract and archival DOI workflow.',
  },
];

const PRINCIPLES = [
  {
    title: 'Type-Enforced Correctness First',
    desc: 'Residual faithfulness H·c = s (mod 2) is enforced inside Rust’s type system (UnverifiedCorrection → Correction) before any Python array is returned.',
  },
  {
    title: 'Publish Limits Alongside Wins',
    desc: 'We publish both our 1.58× Sparse Blossom speedup / 12/12 Gross-code wins and our exact limits: slower DEM construction at d\u00a0≥\u00a059, higher build peak memory, soft-output overstatement above ~3 nats, and single-host testing.',
  },
  {
    title: 'Proprietary Wheels, Transparent Provenance',
    desc: 'QECTOR Mega v5.0.0 is closed-source proprietary software (LicenseRef-Qector-Proprietary) distributed strictly as verified binary wheels, backed by public SHA256SUMS, CycloneDX SBOMs, and five permanent Zenodo DOIs.',
  },
  {
    title: 'Offline-First & Zero Telemetry',
    desc: 'QM4 Ed25519 tokens verify strictly offline inside compiled Rust. Quantum circuits, detector error models, and syndromes never leave your infrastructure.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title={`About QECTOR · QECTOR Mega v${MEGA_VERSION}`}
        description="About QECTOR and iD01t Productions: Guillaume Lessard (ORCID 0009-0000-3465-3753), QECTOR Mega v5.0.0 engineering philosophy, transparency statement, and project milestones."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">Longueuil, Québec, Canada · iD01t Productions</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="About QECTOR" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            QECTOR is engineered by{' '}
            <Link to="/guillaume-lessard" className="link-accent font-semibold">
              Guillaume Lessard
            </Link>{' '}
            (ORCID 0009-0000-3465-3753) under iD01t Productions. The project builds verified, high-throughput quantum
            error correction decoding software in Rust and Python, culminating in{' '}
            <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> (released {MEGA_RELEASE_DATE}).
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Engineering Philosophy */}
          <div>
            <h2 className="text-2xl font-bold text-slate-100 mb-5">Engineering Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="card-surface">
                  <h3 className="text-lg font-bold text-cyan-200 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparency Statement */}
          <div className="card-surface border-cyan-300/25 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <ShieldCheck size={15} aria-hidden="true" />
              Transparency Statement (v{MEGA_VERSION})
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Clear Commercial &amp; Scientific Boundaries</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              The current flagship release is <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong>{' '}
              (<code className="text-cyan-200">qector-mega==5.0.0</code>, {MEGA_RELEASE_DATE}), distributed as
              proprietary closed-source binary wheels (<code className="text-cyan-200">LicenseRef-Qector-Proprietary</code>)
              with no public source tarball. The 35-class <code className="text-cyan-200">core</code> suite runs locally
              without a key; commercial rights and gated capabilities are licensed directly via{' '}
              <a href={MEGA_LINKS.licensingMailto} className="link-accent">
                admin@qector.store
              </a>
              .
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              All published v{MEGA_VERSION} numbers come from build <code className="text-cyan-200">r6</code>{' '}
              (<code className="text-cyan-200">e409dda</code>) on a single Intel Xeon + NVIDIA Tesla T4 test host and
              are archived openly in the{' '}
              <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                78-page Release Test Results Report (DOI {MEGA_ZENODO_RECORDS[1].doi})
              </a>
              . Independent third-party replication has not yet been performed and is explicitly encouraged.
            </p>
          </div>

          {/* Project Timeline */}
          <div>
            <h2 className="text-2xl font-bold text-slate-100 mb-5">Project Timeline</h2>
            <div className="space-y-4">
              {TIMELINE.map((item) => (
                <div key={item.date + item.title} className="card-surface !p-5 flex flex-col sm:flex-row gap-4">
                  <div className="sm:w-36 shrink-0">
                    <div className="font-mono text-xs text-cyan-300 font-semibold">{item.date}</div>
                    <span className={`mt-1.5 inline-block ${item.badge.startsWith('Legacy') ? 'badge-legacy' : 'badge-v5'}`}>
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-100 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3">
            <Link to="/guillaume-lessard" className="btn-outline text-sm">
              Founder Profile
            </Link>
            <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              GitHub · qector-mega <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Bluesky · @id01t.bsky.social <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              admin@qector.store
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
