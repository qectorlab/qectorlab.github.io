import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import SectionHeader from '../components/SectionHeader';
import CopyTextButton from '../components/CopyEmailButton';
import CodeBlock from '../components/CodeBlock';
import { CAPABILITY_GROUPS, INQUIRY_CHECKLIST, LICENSING, LICENSING_TIERS } from '../lib/pricing';
import { FAQ_ITEMS } from '../lib/faqData';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { CheckCircle2, Download, ExternalLink, FileText, KeyRound, Mail, ShieldCheck } from 'lucide-react';

const ACTIVATION_SNIPPET = `# Install QECTOR Mega v${MEGA_VERSION} (Linux, Windows, macOS)
pip install ${MEGA_INSTALL_SPEC}

# Option 1: Environment variable (Linux / macOS)
export QECTOR_LICENSE_KEY="QM4...."

# Option 2: Environment variable (Windows PowerShell)
# $env:QECTOR_LICENSE_KEY = "QM4...."

# Option 3: Key file (~/.config/qector/license.key) or activate_license(key)
python -c "import qector_mega as qm; print(qm.license_info())"`;

export default function Pricing() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} — Commercial Licensing & Access`}
        description="QECTOR Mega v5.0.0 commercial licensing and access: proprietary closed-source compiled Rust/Python wheels for Linux, Windows, and macOS with offline Ed25519 QM4 tokens. Contact admin@qector.store."
        alternates={[
          { lang: 'en', href: 'https://qector.store/pricing/' },
          { lang: 'fr', href: 'https://qector.store/fr/pricing/' },
          { lang: 'x-default', href: 'https://qector.store/pricing/' },
        ]}
      />

      {/* Hero */}
      <section className="relative pt-14 pb-16 md:py-24 overflow-hidden">
        <div className="max-w-5xl mx-auto section-padding text-center">
          <span className="eyebrow-pill mb-6">
            Proprietary Compiled Wheels · Offline Ed25519 QM4 Licensing
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6 text-slate-50">
            <NeuralReveal
              text={`QECTOR Mega v${MEGA_VERSION} — Commercial Licensing & Access`}
              triggerOnView={false}
              className="text-slate-50"
            />
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Proprietary, closed-source compiled Rust/Python wheels (<code className="font-mono text-cyan-200">{LICENSING.licenseSpdx}</code>)
            for Linux x86_64, Windows x64, and macOS ARM64 with published <code className="font-mono text-cyan-200">SHA256SUMS</code>{' '}
            and verification scripts. All commercial, academic, evaluation, and OEM licences are issued directly via engineering.
          </p>

          {/* Primary CTA + copyable plain-text email */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-base">
              <Mail size={18} aria-hidden="true" />
              Contact {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
          </div>
          <p className="text-xs text-slate-400">
            Plain-text address for teams without a configured mail client:{' '}
            <code className="font-mono text-cyan-200 select-all">{MEGA_LINKS.email}</code> · Typical response: 1 business day.
          </p>
        </div>
      </section>

      {/* Inquiry Scope + Direct Verification Links */}
      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 card-featured">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
              <Mail size={14} aria-hidden="true" />
              What to Include in Your Licensing Email
            </div>
            <h2 className="text-2xl font-bold text-slate-50 mb-4">Direct Quote &amp; Evaluation Scoping</h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Self-serve checkout has been replaced with direct, capability-scoped licensing so every team receives the
              exact offline <code className="font-mono text-gold-300">QM4..</code> capability profile and legal grant
              matching their hardware and deployment environment. Include:
            </p>
            <ul className="space-y-3 mb-6">
              {INQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 size={16} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Open Pre-Filled Email
              </a>
              <Link to="/commercial" className="btn-outline text-sm">
                Enterprise &amp; C ABI OEM Scope
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 card-surface flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-300 mb-3">
                <ShieldCheck size={14} aria-hidden="true" />
                Verify Before You License
              </div>
              <h2 className="text-xl font-bold text-slate-100 mb-3">Direct Verification Links</h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                Inspect all 7 compiled wheels, cryptographic SHA-256 digests, architectural white paper, and the full
                78-page Release Test Results Report before reaching out.
              </p>
              <div className="space-y-3">
                <a
                  href={MEGA_LINKS.githubRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-cyan-300/40 text-sm text-slate-100 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-semibold">
                    <Download size={16} className="text-cyan-300 shrink-0" aria-hidden="true" />
                    Download v{MEGA_VERSION} Wheels &amp; SHA256SUMS
                  </span>
                  <ExternalLink size={14} className="text-slate-400 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={MEGA_ZENODO_RECORDS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-cyan-300/40 text-sm text-slate-100 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-semibold">
                    <FileText size={16} className="text-cyan-300 shrink-0" aria-hidden="true" />
                    Read the v{MEGA_VERSION} White Paper (29 pp.)
                  </span>
                  <ExternalLink size={14} className="text-slate-400 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={MEGA_ZENODO_RECORDS[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-cyan-300/40 text-sm text-slate-100 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 font-semibold">
                    <ShieldCheck size={16} className="text-gold-300 shrink-0" aria-hidden="true" />
                    Review the 78-Page Test Results Report
                  </span>
                  <ExternalLink size={14} className="text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-5 pt-4 border-t border-slate-800">
              Provenance &amp; CycloneDX SBOM archive:{' '}
              <a
                href={MEGA_ZENODO_RECORDS[3].url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-cyan-300 hover:underline"
              >
                doi:{MEGA_ZENODO_RECORDS[3].doi}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Licensing Tiers Overview (No self-serve prices) */}
      <section className="section-band section-padding border-y border-slate-800/70 bg-[#050b1b]/60">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Licence Profiles"
            heading="Four Licensing Tracks, One Compiled Binary"
            description="Every installation uses the same verified wheel. Licensing is enforced strictly offline inside Rust via Ed25519 capability tokens — never by distance caps or remote servers."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {LICENSING_TIERS.map((tier) => (
              <div key={tier.name} className="card-surface flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                    {tier.audience}
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-2">{tier.name}</h3>
                  <div className="text-xs font-mono text-gold-300 bg-gold-400/10 border border-gold-400/20 rounded-lg px-2.5 py-1.5 mb-3">
                    {tier.capabilities}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{tier.notes}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  {tier.name === 'Community' ? (
                    <Link to="/installer" className="text-xs font-semibold text-cyan-300 hover:underline">
                      Install v{MEGA_VERSION} wheels →
                    </Link>
                  ) : (
                    <a href={MEGA_LINKS.licensingMailto} className="text-xs font-semibold text-gold-300 hover:underline">
                      Request via admin@qector.store →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Capabilities Matrix */}
      <section className="section-feature section-padding">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Capability Gates"
            heading="Twelve Offline Capabilities in QECTOR Mega v5.0.0"
            description="The core capability (35 classes, 83 functions) runs without a key. Additional capabilities unlock cleanly via your signed QM4 token."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {CAPABILITY_GROUPS.map((cap) => (
              <div key={cap.id} className="card-surface !p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="font-mono text-sm font-bold text-cyan-200">{cap.name}</h3>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      cap.id === 'core'
                        ? 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10'
                        : 'text-gold-300 border-gold-400/30 bg-gold-400/10'
                    }`}
                  >
                    {cap.tier}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-2.5">{cap.summary}</p>
                <p className="text-[11px] font-mono text-slate-400 leading-relaxed break-words">
                  {cap.symbols}
                </p>
              </div>
            ))}
          </div>

          {/* Offline Activation */}
          <div className="card-surface max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
              <KeyRound size={15} aria-hidden="true" />
              Air-Gapped Ed25519 Activation (Zero Network Calls)
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Activating a QM4 Token</h3>
            <p className="text-sm text-slate-300 mb-4">
              Resolution order:{' '}
              {LICENSING.keyResolutionOrder.map((src, idx) => (
                <span key={src}>
                  <code className="font-mono text-cyan-200 text-xs">{src}</code>
                  {idx < LICENSING.keyResolutionOrder.length - 1 ? ' → ' : ''}
                </span>
              ))}
              .
            </p>
            <CodeBlock code={ACTIVATION_SNIPPET} language="bash" filename="activate_qm4.sh" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-band section-padding border-t border-slate-800/70">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            eyebrow="FAQ"
            heading="Licensing &amp; Distribution Questions"
          />
          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="faq-item card-surface !p-5 group">
                <summary className="cursor-pointer font-semibold text-slate-100 text-sm sm:text-base list-none flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="text-cyan-300 font-mono text-lg shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 pt-3 border-t border-slate-800/80 text-sm text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Notice Footer */}
      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-xs text-slate-400 leading-relaxed">
          <strong className="text-slate-200">Legacy Notice (QECTOR Decoder v3):</strong> Existing paid{' '}
          <code className="font-mono text-slate-300">qector-decoder-v3</code> licences remain governed by their original
          terms (archived on{' '}
          <Link to="/license" className="text-cyan-300 hover:underline">
            /license/
          </Link>{' '}
          and{' '}
          <Link to="/license-agreement" className="text-cyan-300 hover:underline">
            /license-agreement/
          </Link>
          ). Contact{' '}
          <a href={MEGA_LINKS.mailto} className="text-cyan-300 hover:underline">
            admin@qector.store
          </a>{' '}
          for renewals, token reissue, or migration to QECTOR Mega v{MEGA_VERSION}.
        </div>
      </section>
    </>
  );
}
