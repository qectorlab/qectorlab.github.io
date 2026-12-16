import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, Mail } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CopyTextButton from '../components/CopyEmailButton';
import { INQUIRY_CHECKLIST } from '../lib/pricing';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

const TRACKS = [
  {
    tag: 'c_abi_oem',
    title: 'Embedding through the C ABI',
    text: 'Link the engine from C or C++ inside a control stack or an SDK. The library exports 32 C symbols, frozen across the 5.x series: additions are append-only.',
    know: 'Redistribution inside your product is a contractual right, agreed in writing.',
  },
  {
    tag: 'servers',
    title: 'Hosted and customer-facing services',
    text: 'Offer decoding to your own users through the built-in MCP or gRPC servers, or behind your own API.',
    know: 'The servers have no authentication, TLS or rate limiting of their own. You provide that boundary.',
  },
  {
    tag: 'commercial_use',
    title: 'Organisation-wide use',
    text: 'One token for a team or a site, carrying the capabilities you need: higher-order qLDPC decoding, streaming, GPU kernels, vendor presets, servers or the FPGA host.',
    know: 'Tokens are verified offline. A token can be bound to a machine, and carries an expiry and a highest major version.',
  },
  {
    tag: 'Evaluation',
    title: 'Evaluation before purchase',
    text: 'A time-limited token for the capabilities you want to test, so that you can measure on your own codes and hardware first.',
    know: 'The 35 core classes need no token at all: start there today.',
  },
];

const CHECKS = [
  { record: 0, label: 'White paper', text: 'What is proved, what is only measured, and the stated limits.' },
  { record: 1, label: 'Release test results', text: '78 pages: every comparison, on the same shots as the reference decoders.' },
  { record: 3, label: 'Provenance and SBOM', text: 'Signed build provenance and the bill of materials of each wheel.' },
];

export default function Commercial() {
  return (
    <>
      <SEO
        title={`Commercial and OEM licensing · QECTOR Mega v${MEGA_VERSION}`}
        description="Using QECTOR Mega v5.0.0 in a business, in a hosted service or inside a product: the kinds of agreement, the records to review first, and what to send to admin@qector.store."
      />

      <PageHero
        narrow
        eyebrow="Enterprise and OEM"
        title="Put the engine inside your product, under written terms."
        lead={
          <>
            For hardware vendors, laboratories and platforms that embed QECTOR Mega v{MEGA_VERSION}, offer it to their
            own users, or deploy it across a site. Each agreement is scoped by email with the author and delivered as a
            signed token that is verified offline.
          </>
        }
        actions={
          <>
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={16} aria-hidden="true" />
              Email {MEGA_LINKS.email}
            </a>
            <CopyTextButton text={MEGA_LINKS.email} />
            <Link to="/pricing" className="btn-outline text-sm">
              All capabilities
            </Link>
          </>
        }
        facts={[
          { label: 'C ABI', value: '32 symbols, frozen across 5.x' },
          { label: 'Tokens', value: 'Signed, verified offline' },
          { label: 'Telemetry', value: 'None' },
          { label: 'Prices', value: 'On request, by scope' },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="commercial-tracks">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="commercial-tracks"
            index="01"
            eyebrow="What can be licensed"
            heading="Four kinds of agreement."
            description="Each one names the right it grants and one thing to plan for."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRACKS.map((track) => (
              <div key={track.title} className="concept">
                <span className="concept__name">{track.tag}</span>
                <h3>{track.title}</h3>
                <p>{track.text}</p>
                <span className="concept__how">{track.know}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="commercial-check">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="commercial-check"
            index="02"
            eyebrow="Due diligence"
            heading="Three public records to review first."
            description="Everything a procurement or security review needs to read is archived with a permanent DOI."
          />
          <ul className="verify-list verify-list--wide">
            {CHECKS.map((item) => {
              const record = MEGA_ZENODO_RECORDS[item.record];
              return (
                <li key={item.label}>
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="tile">
                    <span className="verify-list__text">
                      <strong>{item.label}</strong>
                      <span>{item.text}</span>
                      <code>doi:{record.doi}</code>
                    </span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/security" className="btn-outline text-sm">
              Security and provenance
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/evidence" className="btn-outline text-sm">
              All measurements
            </Link>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="commercial-start">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="commercial-start"
            index="03"
            eyebrow="Start"
            heading="Four things to put in the first email."
            description="With these, the reply can state the scope and the terms directly."
          />
          <div className="tier tier--free max-w-3xl">
            <ul className="tier__list">
              {INQUIRY_CHECKLIST.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="tier__actions">
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Open a pre-filled email
              </a>
              <a href={MEGA_LINKS.callMailto} className="btn-outline text-sm">
                Ask for a call
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
