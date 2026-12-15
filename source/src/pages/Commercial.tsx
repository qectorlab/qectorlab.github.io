import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CopyTextButton from '../components/CopyEmailButton';
import { INQUIRY_CHECKLIST } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { Building2, CheckCircle2, Cpu, FileCheck2, Mail, ShieldCheck } from 'lucide-react';

const ENTERPRISE_TRACKS = [
  {
    icon: Cpu,
    title: '32-Symbol Frozen C ABI & Hardware OEM',
    desc: 'Link the compiled QECTOR Mega v5.0.0 Rust core directly into C/C++/FPGA control stacks, cryogenic controllers, or hardware SDKs with custom redistribution rights.',
  },
  {
    icon: Building2,
    title: 'Hosted SaaS & Customer-Facing APIs',
    desc: 'Commercial authorization for exposing QECTOR Mega decoding through cloud quantum platforms, remote simulator backends, or multi-tenant gRPC/MCP services.',
  },
  {
    icon: ShieldCheck,
    title: 'Air-Gapped Fleet & All-12-Capabilities Grants',
    desc: 'Organization-wide offline Ed25519 QM4 tokens unlocking qldpc_advanced, accuracy_plus, streaming_realtime, gpu (CUDA f64 + OpenCL), vendor presets, servers, and fpga.',
  },
  {
    icon: FileCheck2,
    title: 'Procurement-Ready Paperwork & Direct Engineering',
    desc: 'Executed commercial agreements, CycloneDX SBOM packages (DOI 25180612), SHA-256 verification manifests, W-8/vendor onboarding, and direct lead-engineer support.',
  },
];

export default function Commercial() {
  return (
    <>
      <SEO
        title={`Enterprise & C ABI OEM Licensing · QECTOR Mega v${MEGA_VERSION}`}
        description="Enterprise, SaaS, and 32-symbol C ABI OEM licensing for QECTOR Mega v5.0.0. Air-gapped offline QM4 Ed25519 tokens, written agreements, and direct engineering support via admin@qector.store."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill-gold mb-5">Enterprise · Hardware OEM · 32-Symbol Frozen C ABI</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Enterprise & OEM Licensing" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-7">
            For quantum hardware vendors, national labs, and commercial platforms integrating{' '}
            <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> across production clusters, hosted
            APIs, or embedded C ABI control stacks, licensed directly with offline <code className="text-gold-300">QM4..</code>{' '}
            Ed25519 verification and zero telemetry.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={16} aria-hidden="true" />
              Contact admin@qector.store
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to="/pricing" className="btn-outline text-sm">
              All Licensing &amp; Capabilities
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENTERPRISE_TRACKS.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="card-surface">
                  <Icon size={20} className="text-gold-300 mb-3" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-slate-100 mb-2">{t.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{t.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="card-featured">
            <h2 className="text-2xl font-bold text-slate-50 mb-3">Start a Commercial or Evaluation Scoping Thread</h2>
            <p className="text-sm text-slate-300 mb-4">
              Email <a href={MEGA_LINKS.licensingMailto} className="link-accent font-mono">admin@qector.store</a> with:
            </p>
            <ul className="space-y-2.5 mb-6">
              {INQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 size={16} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                White Paper ({MEGA_ZENODO_RECORDS[0].doi}) →
              </a>
              <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                78-Page Test Results ({MEGA_ZENODO_RECORDS[1].doi}) →
              </a>
              <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                Provenance &amp; SBOM ({MEGA_ZENODO_RECORDS[3].doi}) →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
