import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CodeBlock from '../components/CodeBlock';
import { CLAUDE_PLUGIN_RELEASE, MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { ExternalLink, Info, ShieldCheck } from 'lucide-react';

const INSTALL_CLAUDE = `claude plugin marketplace add GuillaumeLessard/qector-claude-plugin
claude plugin install qector@qector-tools`;

const LOCAL_DIR = `git clone https://github.com/GuillaumeLessard/qector-claude-plugin.git
cd qector-claude-plugin
pip install -r requirements.txt
claude --plugin-dir .`;

const AGENTS = [
  ['qec-developer.md', 'Code integration, API design, performance tuning'],
  ['qec-researcher.md', 'Academic research, paper reproduction, threshold sweeps'],
  ['qec-validator.md', 'Formal mathematical verification and proof checking'],
  ['qec-sysadmin.md', 'Operations, monitoring, incident response'],
  ['qec-hardware-engineer.md', 'Physical qubit characterization, cryogenic systems'],
];

export default function ClaudePlugin() {
  return (
    <>
      <SEO
        title={`QECTOR Claude Plugin (v${CLAUDE_PLUGIN_RELEASE.version} · Targets Legacy v3) · QECTOR`}
        description="Official QECTOR Claude Code and Claude Desktop plugin v2.0.2: air-gapped qector-secure MCP server (12 schema-validated tools), 28 skills, and 5 agents targeting qector-decoder-v3 1.0.1."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="badge-legacy">Targets Legacy v3 (qector-decoder-v3 1.0.1)</span>
            <span className="eyebrow-pill">Plugin v{CLAUDE_PLUGIN_RELEASE.version} · 28 Skills · 5 Agents</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="QECTOR Claude Plugin" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-6">
            Zero-egress Claude Code &amp; Claude Desktop plugin featuring the air-gapped{' '}
            <code className="font-mono text-cyan-200">qector-secure</code> MCP server (12 JSON-Schema-validated tools),
            28 QEC domain skills, 5 specialized agents, SHA-256-pinned dependencies, and signed release archives.
          </p>

          <div className="p-4 rounded-2xl bg-cyan-300/10 border border-cyan-300/30 flex items-start gap-3 text-xs text-slate-200 mb-6">
            <Info size={16} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Version Note:</strong> Claude Plugin v{CLAUDE_PLUGIN_RELEASE.version} currently runs against the
              legacy <code className="text-cyan-200">qector-decoder-v3 1.0.1</code> backend. For native MCP directly on{' '}
              <strong>QECTOR Mega v{MEGA_VERSION}</strong> (13 built-in Rust tools), see{' '}
              <Link to="/mcp-server" className="link-accent">/mcp-server/</Link>. Commercial licensing inquiries go to{' '}
              <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={CLAUDE_PLUGIN_RELEASE.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              GitHub Repository <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={CLAUDE_PLUGIN_RELEASE.releasesUrl} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Signed Releases &amp; SBOM <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Install in Claude Code</h2>
            <CodeBlock code={INSTALL_CLAUDE} language="bash" filename="install_plugin.sh" />
            <CodeBlock code={LOCAL_DIR} language="bash" filename="local_plugin_dir.sh" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-surface space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-cyan-300">
                <ShieldCheck size={15} aria-hidden="true" />
                Four Plugin MCP Servers + Desktop Profile
              </div>
              <h2 className="text-xl font-bold text-slate-100">Air-Gapped MCP Profiles</h2>
              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5 leading-relaxed">
                <li><strong className="text-slate-100">qector-secure (default):</strong> 12 tools (8 stable library tools + airgap_status, integrity_check, schema_catalog, audit_log_status), JSON Schema 2020-12 validated.</li>
                <li><strong className="text-slate-100">qector-library / qector-desktop-mcp:</strong> 8 stable local library tools.</li>
                <li><strong className="text-slate-100">qector-research (opt-in):</strong> 29 provisional methodology/DEM/evidence tools.</li>
                <li><strong className="text-slate-100">qector-admin (opt-in):</strong> 3 privileged tools requiring <code className="text-cyan-200">QECTOR_ADMIN_ENABLED=1</code> + <code className="text-cyan-200">confirm=true</code>.</li>
              </ul>
            </div>

            <div className="card-surface space-y-3">
              <h2 className="text-xl font-bold text-slate-100">5 Specialized Agents &amp; 28 Domain Skills</h2>
              <ul className="space-y-2 text-xs text-slate-300">
                {AGENTS.map(([file, desc]) => (
                  <li key={file} className="pb-2 border-b border-slate-800/70 last:border-0">
                    <span className="font-mono text-cyan-200 font-semibold">{file}</span> · {desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
