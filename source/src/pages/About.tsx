import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { MEGA_LINKS, MEGA_RELEASE_DATE, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

const PRINCIPLES = [
  {
    title: 'Check the answer before returning it',
    text: 'A correction leaves the engine only if it reproduces the syndrome. The check is one gate in the Rust type system, so it holds for every decoder at once.',
  },
  {
    title: 'State the limits with the results',
    text: 'The same documents that report a lower latency than PyMatching also report slower decoder construction, a slow Union-Find on circuit-level models, and testing on a single host.',
  },
  {
    title: 'Closed source, open evidence',
    text: 'The software ships as compiled wheels only. What is public is everything needed to check it: SHA-256 sums, software bills of materials, a signed provenance archive and five records with permanent DOIs.',
  },
  {
    title: 'Nothing leaves your machine',
    text: 'Licence tokens are verified offline. The library opens no network connection unless you start one of its servers, so circuits, error models and syndromes stay where they are.',
  },
];

const CLAIMS = {
  made: [
    'No decoder returned an unfaithful correction in 6.5 million decoded shots.',
    'Sparse blossom fails exactly the shots PyMatching 2.4.0 fails at 98 of 98 test points.',
    'BP-OSD and BP+LSD fail fewer shots than ldpc 2.4.1 in 12 of 12 pairs on the gross code.',
    'CUDA BP-OSD returns the CPU decoder’s corrections on 3.4 million shots, on one Tesla T4.',
  ],
  notMade: [
    'A threshold value, for any decoder.',
    'Behaviour on other CPUs or GPUs than the ones tested.',
    'Independent reproduction: no outside group has repeated the measurements.',
    'A formal verification of the Rust code. The proofs are about the algorithms as described.',
  ],
};

const TIMELINE = [
  {
    date: '2026-12-15',
    tag: `v${MEGA_VERSION}`,
    current: true,
    title: `QECTOR Mega v${MEGA_VERSION} released`,
    text: 'Seven compiled wheels for Linux, Windows and macOS, with SHA256SUMS, software bills of materials and five Zenodo records.',
  },
  {
    date: '2026-12-13',
    tag: 'Build r6',
    current: true,
    title: 'Release test results, 78 pages',
    text: 'The verification of build r6: 6.5 million decoded shots, 98 matching points against PyMatching, the gross code against ldpc, and the GPU checks on a Tesla T4.',
  },
  {
    date: '2026-11-06',
    tag: 'Legacy v3',
    current: false,
    title: 'QECTOR Decoder v3 1.0.1 and Claude plugin 2.0.1',
    text: 'Maintenance release of the earlier product line, with 18 wheels and an air-gapped Claude Code plugin.',
  },
  {
    date: '2026-09-04',
    tag: 'Legacy v3',
    current: false,
    title: 'QECTOR Workbench 1.0.7',
    text: 'A portable desktop application for Windows and Linux, built on the v3 runtime.',
  },
  {
    date: '2026-08-06',
    tag: 'Legacy v3',
    current: false,
    title: 'QECTOR Decoder v3 1.0.0',
    text: 'The first stable release, which introduced the syndrome-faithfulness rule and the practice of archiving every document with a DOI.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title={`About QECTOR Mega v${MEGA_VERSION}`}
        description={`Guillaume Lessard builds QECTOR Mega v${MEGA_VERSION}, a proprietary quantum error correction library for Python and Rust. Explore its design and release history.`}
      />

      <PageHero
        narrow
        eyebrow="About"
        title={`About QECTOR Mega v${MEGA_VERSION}`}
        lead={
          <>
            QECTOR is built by{' '}
            <Link to="/guillaume-lessard" className="link-accent">
              Guillaume Lessard
            </Link>{' '}
            under iD01t Productions, in Longueuil, Québec. The project makes decoders for quantum error correction in Rust
            and Python. QECTOR Mega v{MEGA_VERSION} is distributed as proprietary wheels. It was released on {MEGA_RELEASE_DATE}.
          </>
        }
        actions={
          <>
            <Link to="/guillaume-lessard" className="btn-cyan text-sm">
              Founder profile
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={MEGA_LINKS.licensingMailto} className="btn-outline text-sm">
              <Mail size={15} aria-hidden="true" />
              {MEGA_LINKS.email}
            </a>
          </>
        }
        facts={[
          { label: 'Based in', value: 'Longueuil, Québec, Canada' },
          { label: 'Author', value: 'Guillaume Lessard' },
          { label: 'ORCID', value: '0009-0000-3465-3753' },
          {
            label: 'Current licence',
            value: <Link to="/license/" className="link-accent">Proprietary · QECTOR Mega v{MEGA_VERSION}</Link>,
          },
        ]}
      />

      {/* 01 · Principles */}
      <section className="section-feature section-padding" aria-labelledby="about-principles">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="about-principles"
            index="01"
            eyebrow="How we work"
            heading="Four rules behind the software."
            description="They explain most of what you will find on this site, including the parts that do not flatter the product."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRINCIPLES.map((item, index) => (
              <div key={item.title} className="concept">
                <span className="concept__name">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Claims */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="about-claims">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="about-claims"
            index="02"
            eyebrow="What we claim"
            heading="Four results, and four things we do not claim."
            description={
              <>
                Every figure comes from build r6 on one Intel Xeon host with one NVIDIA Tesla T4, and is archived in the{' '}
                <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                  release test results
                </a>
                .
              </>
            }
          />
          <div className="tiers">
            <div className="tier tier--free">
              <span className="badge-v5">Measured</span>
              <ul className="limits-list limits-list--yes">
                {CLAIMS.made.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="tier">
              <span className="badge-legacy">Not claimed</span>
              <ul className="limits-list">
                {CLAIMS.notMade.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/evidence" className="btn-outline text-sm">
              All measurements and reports
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 · Timeline */}
      <section className="section-feature section-padding" aria-labelledby="about-timeline" data-nosnippet="">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="about-timeline"
            index="03"
            eyebrow="Timeline"
            heading="From Decoder v3 to Mega v5."
            description="QECTOR Decoder v3 is a separate, earlier product line with its own package. Its releases stay archived, and its licences keep their original terms."
          />
          <ol className="timeline">
            {TIMELINE.map((item) => (
              <li key={item.date + item.title}>
                <div className="timeline__when">
                  <time dateTime={item.date}>{item.date}</time>
                  <span className={item.current ? 'badge-v5' : 'badge-legacy'}>{item.tag}</span>
                </div>
                <div className="timeline__what">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/changelog" className="btn-outline text-sm">
              Full changelog
            </Link>
            <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              GitHub <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Bluesky <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
