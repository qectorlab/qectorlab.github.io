import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION, MEGA_WHEELS_COUNT, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { ExternalLink, KeyRound, Lock, ShieldCheck } from 'lucide-react';

const CONTROLS = [
  {
    icon: Lock,
    title: 'Zero Telemetry & Air-Gapped Execution',
    desc: 'QECTOR Mega v5.0.0 makes zero outbound network calls during import, licence checks, or decoding. Quantum circuits, parity matrices, DEMs, and syndromes remain strictly inside your host environment.',
  },
  {
    icon: KeyRound,
    title: 'Offline Ed25519 QM4 Verification',
    desc: 'Capability tokens (QM4..) are verified offline in compiled Rust against an embedded Ed25519 public key. Private signing keys never leave controlled systems and no licence server exists.',
  },
  {
    icon: ShieldCheck,
    title: 'SHA256SUMS, CycloneDX SBOMs & Signed Provenance',
    desc: `All ${MEGA_WHEELS_COUNT} prebuilt wheels ship with published SHA256SUMS on GitHub Releases, full CycloneDX SBOMs (301 Rust crates on Linux, 203 on macOS/Windows), and archived provenance (DOI ${MEGA_ZENODO_RECORDS[3].doi}).`,
  },
];

export default function Security() {
  return (
    <>
      <SEO
        title={`Security & Provenance · QECTOR Mega v${MEGA_VERSION}`}
        description="QECTOR Mega v5.0.0 security posture: zero telemetry, air-gapped Ed25519 QM4 verification, 7-wheel SHA256SUMS, CycloneDX SBOMs (DOI 25180612), and coordinated vulnerability disclosure."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">Air-Gapped · Zero Telemetry · CycloneDX SBOMs</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Security & Provenance" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            Procurement and security summary for <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong>{' '}
            and <code className="font-mono text-cyan-200">qector.store</code>.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CONTROLS.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="card-surface">
                  <Icon size={20} className="text-cyan-300 mb-3" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-slate-100 mb-2">{c.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="card-surface space-y-3 text-sm text-slate-300">
            <h2 className="text-xl font-bold text-slate-100">Supply-Chain &amp; Artifact Verification</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Verify all 7 prebuilt wheels against <code className="text-cyan-200">SHA256SUMS</code> on{' '}
                <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                  GitHub Release v{MEGA_VERSION} <ExternalLink size={12} className="inline" aria-hidden="true" />
                </a>{' '}
                or inspect the full digest table on <Link to="/installer" className="link-accent">/installer/</Link>.
              </li>
              <li>
                For the five Linux r6 wheels, inspect signed build provenance, CycloneDX SBOMs, and release signatures in{' '}
                <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="link-accent font-mono text-xs">
                  doi:{MEGA_ZENODO_RECORDS[3].doi}
                </a>
                .
              </li>
              <li>
                Every wheel embeds <code className="text-cyan-200">THIRD_PARTY_NOTICES.txt</code> reproducing the exact
                copyright and licence texts of all statically linked open-source Rust crates (301 Linux / 203 macOS &amp; Windows).
              </li>
              <li>
                <code className="text-cyan-200">qector.store</code> uses a Content Security Policy (SHA-256 script hashes, zero
                third-party ad/payment scripts, self-hosted fonts), HSTS preload, <code className="text-cyan-200">X-Frame-Options: DENY</code>,
                and automated daily production header audits.
              </li>
            </ul>
          </div>

          <div className="card-surface border-cyan-300/25 space-y-2 text-sm text-slate-300">
            <h2 className="text-xl font-bold text-slate-100">Coordinated Vulnerability Disclosure</h2>
            <p>
              Report security issues in <code className="text-cyan-200">qector_mega</code>, legacy v3 packages, or{' '}
              <code className="text-cyan-200">qector.store</code> to{' '}
              <a
                href="mailto:admin@qector.store?subject=%5BSECURITY%5D%20QECTOR%20disclosure"
                className="link-accent font-mono"
              >
                admin@qector.store
              </a>{' '}
              with subject <code className="text-cyan-200">[SECURITY] QECTOR disclosure</code> (also published at{' '}
              <a href="/.well-known/security.txt" className="link-accent font-mono">/.well-known/security.txt</a>).
              Reports are acknowledged within 5 business days.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
