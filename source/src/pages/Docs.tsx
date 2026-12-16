import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import {
  CLAUDE_PLUGIN_RELEASE,
  MEGA_LINKS,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
  WORKBENCH_RELEASES,
} from '../lib/releases';
import { ArrowRight, ExternalLink } from 'lucide-react';

// The guides, grouped by the question they answer.
const GUIDES = [
  {
    to: '/how-it-works',
    tag: 'Understand',
    title: 'How the engine works',
    text: 'The gate that checks every answer, the decoder families and what is proved about each, the typed errors and a glossary.',
  },
  {
    to: '/manual',
    tag: 'Use',
    title: 'User manual',
    text: 'What to pass in and what comes back, each exception with what to do about it, batches, soft output and troubleshooting.',
  },
  {
    to: '/technical-reference',
    tag: 'Look up',
    title: 'Technical reference and API index',
    text: 'Six entry points, the environment variables, and a searchable index of the 159 public names in the wheels.',
  },
  {
    to: '/use-cases',
    tag: 'Decide',
    title: 'Use cases',
    text: 'Six jobs, the decoder to start with for each, the measured result and one limit to know first.',
  },
  {
    to: '/mcp-server',
    tag: 'Integrate',
    title: 'MCP and gRPC servers',
    text: 'How to start the built-in servers, which of the 13 tools answer without a licence, and what to know before exposing one.',
  },
  {
    to: '/evidence',
    tag: 'Verify',
    title: 'Evidence and reports',
    text: 'The measurements with their sources, the five archived records, and what was not tested.',
  },
];

const ELSEWHERE = [
  { href: MEGA_LINKS.pypiRelease, title: `qector-mega ${MEGA_VERSION} on PyPI`, text: 'The seven wheels that pip installs.' },
  { href: MEGA_LINKS.githubRelease, title: `Release v${MEGA_VERSION} on GitHub`, text: 'The same wheels with SHA256SUMS.' },
  { href: MEGA_LINKS.githubRepo, title: 'The qector-mega repository', text: 'Release notes, example scripts and issues.' },
  { href: MEGA_LINKS.githubDiscussion, title: 'Public discussion', text: 'Questions and answers anyone can read.' },
];

const LEGACY = [
  {
    to: '/claude-plugin',
    title: `QECTOR Claude plugin ${CLAUDE_PLUGIN_RELEASE.version}`,
    text: 'A plugin for Claude Code and Claude Desktop. It runs qector-decoder-v3 1.0.1, not QECTOR Mega.',
  },
  {
    to: '/workbench',
    title: `QECTOR Workbench ${WORKBENCH_RELEASES.windows.version}`,
    text: 'A desktop application for Windows and Linux. It bundles qector-decoder-v3 1.0.0, not QECTOR Mega.',
  },
];

// The shortest path from nothing installed to a decoded syndrome.
const START_HERE = [
  { to: '/installer', title: 'Install the wheel', text: 'One pip command on Linux, Windows or macOS. No compiler and no licence key.', go: 'Installation' },
  { to: '/getting-started', title: 'Decode your first syndrome', text: 'Five runnable steps, each shown with the output it printed.', go: 'Getting started' },
  { to: '/how-it-works', title: 'Understand the rule', text: 'What the gate checks, how to choose a decoder, and what is not promised.', go: 'How it works' },
];

export default function Docs() {
  return (
    <>
      <SEO
        title={`Documentation · QECTOR Mega v${MEGA_VERSION}`}
        description={`Install QECTOR Mega v${MEGA_VERSION}, run your first quantum error correction example and explore the Python API, decoder guides and release reports.`}
      />

      <PageHero
        narrow
        eyebrow="Documentation"
        title={`QECTOR Mega v${MEGA_VERSION} documentation`}
        lead={
          <>
            Everything for <code className="font-mono text-cyan-200">qector-mega {MEGA_VERSION}</code> in one place:
            a 15-minute tutorial, a plain-language explanation of how the engine works, the manual, the API index and
            the archived reports.
          </>
        }
      />

      <section className="section-padding pb-12" aria-labelledby="docs-start">
        <div className="max-w-6xl mx-auto">
          <h2 id="docs-start" className="sr-only">
            Start here
          </h2>
          <ol className="steps3">
            {START_HERE.map((step, index) => (
              <li key={step.to}>
                <Link to={step.to}>
                  <span className="steps3__n">{index + 1}</span>
                  <span className="steps3__title">{step.title}</span>
                  <span className="steps3__text">{step.text}</span>
                  <span className="steps3__go">
                    {step.go} <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 01 · Guides */}
      <section className="section-feature section-padding" aria-labelledby="docs-guides">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="docs-guides"
            index="01"
            eyebrow="Guides"
            heading="Six guides, by the question they answer."
            description="Each one is a single page you can read from top to bottom or search."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GUIDES.map((guide) => (
              <Link key={guide.to} to={guide.to} className="concept concept--link">
                <span className="concept__name">{guide.tag}</span>
                <h3>{guide.title}</h3>
                <p>{guide.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Published documents */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="docs-records">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="docs-records"
            index="02"
            eyebrow="Published documents"
            heading="The PDFs and archives behind these pages."
            description={
              <>
                Five records on Zenodo, each with a permanent DOI. The manual was written before the Windows and macOS
                wheels existed, so it describes the Linux builds only. All five are in the{' '}
                <a className="link-accent" href={MEGA_LINKS.zenodoCommunity} target="_blank" rel="noopener noreferrer">
                  QECTOR research archive
                </a>
                .
              </>
            }
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label={`Published documents for QECTOR Mega ${MEGA_VERSION}`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Record</th>
                  <th scope="col">What it contains</th>
                  <th scope="col">DOI</th>
                </tr>
              </thead>
              <tbody>
                {MEGA_ZENODO_RECORDS.map((record) => (
                  <tr key={record.doi}>
                    <th scope="row">{record.title}</th>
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
          <p className="mt-4 text-sm text-slate-400">
            Every release link in one file:{' '}
            <a className="link-accent" href="/release-links.csv" download>
              release-links.csv
            </a>
            .
          </p>
        </div>
      </section>

      {/* 03 · Elsewhere */}
      <section className="section-feature section-padding" aria-labelledby="docs-elsewhere">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="docs-elsewhere"
            index="03"
            eyebrow="Elsewhere"
            heading="Where the release lives outside this site."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ELSEWHERE.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="concept concept--link">
                <span className="concept__name">
                  External <ExternalLink size={12} className="inline" aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Earlier tools */}
      <section className="section-feature section-padding pb-20 border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="docs-legacy" data-nosnippet="">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="docs-legacy"
            index="04"
            eyebrow="Earlier tools"
            heading="Two companion tools that still run the v3 decoder."
            description={
              <>
                They were built for the earlier <code className="font-mono text-cyan-200">qector-decoder-v3</code> package
                and have not been moved to QECTOR Mega. To use version {MEGA_VERSION} from an AI assistant, see the{' '}
                <Link to="/mcp-server" className="link-accent">
                  built-in MCP server
                </Link>
                .
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEGACY.map((item) => (
              <Link key={item.to} to={item.to} className="concept concept--link">
                <span className="badge-legacy self-start">v3</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href={MEGA_LINKS.legacyGithub} target="_blank" rel="noopener noreferrer" className="link-accent">
              v3 repository
            </a>
            <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
              v3 on PyPI
            </a>
            <a href={MEGA_LINKS.proofRepo} target="_blank" rel="noopener noreferrer" className="link-accent">
              v3 proof suite
            </a>
            <a href="https://doi.org/10.5281/zenodo.21941046" target="_blank" rel="noopener noreferrer" className="link-accent">
              v3 manual
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
