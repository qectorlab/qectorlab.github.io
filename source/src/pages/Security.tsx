import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { MEGA_LINKS, MEGA_VERSION, MEGA_WHEELS_COUNT, MEGA_ZENODO_RECORDS } from '../lib/releases';

const CONTROLS = [
  {
    tag: 'Network',
    title: 'The library makes no network call',
    text: 'Importing, checking a licence and decoding all run on your machine. Circuits, error models, syndromes and corrections never leave it. The only code that opens a socket is a server you start yourself.',
  },
  {
    tag: 'Licence',
    title: 'Tokens are verified offline',
    text: 'A token is checked inside the compiled core against an embedded Ed25519 public key. There is no licence server to reach and none that could be unavailable.',
  },
  {
    tag: 'Supply chain',
    title: 'Every wheel can be checked',
    text: `All ${MEGA_WHEELS_COUNT} wheels have published SHA-256 digests and a CycloneDX bill of materials: 301 Rust crates in the Linux wheels, 203 in the Windows and macOS ones.`,
  },
];

const SERVER_RULES = [
  'The MCP server speaks over standard input and output to the program that started it.',
  'The gRPC server binds to the loopback address unless QECTOR_GRPC_INSECURE_BIND=1 is set.',
  'Neither server has authentication, TLS or rate limiting of its own.',
  'To expose one beyond the local machine, put it behind your own authenticated, encrypted gateway.',
];

export default function Security() {
  return (
    <>
      <SEO
        title={`Security and provenance · QECTOR Mega v${MEGA_VERSION}`}
        description="How to verify what you install: SHA-256 digests for the seven wheels, signed provenance for the Linux builds, offline licence checks, no telemetry, and how to report a vulnerability."
      />

      <PageHero
        narrow
        eyebrow="Security and provenance"
        title="Runs offline. Ships with the means to check it."
        lead={
          <>
            A summary for security and procurement reviews of QECTOR Mega v{MEGA_VERSION}: what the software does on the
            network (nothing), how to verify the files you install, where the servers’ boundary lies, and how to report
            a vulnerability.
          </>
        }
        actions={
          <>
            <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              Provenance and SBOM
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href="#disclosure" className="btn-outline text-sm">
              Report a vulnerability
            </a>
          </>
        }
        facts={[
          { label: 'Telemetry', value: 'None' },
          { label: 'Licence check', value: 'Offline, Ed25519' },
          { label: 'Wheels', value: `${MEGA_WHEELS_COUNT}, each with SHA-256 and SBOM` },
          { label: 'Reports acknowledged', value: 'Within 5 business days' },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="security-controls">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="security-controls"
            index="01"
            eyebrow="By design"
            heading="Three properties of the software."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTROLS.map((control) => (
              <div key={control.title} className="concept">
                <span className="concept__name">{control.tag}</span>
                <h3>{control.title}</h3>
                <p>{control.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="security-verify">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="security-verify"
            index="02"
            eyebrow="Verify"
            heading="Check what you install."
            description="Three checks, from the quickest to the most thorough."
          />
          <ol className="sources">
            <li>
              <span className="sources__n">1</span>
              <div>
                <strong className="sources__title">Compare the SHA-256 of each wheel</strong>
                <p>
                  The digests are in <code>SHA256SUMS</code> on{' '}
                  <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                    GitHub Release v{MEGA_VERSION}
                  </a>{' '}
                  and in the table on the{' '}
                  <Link to="/installer" className="link-accent">
                    installation page
                  </Link>
                  , which can also check a wheel you choose, in your browser.
                </p>
              </div>
            </li>
            <li>
              <span className="sources__n">2</span>
              <div>
                <strong className="sources__title">Read the provenance of the Linux wheels</strong>
                <p>
                  The signed build provenance, the bills of materials and the release signatures of the five Linux
                  wheels are archived at{' '}
                  <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                    doi:{MEGA_ZENODO_RECORDS[3].doi}
                  </a>
                  .
                </p>
              </div>
            </li>
            <li>
              <span className="sources__n">3</span>
              <div>
                <strong className="sources__title">Review the third-party components</strong>
                <p>
                  Every wheel contains <code>THIRD_PARTY_NOTICES.txt</code>, with the copyright and licence text of each
                  open-source Rust crate compiled into it.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="security-servers">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="security-servers"
            index="03"
            eyebrow="Servers"
            heading="The MCP and gRPC servers are for local use."
            description="They are the only parts of the package that accept requests. Review this boundary before any deployment."
          />
          <div className="limits">
            <h3>What to know before exposing a server</h3>
            <ul>
              {SERVER_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/mcp-server" className="btn-outline text-sm">
              Server documentation
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="security-site">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="security-site"
            index="04"
            eyebrow="This website"
            heading="A static site with a strict content policy."
          />
          <div className="limits">
            <h3>How qector.store is served</h3>
            <ul>
              <li>Static pages: no accounts, no payment forms and no advertising scripts.</li>
              <li>Page statistics are aggregate and cookieless (Cloudflare Web Analytics). The <Link to="/privacy" className="link-accent">privacy policy</Link> has the details.</li>
              <li>A Content Security Policy that allows only the site’s own scripts, two inline scripts identified by SHA-256 hash, and that analytics script. Fonts are self-hosted.</li>
              <li>HSTS with preload, and <code>X-Frame-Options: DENY</code>.</li>
              <li>A script audits the production headers against this policy.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="disclosure" className="section-feature section-padding scroll-mt-24" aria-labelledby="security-disclosure">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="security-disclosure"
            index="05"
            eyebrow="Disclosure"
            heading="Reporting a vulnerability."
            description={
              <>
                For issues in <code className="text-cyan-200">qector_mega</code>, the legacy v3 packages or this website.
                The same address is published in{' '}
                <a href="/.well-known/security.txt" className="link-accent">
                  security.txt
                </a>
                .
              </>
            }
          />
          <div className="tier tier--free max-w-3xl">
            <ul className="limits-list limits-list--yes">
              <li>
                Write to <strong>{MEGA_LINKS.email}</strong> with the subject <code>[SECURITY] QECTOR disclosure</code>.
              </li>
              <li>Say what is affected, how to reproduce it, and what an attacker could gain.</li>
              <li>Reports are acknowledged within five business days.</li>
            </ul>
            <div className="tier__actions">
              <a href="mailto:admin@qector.store?subject=%5BSECURITY%5D%20QECTOR%20disclosure" className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                Open a security report
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
