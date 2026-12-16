import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, ExternalLink, Mail } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CodeBlock from '../components/CodeBlock';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

const START_SNIPPET = `pip install ${MEGA_INSTALL_SPEC}

# The MCP server: JSON-RPC 2.0, one message per line, on standard input and output
python -c "import qector_mega as qm; qm.run_mcp_server()"`;

const CLIENT_CONFIG = `{
  "mcpServers": {
    "qector-mega": {
      "command": "python",
      "args": ["-c", "import qector_mega as qm; qm.run_mcp_server()"]
    }
  }
}`;

const CLIENT_CODE = `import json
import subprocess
import sys

server = subprocess.Popen(
    [sys.executable, "-c", "import qector_mega; qector_mega.run_mcp_server()"],
    stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)

def call(request_id, method, params):
    # One JSON-RPC 2.0 message per line; wait for each answer before the next.
    server.stdin.write(json.dumps(
        {"jsonrpc": "2.0", "id": request_id, "method": method, "params": params}) + "\n")
    server.stdin.flush()
    return json.loads(server.stdout.readline())

hello = call(1, "initialize", {"protocolVersion": "2024-11-05", "capabilities": {},
                               "clientInfo": {"name": "example", "version": "1"}})
print("server:", hello["result"]["serverInfo"])

tools = call(2, "tools/list", {})["result"]["tools"]
print("tools:", len(tools))

answer = call(3, "tools/call", {"name": "recommend_decoder", "arguments": {
    "code_family": "surface", "distance": 7, "priority": "accuracy"}})
print("recommend_decoder:", json.loads(answer["result"]["content"][0]["text"])["decoder_type"])

decode = call(4, "tools/call", {"name": "decode_syndrome", "arguments": {
    "check_to_qubits": [[0, 1], [1, 2], [2, 3], [3, 4]], "n_qubits": 5,
    "syndrome": [0, 1, 1, 0], "decoder_type": "unionfind"}})
print("decode_syndrome:", decode["error"]["message"] if "error" in decode else "ok")
server.terminate()`;

// What mcp_client.py printed with the 5.0.0 wheel and no licence key.
const CLIENT_OUTPUT = `server: {'name': 'qector_mega', 'version': '5.0.0'}
tools: 13
recommend_decoder: sparseblossom
decode_syndrome: backend unavailable: license: capability 'servers' is not included in the community licence`;

const GRPC_SNIPPET = `import qector_mega as qm

# Linux wheels, with the 'servers' capability. Binds to loopback.
handle = qm.start_grpc_server("127.0.0.1", 50051)
# ... serve Decode, BatchDecode, StreamDecode and Health ...
handle.stop()

# Or block the current thread:
# qm.run_grpc_server("127.0.0.1", 50051)`;

// The 13 tools of the MCP server (user manual, Part I § 11).
const TOOLS = [
  ['decode_syndrome, batch_decode', 'Decode with a named family: unionfind, fastunionfind, blossom, sparseblossom, bposd, bplsd, relaybp, beliefmatching, cascade, lookuptable, streaming or auto.', 'servers'],
  ['decode_hyperedge', 'Decode a code in which a qubit sits in more than two checks.', 'servers'],
  ['decode_syndrome_blossom, batch_decode_blossom, decode_syndrome_cascade', 'Shortcuts for one fixed family.', 'servers'],
  ['benchmark_decoder, run_ler_benchmark', 'Throughput of one family on your checks; a logical-error-rate run across distances.', 'servers'],
  ['recommend_decoder', 'Suggest a family for a code and a priority.', 'none'],
  ['get_decoder_info, get_backend_health, get_server_env, clear_decoder_cache', 'Version and families, the probe report, the effective environment, cache control.', 'none'],
];

const BOUNDARY = [
  'Both servers are for local, controlled use. They have no authentication, no TLS and no rate limiting of their own.',
  'The gRPC server refuses a non-loopback address unless QECTOR_GRPC_INSECURE_BIND=1 is set. Do not set it on a machine reachable from an untrusted network.',
  'Requests are validated (syndrome lengths, decoder names, sizes) and answered with an error object, never a crash.',
  'Send one MCP request, read its response, then send the next: a full queue answers “Server is busy”.',
];

export default function McpServer() {
  return (
    <>
      <SEO
        title={`MCP and gRPC servers · QECTOR Mega v${MEGA_VERSION}`}
        description="The MCP server with 13 tools and the gRPC service built into QECTOR Mega v5.0.0: how to start them, which tools answer without a licence, and what to know before exposing one."
      />

      <PageHero
        narrow
        eyebrow="MCP and gRPC servers"
        title="Two servers inside the package, for local use."
        lead={
          <>
            QECTOR Mega v{MEGA_VERSION} includes a Model Context Protocol server with 13 tools in every wheel, and a gRPC
            decode service in the Linux wheels. Without a licence the servers start and answer the information tools;
            decoding through them needs the <code className="font-mono text-cyan-200">servers</code> capability.
          </>
        }
        actions={
          <>
            <a href="#mcp-start" className="btn-cyan text-sm">
              Start the MCP server
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.licensingMailto} className="btn-outline text-sm">
              <Mail size={15} aria-hidden="true" />
              Ask for the servers capability
            </a>
          </>
        }
        facts={[
          { label: 'MCP', value: '13 tools, standard input and output' },
          { label: 'gRPC', value: 'Decode, BatchDecode, StreamDecode, Health' },
          { label: 'Decoding needs', value: 'The servers capability' },
          { label: 'Security', value: 'No authentication or TLS of their own' },
        ]}
      />

      <section id="mcp-start" className="section-feature section-padding scroll-mt-24" aria-labelledby="mcp-start-h">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="mcp-start-h"
            index="01"
            eyebrow="MCP server"
            heading="Start it with one line of Python."
            description="There is no separate program to install. An MCP client starts the Python process and talks to it over standard input and output."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={START_SNIPPET} language="bash" filename="start_mcp.sh" />
            <CodeBlock code={CLIENT_CONFIG} language="json" filename="mcp_client_config.json" />
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="mcp-tools">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="mcp-tools"
            index="02"
            eyebrow="Tools"
            heading="Thirteen tools, five of them without a licence."
            description="The information tools always answer. The decode and benchmark tools are refused with a typed error until a token grants the servers capability."
          />
          <div className="data-table data-table--stack data-table--wide" tabIndex={0} role="region" aria-label="MCP tools">
            <table>
              <thead>
                <tr>
                  <th scope="col">Tool</th>
                  <th scope="col">Purpose</th>
                  <th scope="col">Capability</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map(([names, purpose, capability]) => (
                  <tr key={names}>
                    <th scope="row">
                      <code>{names}</code>
                    </th>
                    <td data-label="Purpose">{purpose}</td>
                    <td data-label="Capability">
                      <span className={capability === 'none' ? 'badge-v5' : 'badge-legacy'}>
                        {capability === 'none' ? 'No key' : capability}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="mcp-client">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="mcp-client"
            index="03"
            eyebrow="Try it"
            heading="A complete client in 30 lines."
            description="It starts the server, lists the tools, asks for a recommendation and attempts a decode. The output below is what it printed with no licence key."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={CLIENT_CODE} language="python" filename="mcp_client.py" />
            <div className="space-y-4">
              <CodeBlock code={CLIENT_OUTPUT} language="text" filename="output" />
              <div className="note">
                <AlertTriangle size={18} aria-hidden="true" />
                <p>
                  <strong>The last line is the licence gate at work.</strong> The decode tool is refused, with the name
                  of the missing capability, instead of returning a result. The server does not exit when its input
                  closes: terminate the process from the client.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="mcp-grpc">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="mcp-grpc"
            index="04"
            eyebrow="gRPC server"
            heading="A decode service for other languages."
            description="The Linux wheels serve the QectorDecoder service: Decode, BatchDecode, StreamDecode and Health. Health answers without a licence; the three decode calls need the servers capability."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={GRPC_SNIPPET} language="python" filename="start_grpc.py" />
            <div className="limits">
              <h3>The security boundary of both servers</h3>
              <ul>
                {BOUNDARY.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Server chapter of the manual
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/security" className="btn-outline text-sm">
              Security and provenance
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding py-14">
        <div className="max-w-6xl mx-auto">
          <div className="limits">
            <h3>
              Looking for the older tools? <span className="badge-legacy ml-2">Legacy v3</span>
            </h3>
            <ul>
              <li>
                The <Link to="/claude-plugin" className="link-accent">Claude plugin</Link> and the{' '}
                <Link to="/workbench" className="link-accent">Workbench</Link> desktop application have their own MCP
                servers. Both run on the archived <code>qector-decoder-v3</code> package, not on QECTOR Mega.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
