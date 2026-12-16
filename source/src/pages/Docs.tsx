import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import {
  CLAUDE_PLUGIN_RELEASE,
  MEGA_LINKS,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
  WORKBENCH_RELEASES,
} from '../lib/releases';
import { ArrowRight, BookOpen, Code2, Cpu, Download, ExternalLink, FileText, ShieldCheck, Terminal } from 'lucide-react';

const PRIMARY_DOCS = [
  {
    to: '/getting-started',
    icon: Terminal,
    title: 'Getting Started (15 min)',
    badge: `v${MEGA_VERSION}`,
    desc: 'Hands-on walkthrough in qector_mega: SparseBlossom, Stim DemDecoder, Gross-code BP-OSD/LSD, and Sinter.',
  },
  {
    to: '/installer',
    icon: Download,
    title: 'Installation & SHA256SUMS',
    badge: `v${MEGA_VERSION}`,
    desc: 'Install qector-mega==5.0.0 on Linux, Windows, and macOS with complete SHA-256 verification tables.',
  },
  {
    to: '/manual',
    icon: BookOpen,
    title: 'User Manual Companion',
    badge: '52 pp. PDF',
    desc: 'Decoders, typed NativeError exceptions, uint8 input contract, and offline QM4 activation (DOI 25175013).',
  },
  {
    to: '/technical-reference',
    icon: Code2,
    title: 'Technical Reference & API Index',
    badge: '159 Symbols',
    desc: 'Complete searchable index of all 65 classes, 11 exceptions, 81 functions, and 2 submodules from v5.0.0 stubs.',
  },
  {
    to: '/evidence',
    icon: ShieldCheck,
    title: 'Evidence & Test Reports',
    badge: '5 DOIs',
    desc: 'Five-record Zenodo corpus, 78-page r6 Release Test Results Report, and verified parity tables.',
  },
  {
    to: '/mcp-server',
    icon: Cpu,
    title: 'Built-In MCP & gRPC Servers',
    badge: `v${MEGA_VERSION}`,
    desc: 'Native 13-tool MCP stdio server (run_mcp_server) and gRPC decode server shipped inside qector_mega.',
  },
];

const COMPANION_V3_DOCS = [
  {
    to: '/claude-plugin',
    title: `QECTOR Claude Plugin (v${CLAUDE_PLUGIN_RELEASE.version})`,
    badge: 'Targets Legacy v3',
    desc: 'Plugin v2.0.1 and v2.0.2 use qector-decoder-v3 1.0.1. The secure MCP server offers 12 tools by default.',
  },
  {
    to: '/workbench',
    title: `QECTOR Workbench GUI (v${WORKBENCH_RELEASES.windows.version})`,
    badge: 'Targets Legacy v3',
    desc: 'Windows & Linux portable desktop GUI with 85-tool MCP server and bundled qector-decoder-v3 1.0.0 backend.',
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
        title={`Documentation Hub · QECTOR Mega v${MEGA_VERSION}`}
        description="Official documentation hub for QECTOR Mega v5.0.0: installation, User Manual (DOI 25175013), White Paper (DOI 25178874), 78-page Test Report (DOI 25176184), and 159-symbol API index."
      />

      <PageHero
        narrow
        eyebrow="Documentation"
        title="Install it, understand it, look things up."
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

      <section className="section-padding pb-20">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Primary v5.0.0 Docs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PRIMARY_DOCS.filter((doc) => !START_HERE.some((step) => step.to === doc.to)).map((doc) => {
              const Icon = doc.icon;
              return (
                <Link key={doc.to} to={doc.to} className="card-surface group flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Icon size={20} className="text-cyan-300" aria-hidden="true" />
                      <span className="badge-v5">{doc.badge}</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 mb-2">{doc.title}</h2>
                    <p className="text-sm text-slate-400 leading-relaxed">{doc.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1">
                    Open guide <ArrowRight size={14} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Zenodo v5.0.0 PDFs */}
          <div className="card-surface">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
              <FileText size={15} aria-hidden="true" />
              Authoritative Zenodo Publications (v{MEGA_VERSION})
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Official PDFs &amp; Provenance Archives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MEGA_ZENODO_RECORDS.map((r) => (
                <a
                  key={r.doi}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-slate-100 text-sm">{r.title}</span>
                      <ExternalLink size={13} className="text-slate-400 shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{r.scope}</p>
                  </div>
                  <div className="font-mono text-[11px] text-cyan-300 mt-2">doi:{r.doi}</div>
                </a>
              ))}
            </div>
          </div>

          {/* External Resources */}
          <div className="card-surface">
            <h2 className="text-2xl font-bold text-slate-100 mb-4">External Resources &amp; Distribution</h2>
            <p className="text-sm text-slate-300 mb-5">
              The December 13 manual documents the original Linux builds. The December 15 release adds portable wheels for
              Windows and Apple silicon. Find all five records in the <a className="link-accent" href={MEGA_LINKS.zenodoCommunity} target="_blank" rel="noopener noreferrer">QECTOR Research Archive</a>
              {' '}or <a className="link-accent" href="/release-links.csv" download>download the release links (CSV)</a>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
              <a
                href={MEGA_LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="tile"
              >
                <div className="font-semibold text-slate-100 mb-1">GitHub · qector-mega</div>
                <div className="text-xs text-slate-400">Primary v5.0.0 repo &amp; scripts</div>
              </a>
              <a
                href={MEGA_LINKS.githubRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="tile"
              >
                <div className="font-semibold text-slate-100 mb-1">Release v{MEGA_VERSION}</div>
                <div className="text-xs text-slate-400">7 cross-platform wheels &amp; SHA256SUMS</div>
              </a>
              <a
                href={MEGA_LINKS.githubDiscussion}
                target="_blank"
                rel="noopener noreferrer"
                className="tile"
              >
                <div className="font-semibold text-slate-100 mb-1">Launch Discussion #1</div>
                <div className="text-xs text-slate-400">Community thread &amp; Q&amp;A</div>
              </a>
              <a
                href={MEGA_LINKS.pypiRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="tile"
              >
                <div className="font-semibold text-slate-100 mb-1">PyPI · qector-mega {MEGA_VERSION}</div>
                <div className="text-xs text-slate-400">Direct v5.0.0 wheel distribution</div>
              </a>
            </div>
          </div>

          {/* Companion & Legacy v3 Tools */}
          <div className="card-surface border-gold-400/20">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-xl font-bold text-slate-100">Companion Tools &amp; Legacy v3 Documentation</h2>
              <span className="badge-legacy">v3 Ecosystem</span>
            </div>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              The companion desktop GUI and Claude Code plugin currently target the legacy{' '}
              <code className="text-slate-300">qector-decoder-v3</code> (1.0.x) runtime. For native v{MEGA_VERSION} MCP
              integration, see <Link to="/mcp-server" className="link-accent">/mcp-server/</Link>.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              {COMPANION_V3_DOCS.map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  className="tile hover:!border-gold-400/40"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-slate-100 text-sm">{c.title}</span>
                    <span className="badge-legacy">{c.badge}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <a href={MEGA_LINKS.legacyGithub} target="_blank" rel="noopener noreferrer" className="link-accent">
                Legacy Repo (qector-decoder v3) →
              </a>
              <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
                Legacy PyPI (qector-decoder-v3) →
              </a>
              <a href={MEGA_LINKS.proofRepo} target="_blank" rel="noopener noreferrer" className="link-accent">
                Proof Suite (qector-proof · v3 baseline) →
              </a>
              <a
                href="https://doi.org/10.5281/zenodo.21941046"
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent"
              >
                Legacy v3 Manual (DOI 21941046) →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
