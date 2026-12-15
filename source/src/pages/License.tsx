import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CopyTextButton from '../components/CopyEmailButton';
import CodeBlock from '../components/CodeBlock';
import { LICENSING } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';

const CHECK_LICENSE_CODE = `import qector_mega as qm

# Optional programmatic activation (or set QECTOR_LICENSE_KEY / ~/.config/qector/license.key)
# qm.activate_license("QM4....")

print(qm.license_info())
# Verification is offline Ed25519 inside the compiled Rust core.`;

export default function License() {
  return (
    <>
      <SEO
        title={`License Overview · QECTOR Mega v${MEGA_VERSION}`}
        description="QECTOR Mega v5.0.0 licensing overview: proprietary closed-source wheels-only distribution (LicenseRef-Qector-Proprietary), offline Ed25519 QM4 tokens, direct licensing via admin@qector.store, plus archived legacy v3 PolyForm terms."
        alternates={[
          { lang: 'en', href: 'https://qector.store/license/' },
          { lang: 'fr', href: 'https://qector.store/fr/license/' },
          { lang: 'x-default', href: 'https://qector.store/license/' },
        ]}
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow-pill mb-5">SPDX: {LICENSING.licenseSpdx} · Wheels-Only</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`QECTOR Mega v${MEGA_VERSION} License`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-6">
            QECTOR Mega v{MEGA_VERSION} (<code className="font-mono text-cyan-200">qector-mega</code>) is proprietary,
            closed-source software distributed exclusively as compiled binary wheels with published{' '}
            <code className="font-mono text-cyan-200">SHA256SUMS</code> and CycloneDX SBOMs. Commercial, academic,
            evaluation, and OEM licences are handled directly through{' '}
            <a href={MEGA_LINKS.licensingMailto} className="link-accent">
              admin@qector.store
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              Contact admin@qector.store
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to="/fr/license" hrefLang="fr" className="text-xs font-mono text-cyan-300 hover:underline px-2">
              Version française
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="card-surface space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <Lock size={15} aria-hidden="true" />
              Proprietary Compiled-Wheels Distribution
            </div>
            <h2 className="text-2xl font-bold text-slate-100">How QECTOR Mega v{MEGA_VERSION} Licensing Works</h2>
            <ul className="space-y-2.5 text-sm text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-slate-100">Closed-source wheels only:</strong> No source distribution (sdist) is
                published. The <code className="text-cyan-200">LICENSE</code> and{' '}
                <code className="text-cyan-200">THIRD_PARTY_NOTICES.txt</code> files are bundled inside every wheel.
              </li>
              <li>
                <strong className="text-slate-100">Community <code className="text-cyan-200">core</code> tier (no key):</strong>{' '}
                35 classes and all 83 functions run locally without a licence key. The bundled copyright notice grants no usage rights.
                Contact the author for the terms that cover your intended use.
              </li>
              <li>
                <strong className="text-slate-100">12 capability gates:</strong> Commercial use, higher-order qLDPC
                (orders 5–8, RelayBp, TensorNetwork, Beam), Belief-Matching, real-time streaming, CUDA/OpenCL GPU,
                IonQ/Pasqal presets, experimental ML, MCP/gRPC servers, FPGA host, and 32-symbol C ABI OEM rights are
                licensed directly via <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
              </li>
              <li>
                <strong className="text-slate-100">Third-party open-source notices:</strong> Each Linux wheel statically
                links 301 open-source Rust crates (203 on macOS/Windows), fully attributed in{' '}
                <code className="text-cyan-200">THIRD_PARTY_NOTICES.txt</code> and the CycloneDX SBOM.
              </li>
            </ul>
          </div>

          <div className="card-surface space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <KeyRound size={15} aria-hidden="true" />
              Offline Ed25519 QM4 Verification
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Zero Licence Servers, Zero Telemetry</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Commercial and evaluation tokens (<code className="text-gold-300">QM4..</code>) are verified offline
              inside the compiled Rust core using Ed25519. Resolution order:{' '}
              <code className="text-cyan-200">activate_license(key)</code> →{' '}
              <code className="text-cyan-200">QECTOR_LICENSE_KEY</code> →{' '}
              <code className="text-cyan-200">QECTOR_LICENSE_FILE</code> →{' '}
              <code className="text-cyan-200">~/.config/qector/license.key</code>.
            </p>
            <CodeBlock code={CHECK_LICENSE_CODE} language="python" filename="check_license.py" />
            <div className="flex flex-wrap gap-4 text-xs pt-2">
              <Link to="/pricing" className="link-accent">
                Licensing &amp; Capabilities overview →
              </Link>
              <Link to="/license-agreement" className="link-accent">
                Commercial Licence Agreement →
              </Link>
              <Link to="/security" className="link-accent">
                Security &amp; Provenance →
              </Link>
            </div>
          </div>

          {/* Legacy v3 Terms Archive */}
          <div className="card-surface border-gold-400/25 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <ShieldCheck size={18} className="text-gold-300" aria-hidden="true" />
                Legacy QECTOR Decoder v3 Terms (Archived)
              </h2>
              <span className="badge-legacy">Archived v3</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Prior releases of <code className="text-slate-200">qector-decoder-v3</code> (1.0.x) were distributed under
              the{' '}
              <a
                href="https://polyformproject.org/licenses/noncommercial/1.0.0"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                PolyForm Noncommercial License 1.0.0
              </a>{' '}
              for non-commercial use, with commercial licences governed by Version 2026-11 (effective 6 November 2026)
              and offline <code className="text-slate-200">v2.</code> tokens stored in{' '}
              <code className="text-slate-200">~/.qector/license.key</code>.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Existing paid v3 licences remain valid under the terms in force on their purchase date. Contact{' '}
              <a href={MEGA_LINKS.mailto} className="link-accent">
                admin@qector.store
              </a>{' '}
              for legacy token reissue, renewals, or migration to QECTOR Mega v{MEGA_VERSION}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
