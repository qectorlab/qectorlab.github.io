import { useState } from 'react';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CalendlyWidget from '../components/CalendlyWidget';
import CopyTextButton from '../components/CopyEmailButton';
import { APP_CONFIG } from '../lib/config';
import { INQUIRY_CHECKLIST } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { CheckCircle2, ExternalLink, Mail, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState(`QECTOR Mega v${MEGA_VERSION} Licensing & Evaluation`);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(topic);
    const body = encodeURIComponent(
      `Name: ${name || '(not provided)'}\nOrganization: ${org || '(not provided)'}\n\n${message}`,
    );
    window.location.href = `mailto:${MEGA_LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <SEO
        title={`Contact Engineering · QECTOR Mega v${MEGA_VERSION}`}
        description="Contact QECTOR directly at admin@qector.store for QECTOR Mega v5.0.0 commercial licensing, academic evaluation tokens, C ABI OEM agreements, or technical inquiries."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">Direct Engineering Contact · 1 Business Day Typical Response</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Contact QECTOR" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-6">
            Licensing, academic evaluations, C ABI OEM inquiries, and technical questions for{' '}
            <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> go straight to lead engineer
            Guillaume Lessard at <code className="font-mono text-cyan-200">{MEGA_LINKS.email}</code>.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={16} aria-hidden="true" />
              Email {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <a href={MEGA_LINKS.githubDiscussion} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              <MessageSquare size={15} aria-hidden="true" />
              GitHub Discussion #1
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form onSubmit={handleSubmit} className="lg:col-span-7 card-surface space-y-4">
              <h2 className="text-xl font-bold text-slate-100">Compose Licensing or Technical Email</h2>
              <p className="text-xs text-slate-400">
                Submitting opens your local mail client addressed to <code className="text-cyan-200">{MEGA_LINKS.email}</code>{' '}
                — nothing is stored on third-party form servers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Your name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Ada Lovelace"
                    className="w-full rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-300/60"
                  />
                </div>
                <div>
                  <label htmlFor="c-org" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Organization / Hardware team
                  </label>
                  <input
                    id="c-org"
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Quantum Systems Lab"
                    className="w-full rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-300/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Subject
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-300/60"
                >
                  <option value={`QECTOR Mega v${MEGA_VERSION} Licensing & Evaluation`}>
                    QECTOR Mega v{MEGA_VERSION} Licensing &amp; Evaluation
                  </option>
                  <option value={`QECTOR Mega v${MEGA_VERSION} Enterprise / C ABI OEM`}>
                    Enterprise, SaaS, or 32-Symbol C ABI OEM
                  </option>
                  <option value={`QECTOR Mega v${MEGA_VERSION} Academic Evaluation Token`}>
                    Academic / University Evaluation Token
                  </option>
                  <option value="Legacy QECTOR Decoder v3 Support / Migration">
                    Legacy v3 Support, Renewal, or Migration
                  </option>
                  <option value="[SECURITY] QECTOR disclosure">Security Disclosure</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Deployment &amp; platform details
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share target OS (Linux/Windows/macOS), hardware (CPU/CUDA/FPGA), code families, and intended deployment..."
                  className="w-full rounded-xl bg-slate-950/80 border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-300/60"
                />
              </div>

              <button type="submit" className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Open in Mail Client
              </button>
            </form>

            <div className="lg:col-span-5 card-surface space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-100 mb-2">Helpful Details to Include</h2>
                <ul className="space-y-2.5">
                  {INQUIRY_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 size={14} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
                <div className="font-semibold text-slate-200">Official Channels</div>
                <div>Email: <a href={MEGA_LINKS.mailto} className="link-accent font-mono">{MEGA_LINKS.email}</a></div>
                <div>GitHub: <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="link-accent">GuillaumeLessard/qector-mega</a></div>
                <div>Bluesky: <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="link-accent">@id01t.bsky.social</a></div>
                <div>Location: Longueuil, Québec, Canada (ET / UTC-5)</div>
              </div>
            </div>
          </div>

          {/* Calendly */}
          <div className="card-surface">
            <h2 className="text-xl font-bold text-slate-100 mb-2">Schedule a 30-Minute Technical Call</h2>
            <p className="text-sm text-slate-400 mb-5">
              Book a direct call for commercial scoping, C ABI architecture review, or hardware integration.
            </p>
            <CalendlyWidget url={APP_CONFIG.calendlyUrl} />
          </div>
        </div>
      </section>
    </>
  );
}
