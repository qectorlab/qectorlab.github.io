import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CodeBlock from '../components/CodeBlock';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { Cpu, Mail, Server, ShieldCheck } from 'lucide-react';

const MCP_SNIPPET = `# Install QECTOR Mega v${MEGA_VERSION}
pip install ${MEGA_INSTALL_SPEC}

# Launch the built-in 13-tool native Rust MCP stdio server
python -c "import qector_mega as qm; qm.run_mcp_server()"`;

const GRPC_SNIPPET = `# Launch the native gRPC decode server (Linux full wheel; requires 'servers' capability)
import qector_mega as qm

handle = qm.start_grpc_server("127.0.0.1", 50051)
# Or blocking: qm.run_grpc_server("127.0.0.1", 50051)`;

const CLIENT_CONFIG = `{
  "mcpServers": {
    "qector-mega": {
      "command": "python",
      "args": ["-c", "import qector_mega as qm; qm.run_mcp_server()"]
    }
  }
}`;

export default function McpServer() {
  return (
    <>
      <SEO
        title={`MCP & gRPC Servers · QECTOR Mega v${MEGA_VERSION}`}
        description="Built-in 13-tool native MCP stdio server (run_mcp_server) and gRPC decode server inside QECTOR Mega v5.0.0, plus legacy v3 Claude Plugin and Workbench server references."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">Built into qector_mega v{MEGA_VERSION} · Local Stdio &amp; gRPC</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Native MCP & gRPC Servers" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> ships a native 13-tool Model Context
            Protocol (MCP) stdio server across Linux, macOS, and Windows wheels, plus a native gRPC decode service in the
            Linux <code className="font-mono text-cyan-200">--features full</code> wheels.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="card-surface">
              <Cpu size={20} className="text-cyan-300 mb-3" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-100 mb-2">13 Native MCP Tools</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Compiled directly inside <code className="text-cyan-200">qector_mega</code> and launched with{' '}
                <code className="text-cyan-200">run_mcp_server()</code> over local stdio JSON-RPC, zero data egress.
              </p>
            </div>
            <div className="card-surface">
              <Server size={20} className="text-cyan-300 mb-3" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-100 mb-2">Native gRPC Service</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Non-blocking <code className="text-cyan-200">start_grpc_server(host, port)</code> and blocking{' '}
                <code className="text-cyan-200">run_grpc_server(host, port)</code> for multi-language pipelines.
              </p>
            </div>
            <div className="card-surface">
              <ShieldCheck size={20} className="text-gold-300 mb-3" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-100 mb-2">Capability &amp; Hardening Gate</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Server decode calls require the offline <code className="text-gold-300">servers</code> capability in your{' '}
                <code className="text-gold-300">QM4..</code> token. Place network gRPC behind TLS and auth before
                exposing beyond localhost.
              </p>
            </div>
          </div>

          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Quickstart: Native MCP Stdio Server</h2>
            <CodeBlock code={MCP_SNIPPET} language="bash" filename="start_mcp.sh" />
            <CodeBlock code={CLIENT_CONFIG} language="json" filename="mcp_client_config.json" />
          </div>

          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Quickstart: Native gRPC Server</h2>
            <CodeBlock code={GRPC_SNIPPET} language="python" filename="start_grpc.py" />
            <div className="flex flex-wrap gap-4 text-xs pt-2">
              <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                User Manual server chapter (DOI {MEGA_ZENODO_RECORDS[2].doi}) →
              </a>
              <a href={MEGA_LINKS.licensingMailto} className="link-accent inline-flex items-center gap-1">
                <Mail size={12} aria-hidden="true" /> Request servers capability token
              </a>
            </div>
          </div>

          <div className="card-surface border-gold-400/20 space-y-2 text-sm text-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-100">Legacy v3 MCP Companions</h2>
              <span className="badge-legacy">Targets Legacy v3</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The standalone <Link to="/claude-plugin" className="link-accent">Claude Plugin v2.0.2</Link> (12-tool
              air-gapped <code className="text-slate-300">qector-secure</code> server) and{' '}
              <Link to="/workbench" className="link-accent">Workbench v1.0.7</Link> (85-tool desktop MCP server) target
              the archived <code className="text-slate-300">qector-decoder-v3</code> runtime.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
