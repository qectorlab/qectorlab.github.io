import { Link } from 'react-router-dom';
import { AlertTriangle, Download, ExternalLink } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { MEGA_VERSION, WORKBENCH_RELEASES } from '../lib/releases';

const CODE_FAMILIES = [
  'repetition',
  'ring',
  'rotated_surface',
  'unrotated_surface',
  'toric',
  'heavy_hex',
  'hypergraph_product',
  'bicycle',
  'bivariate_bicycle',
  'color_code',
];

const WORKSPACES = [
  ['Code Explorer', 'Build a code from one of ten families and inspect its checks.'],
  ['Decoder Lab', 'Decode a syndrome with a chosen decoder and see the correction.'],
  ['Benchmark', 'Measure throughput and logical error rate on your machine.'],
  ['Batch and Streaming', 'Decode many shots, or rounds as they arrive.'],
  ['Hardware and Diagnostics', 'See what the host offers and check the installation.'],
  ['Console', 'Run commands directly; the Linux build adds a history.'],
];

const DOWNLOADS = [
  { label: 'Windows x64', release: WORKBENCH_RELEASES.windows },
  { label: 'Linux x64', release: WORKBENCH_RELEASES.linux },
];

export default function Workbench() {
  const version = WORKBENCH_RELEASES.windows.version;
  return (
    <>
      <SEO
        title="QECTOR Workbench GUI (v1.0.7 · Targets Legacy v3) · QECTOR"
        description="QECTOR Workbench v1.0.7 portable desktop GUI for Windows x64 and Linux x64 with an 85-tool MCP server and bundled qector-decoder-v3 1.0.0 backend."
      />

      <PageHero
        narrow
        eyebrow="Workbench · legacy v3"
        title="A desktop application for exploring decoders."
        lead={
          <>
            QECTOR Workbench {version} is a free, portable program for Windows and Linux: one file, nothing to install.
            It runs on the earlier <code className="font-mono text-cyan-200">qector-decoder-v3</code> engine, not on
            QECTOR Mega.
          </>
        }
        actions={
          <>
            <a href="#workbench-download" className="btn-cyan text-sm">
              <Download size={16} aria-hidden="true" />
              Download {version}
            </a>
            <Link to="/decoder" className="btn-outline text-sm">
              QECTOR Mega v{MEGA_VERSION}
            </Link>
          </>
        }
        facts={[
          { label: 'Version', value: `${version}, released ${WORKBENCH_RELEASES.windows.releaseDate}` },
          { label: 'Platforms', value: 'Windows x64, Linux x64' },
          { label: 'Engine', value: 'qector-decoder-v3 1.0.0' },
          { label: 'MCP mode', value: '85 tools with --mcp' },
        ]}
      />

      <section className="section-padding pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="note">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>This is a legacy tool.</strong> Its decoders, class names and results are those of version 3. For
              the current engine, with 65 decoder classes and its own MCP server, see{' '}
              <Link to="/decoder" className="link-accent">
                QECTOR Mega
              </Link>{' '}
              and the{' '}
              <Link to="/mcp-server" className="link-accent">
                server documentation
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="workbench-download" className="section-feature section-padding scroll-mt-24" aria-labelledby="workbench-download-h">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="workbench-download-h"
            index="01"
            eyebrow="Download"
            heading="One portable file per platform."
            description="Compare the SHA-256 of the file you downloaded with the digest below before running it."
          />
          <div className="tiers">
            {DOWNLOADS.map(({ label, release }) => (
              <div key={label} className="tier">
                <span className="badge-legacy">{label}</span>
                <h3>{release.artifact}</h3>
                <p>
                  Version {release.version}, released {release.releaseDate}.
                </p>
                <code className="inspector__sig">SHA-256: {release.sha256}</code>
                <div className="tier__actions">
                  <a href={release.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
                    <Download size={15} aria-hidden="true" />
                    Download
                  </a>
                  <a href={release.url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                    Release notes
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="workbench-inside">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="workbench-inside"
            index="02"
            eyebrow="Inside"
            heading="Six workspaces and ten code families."
            description="Started with --mcp, the same program runs without a window as an MCP server over standard input and output."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKSPACES.map(([name, text]) => (
              <div key={name} className="concept">
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <ul className="jump mt-6" aria-label="Code families">
            {CODE_FAMILIES.map((family) => (
              <li key={family}>
                <code className="jump__tag">{family}</code>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
