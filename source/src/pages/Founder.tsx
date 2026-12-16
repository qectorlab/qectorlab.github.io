import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import SectionHeader from '../components/SectionHeader';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';

export default function Founder() {
  return (
    <>
      <SEO
        title="Guillaume Lessard · Founder of QECTOR"
        description="Guillaume Lessard (ORCID 0009-0000-3465-3753) is the author of QECTOR Mega, a Rust decoding engine for quantum error correction. Published records and contact details."
      />

      <section className="page-hero section-padding">
        <div className="page-hero__inner page-hero__inner--narrow founder">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/guillaume-lessard-224.webp 224w, /images/guillaume-lessard.webp 400w"
              sizes="(min-width: 640px) 256px, 224px"
            />
            <img
              src="/images/guillaume-lessard.jpg"
              alt="Guillaume Lessard, founder and lead engineer of QECTOR"
              width={400}
              height={400}
              fetchPriority="high"
              className="founder__photo"
            />
          </picture>
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow">Founder and lead engineer · Longueuil, Québec</p>
            <h1>Guillaume Lessard</h1>
            <p className="page-hero__lead">
              Founder of iD01t Productions, established in 2012, and author of QECTOR Mega v{MEGA_VERSION}: about 272,000
              lines of Rust and Python for decoding quantum error-correcting codes. He writes the engine, runs its
              release tests and answers the licensing mail himself.
            </p>
            <div className="page-hero__actions">
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                {MEGA_LINKS.email}
              </a>
              <a href={MEGA_LINKS.orcid} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                ORCID <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                GitHub <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                LinkedIn <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                Bluesky <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="founder-works">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="founder-works"
            index="01"
            eyebrow="Published work"
            heading={`Five records for QECTOR Mega v${MEGA_VERSION}.`}
            description="Each is archived on Zenodo with a permanent DOI, under ORCID 0009-0000-3465-3753."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Published records">
            <table>
              <thead>
                <tr>
                  <th scope="col">Record</th>
                  <th scope="col">Date</th>
                  <th scope="col">What it contains</th>
                  <th scope="col">DOI</th>
                </tr>
              </thead>
              <tbody>
                {MEGA_ZENODO_RECORDS.map((record) => (
                  <tr key={record.doi}>
                    <th scope="row">{record.title}</th>
                    <td data-label="Date">{record.date}</td>
                    <td data-label="What it contains">{record.scope}</td>
                    <td data-label="DOI">
                      <a href={record.url} target="_blank" rel="noopener noreferrer" className="link-accent">
                        {record.doi}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/evidence" className="btn-outline text-sm">
              Measurements and stated limits
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/about" className="btn-outline text-sm">
              About the project
            </Link>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="founder-call">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="founder-call"
            index="02"
            eyebrow="Talk to the author"
            heading="Ask for a call about evaluation, integration or licensing."
            description="Send your time zone, two dates that suit you and the questions you want to cover."
          />
          <div className="flex flex-wrap gap-3">
            <a href={MEGA_LINKS.callMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              Request a call by email
            </a>
            <Link to="/contact" className="btn-outline text-sm">
              Other ways to reach us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
