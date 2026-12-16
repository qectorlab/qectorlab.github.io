import { Link } from 'react-router-dom';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CodeBlock from '../components/CodeBlock';
import { CLAUDE_PLUGIN_RELEASE, MEGA_VERSION } from '../lib/releases';

const INSTALL_CLAUDE = `claude plugin marketplace add GuillaumeLessard/qector-claude-plugin
claude plugin install qector@qector-tools`;

const LOCAL_DIR = `git clone https://github.com/GuillaumeLessard/qector-claude-plugin.git
cd qector-claude-plugin
pip install -r requirements.txt
claude --plugin-dir .`;

const SERVERS = [
  ['qector-secure', 'Default', '12 tools: the eight library tools plus airgap_status, integrity_check, schema_catalog and audit_log_status. Inputs are validated against JSON Schema.'],
  ['qector-library', 'Default', 'The eight stable library tools alone. The same set serves Claude Desktop as qector-desktop-mcp.'],
  ['qector-research', 'Opt-in', '29 provisional tools for methodology, detector error models and evidence.'],
  ['qector-admin', 'Opt-in', 'Three privileged tools. They need QECTOR_ADMIN_ENABLED=1 and confirm=true on each call.'],
];

const AGENTS = [
  ['qec-developer', 'Code integration, API design, performance tuning'],
  ['qec-researcher', 'Paper reproduction and threshold sweeps'],
  ['qec-validator', 'Mathematical verification and proof checking'],
  ['qec-sysadmin', 'Operations, monitoring, incident response'],
  ['qec-hardware-engineer', 'Qubit characterisation and cryogenic systems'],
];

export default function ClaudePlugin() {
  const version = CLAUDE_PLUGIN_RELEASE.version;
  return (
    <>
      <SEO
        title={`QECTOR Claude Plugin (v${CLAUDE_PLUGIN_RELEASE.version} · Targets Legacy v3) · QECTOR`}
        description="Official QECTOR Claude Code and Claude Desktop plugin v2.0.2: air-gapped qector-secure MCP server (12 schema-validated tools), 28 skills, and 5 agents targeting qector-decoder-v3 1.0.1."
      />

      <PageHero
        narrow
        eyebrow="Claude plugin · legacy v3"
        title="Decoding tools inside Claude Code, kept offline."
        lead={
          <>
            The QECTOR plugin {version} adds 28 skills, five agents and a local MCP server to Claude Code and Claude
            Desktop. Its tools make no network call. It runs on the earlier{' '}
            <code className="font-mono text-cyan-200">qector-decoder-v3</code> engine, not on QECTOR Mega.
          </>
        }
        actions={
          <>
            <a href={CLAUDE_PLUGIN_RELEASE.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              Repository
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={CLAUDE_PLUGIN_RELEASE.releasesUrl} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Signed releases and SBOM
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Version', value: `${version}, released ${CLAUDE_PLUGIN_RELEASE.releaseDate}` },
          { label: 'Contents', value: '28 skills, 5 agents' },
          { label: 'Default server', value: 'qector-secure, 12 tools' },
          { label: 'Engine', value: 'qector-decoder-v3 1.0.1' },
        ]}
      />

      <section className="section-padding pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="note">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>This is a legacy tool.</strong> For an MCP server that runs on QECTOR Mega v{MEGA_VERSION}, use the
              one built into the package: 13 tools, started with one line of Python. See the{' '}
              <Link to="/mcp-server" className="link-accent">
                server documentation
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="plugin-install">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="plugin-install"
            index="01"
            eyebrow="Install"
            heading="From the marketplace, or from a local clone."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={INSTALL_CLAUDE} language="bash" filename="install_plugin.sh" />
            <CodeBlock code={LOCAL_DIR} language="bash" filename="local_plugin_dir.sh" />
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="plugin-servers">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="plugin-servers"
            index="02"
            eyebrow="MCP servers"
            heading="Four servers, two of them opt-in."
            description="The default servers expose only stable tools. The research and admin servers must be switched on deliberately."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="MCP servers of the plugin">
            <table>
              <thead>
                <tr>
                  <th scope="col">Server</th>
                  <th scope="col">Enabled</th>
                  <th scope="col">What it offers</th>
                </tr>
              </thead>
              <tbody>
                {SERVERS.map(([name, enabled, text]) => (
                  <tr key={name}>
                    <th scope="row">
                      <code>{name}</code>
                    </th>
                    <td data-label="Enabled">{enabled}</td>
                    <td data-label="What it offers">{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="plugin-agents">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="plugin-agents"
            index="03"
            eyebrow="Agents"
            heading="Five agents, one per role."
            description="Each agent comes with the skills of its role, drawn from the plugin’s 28."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Agents of the plugin">
            <table>
              <thead>
                <tr>
                  <th scope="col">Agent</th>
                  <th scope="col">Used for</th>
                </tr>
              </thead>
              <tbody>
                {AGENTS.map(([name, text]) => (
                  <tr key={name}>
                    <th scope="row">
                      <code>{name}</code>
                    </th>
                    <td data-label="Used for">{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
