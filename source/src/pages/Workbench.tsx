import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION, WORKBENCH_RELEASES } from '../lib/releases';
import { Download, ExternalLink, Info, Monitor } from 'lucide-react';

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

export default function Workbench() {
  return (
    <>
      <SEO
        title="QECTOR Workbench GUI (v1.0.7 · Targets Legacy v3) · QECTOR"
        description="QECTOR Workbench v1.0.7 portable desktop GUI for Windows x64 and Linux x64 with an 85-tool MCP server and bundled qector-decoder-v3 1.0.0 backend."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="badge-legacy">Targets Legacy v3 (qector-decoder-v3 1.0.0)</span>
            <span className="eyebrow-pill">Workbench v{WORKBENCH_RELEASES.windows.version} · Portable GUI + 85-Tool MCP</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="QECTOR Workbench" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-6">
            Free portable desktop application and headless <code className="font-mono text-cyan-200">--mcp</code>{' '}
            server (85 tools, 19 named decoder kinds, 10 quantum code families) for Windows x64 and Linux x64.
          </p>

          <div className="p-4 rounded-2xl bg-cyan-300/10 border border-cyan-300/30 flex items-start gap-3 text-xs text-slate-200 mb-6">
            <Info size={16} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Version Note:</strong> Workbench v{WORKBENCH_RELEASES.windows.version} bundles the legacy{' '}
              <code className="text-cyan-200">qector-decoder-v3 1.0.0</code> backend. For the flagship{' '}
              <strong>QECTOR Mega v{MEGA_VERSION}</strong> Python/Rust engine (65 classes, f64 GPU parity, native
              13-tool MCP &amp; gRPC), see <Link to="/decoder" className="link-accent">/decoder/</Link> and{' '}
              <Link to="/mcp-server" className="link-accent">/mcp-server/</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: 'Windows x64 Portable', rel: WORKBENCH_RELEASES.windows },
              { label: 'Linux x64 Portable', rel: WORKBENCH_RELEASES.linux },
            ].map(({ label, rel }) => (
              <div key={label} className="card-surface space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Monitor size={18} className="text-cyan-300" aria-hidden="true" />
                    {label}
                  </h2>
                  <span className="font-mono text-xs text-cyan-300">v{rel.version}</span>
                </div>
                <p className="text-xs text-slate-400">
                  Released {rel.releaseDate} · Backend: {rel.backend}
                </p>
                <div className="text-xs font-mono text-slate-300 bg-slate-950/80 border border-slate-800 rounded-xl p-3 break-all">
                  <div>{rel.artifact}</div>
                  <div className="text-[11px] text-cyan-300/90 mt-1">SHA-256: {rel.sha256}</div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={rel.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-cyan !py-2 !px-4 text-xs">
                    <Download size={14} aria-hidden="true" />
                    Download
                  </a>
                  <a href={rel.url} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-4 text-xs">
                    Release Notes <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="card-surface space-y-3">
            <h2 className="text-xl font-bold text-slate-100">Workspaces &amp; 10 Code Families</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Includes Code Explorer, Decoder Lab, Benchmark, Batch &amp; Streaming, Hardware, Diagnostics,
              Documentation, Lab &amp; Personal Info, and Console (Linux adds History). Launch headless MCP mode via{' '}
              <code className="text-cyan-200">--mcp</code> (stdio JSON-RPC 2.0, protocol 2024-11-05).
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {CODE_FAMILIES.map((f) => (
                <span key={f} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-800 text-cyan-200">
                  {f}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Commercial inquiries for QECTOR Mega v{MEGA_VERSION}:{' '}
              <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
