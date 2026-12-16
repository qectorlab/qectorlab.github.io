import { useState } from 'react';
import { SEO } from '../lib/seo';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CopyTextButton from '../components/CopyEmailButton';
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
        title="Contact · QECTOR"
        description="Write to admin@qector.store about licences, evaluation tokens, embedding rights or technical questions. The engineer who wrote the code answers, usually within one business day."
      />

      <PageHero
        narrow
        eyebrow="Contact"
        title="One address, answered by the engineer who wrote the code."
        lead={
          <>
            Licensing, evaluation tokens, embedding rights and technical questions about QECTOR Mega v{MEGA_VERSION} all
            go to <code className="font-mono text-cyan-200">{MEGA_LINKS.email}</code>. There is no sales team and no
            ticket queue.
          </>
        }
        actions={
          <>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={16} aria-hidden="true" />
              Email {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <a href={MEGA_LINKS.githubDiscussion} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              <MessageSquare size={15} aria-hidden="true" />
              Public discussion
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Usual reply', value: 'One business day' },
          { label: 'Based in', value: 'Longueuil, Québec (Eastern Time)' },
          { label: 'Languages', value: 'English, French' },
          { label: 'Security reports', value: <Link to="/security#disclosure" className="link-accent">See the disclosure policy</Link> },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="contact-write">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="contact-write"
            index="01"
            eyebrow="Write to us"
            heading="Draft your message here, send it from your own mail."
            description="The form sends nothing by itself. It opens your mail program with the message filled in, so you can review it before it leaves."
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form onSubmit={handleSubmit} className="lg:col-span-7 form-card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="form-label">
                    Your name
                  </label>
                  <input id="c-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field" />
                </div>
                <div>
                  <label htmlFor="c-org" className="form-label">
                    Organisation or team
                  </label>
                  <input id="c-org" type="text" autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} className="field" />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="form-label">
                  Subject
                </label>
                <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="field">
                  <option value={`QECTOR Mega v${MEGA_VERSION} Licensing & Evaluation`}>Licence or evaluation token</option>
                  <option value={`QECTOR Mega v${MEGA_VERSION} Enterprise / C ABI OEM`}>Enterprise, hosted service or C ABI embedding</option>
                  <option value={`QECTOR Mega v${MEGA_VERSION} Academic Evaluation Token`}>Academic evaluation token</option>
                  <option value={`QECTOR Mega v${MEGA_VERSION} Technical Question`}>Technical question</option>
                  <option value="Legacy QECTOR Decoder v3 Support / Migration">Legacy v3: support, renewal or migration</option>
                  <option value="[SECURITY] QECTOR disclosure">Security report</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="form-label">
                  Your message
                </label>
                <textarea
                  id="c-msg"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Operating system, hardware (CPU, CUDA, FPGA), the codes you decode, and what you plan to do with the software."
                  className="field"
                />
              </div>

              <button type="submit" className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Open in my mail program
              </button>
            </form>

            <div className="lg:col-span-5 tier">
              <span className="badge-v5">For a licence request, include</span>
              <ul className="tier__list">
                {INQUIRY_CHECKLIST.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="contact-other">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="contact-other"
            index="02"
            eyebrow="Other routes"
            heading="A call, a public question, or a security report."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="concept">
              <span className="concept__name">Call</span>
              <h3>Ask for a technical call</h3>
              <p>Send your time zone, two dates that suit you and the integration questions you want to cover.</p>
              <a href={MEGA_LINKS.callMailto} className="link-accent concept__link">
                Request a call by email
              </a>
            </div>
            <div className="concept">
              <span className="concept__name">Public</span>
              <h3>Ask in the open</h3>
              <p>Questions that could help other users are welcome in the discussion thread of the release repository.</p>
              <a href={MEGA_LINKS.githubDiscussion} target="_blank" rel="noopener noreferrer" className="link-accent concept__link">
                Open the discussion
              </a>
            </div>
            <div className="concept">
              <span className="concept__name">Security</span>
              <h3>Report a vulnerability</h3>
              <p>
                Use the subject <code>[SECURITY] QECTOR disclosure</code>. Reports are acknowledged within five business
                days.
              </p>
              <Link to="/security#disclosure" className="link-accent concept__link">
                Disclosure policy
              </Link>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Also on{' '}
            <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="link-accent">
              GitHub
            </a>{' '}
            and{' '}
            <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="link-accent">
              Bluesky
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
