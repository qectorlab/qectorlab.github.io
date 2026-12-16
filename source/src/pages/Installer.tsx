import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CodeBlock from '../components/CodeBlock';
import WheelCheck from '../components/WheelCheck';
import {
  LEGACY_V3_INSTALL_SPEC,
  LEGACY_V3_VERSION,
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_PYTHON_RANGE,
  MEGA_VERSION,
  MEGA_WHEELS,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { ArrowRight, Download, ExternalLink, Plus } from 'lucide-react';

const INSTALL_CODE = `# Install the prebuilt QECTOR Mega v${MEGA_VERSION} wheel from PyPI (Linux, Windows, macOS).
# "python -m pip" installs into the interpreter you are about to use.
python -m pip install ${MEGA_INSTALL_SPEC}

# Or, in an environment managed by uv:
uv pip install ${MEGA_INSTALL_SPEC}

# Optional ecosystem tools for circuits, Sinter sweeps, and Qiskit
python -m pip install stim sinter qiskit`;

const PLATFORMS = [
  {
    name: 'Linux x86_64',
    requires: 'glibc 2.35 or newer · CPython 3.9 to 3.13',
    build: 'Full build: CPU decoders, CUDA, OpenCL, MCP, gRPC, FPGA host',
    wheels: '5 wheels, one per CPython version',
  },
  {
    name: 'Windows x64',
    requires: 'CPython 3.9 or newer (abi3)',
    build: 'Portable CPU build: decoders, Sinter and Qiskit adapters, MCP',
    wheels: '1 wheel',
  },
  {
    name: 'macOS 11+ on Apple silicon',
    requires: 'CPython 3.9 or newer (abi3)',
    build: 'Portable CPU build: decoders, Sinter and Qiskit adapters, MCP',
    wheels: '1 wheel',
  },
];

const DIAGNOSE_CODE = `python --version                 # Linux needs CPython 3.9 to 3.13
python -m pip --version          # the path must be inside your environment
ldd --version | head -n 1        # Linux: glibc 2.35 or newer`;

const FIX_CODE = `# Environment created by uv (it has no pip of its own):
uv venv --python 3.13
uv pip install ${MEGA_INSTALL_SPEC}

# Or a standard environment on a supported interpreter:
python3.13 -m venv .venv
source .venv/bin/activate
python -m pip install ${MEGA_INSTALL_SPEC}`;

const TROUBLESHOOTING = [
  {
    id: 'no-matching-distribution',
    q: '“No matching distribution found for qector-mega” (from versions: none)',
    a: (
      <>
        <p>
          The package is on PyPI, but none of the {MEGA_WHEELS_COUNT} wheels fits the interpreter that{' '}
          <code className="text-cyan-200">pip</code> is running for. There is no source distribution to fall back on.
          The usual causes:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-slate-100">Python 3.14 on Linux.</strong> The Linux wheels cover CPython{' '}
            {MEGA_PYTHON_RANGE} only.
          </li>
          <li>
            <strong className="text-slate-100">A <code className="text-cyan-200">pip</code> from another Python.</strong>{' '}
            An environment created by <code className="text-cyan-200">uv venv</code> contains no pip, so the{' '}
            <code className="text-cyan-200">pip</code> command found on your <code className="text-cyan-200">PATH</code>{' '}
            belongs to the system Python, even with the environment activated.
          </li>
          <li>
            <strong className="text-slate-100">An older Linux.</strong> The wheels are tagged{' '}
            <code className="text-cyan-200">manylinux_2_35</code>: glibc 2.35 or newer (Ubuntu 22.04, Debian 12 and
            later).
          </li>
          <li>
            <strong className="text-slate-100">A platform without a wheel.</strong> Linux on ARM64, Alpine (musl) and
            Intel Macs are not built for v{MEGA_VERSION}.
          </li>
        </ul>
        <p>Check which of these applies:</p>
        <CodeBlock code={DIAGNOSE_CODE} language="bash" />
        <p>Then install into an environment on a supported interpreter:</p>
        <CodeBlock code={FIX_CODE} language="bash" />
      </>
    ),
  },
  {
    id: 'malformed-licence-key',
    q: 'license_info() reports “malformed licence key”',
    a: (
      <>
        <p>
          <code className="text-cyan-200">QECTOR_LICENSE_KEY</code> (or the key file) holds something that is not a{' '}
          <code className="text-gold-300">QM4.&lt;payload&gt;.&lt;sig&gt;</code> token, for example a legacy v3 token or
          a placeholder. The engine falls back to the Community tier, so the 35 <code className="text-cyan-200">core</code>{' '}
          classes keep working. Unset the variable, or replace it with your v{MEGA_VERSION} token:
        </p>
        <CodeBlock code="unset QECTOR_LICENSE_KEY" language="bash" />
      </>
    ),
  },
  {
    id: 'list-typeerror',
    q: 'TypeError: \'list\' object cannot be converted to \'PyArray<T, D>\'',
    a: (
      <p>
        Decoders take NumPy arrays, not Python lists. Pass the syndrome as{' '}
        <code className="text-cyan-200">np.array([...], dtype=np.uint8)</code>. A syndrome of the wrong length raises{' '}
        <code className="text-gold-300">LengthMismatchError</code>.
      </p>
    ),
  },
  {
    id: 'capability-not-included',
    q: 'ConfigError: capability … is not included in the community licence',
    a: (
      <p>
        The class or option you asked for belongs to a gated capability, for example OSD orders 5–8 in{' '}
        <code className="text-cyan-200">qldpc_advanced</code>. The <Link to="/pricing" className="link-accent">capability
        table</Link> lists what each one contains and how to request an evaluation token.
      </p>
    ),
  },
];

const VERIFY_WHEELS_CODE = `# Download release wheels + SHA256SUMS from GitHub Releases:
# ${MEGA_LINKS.githubRelease}

# Linux. On macOS use shasum -a 256 -c SHA256SUMS instead.
# Use a clean directory with all seven wheels and the manifest.
# Install NumPy >= 1.24 in your environment before going offline.
sha256sum -c SHA256SUMS && python -m pip install --no-index --find-links . qector-mega==${MEGA_VERSION}`;

const SMOKE_CODE = `import numpy as np
import qector_mega as qm

print("version:", qm.__version__)
print("licence:", qm.license_info()["tier"])

checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
H = np.zeros((4, 5), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

syndrome = np.array([0, 1, 0, 0], dtype=np.uint8)
corr = qm.SparseBlossomDecoder(checks, n_qubits=5).decode(syndrome)
assert np.array_equal((H @ corr) % 2, syndrome)
print("correction:", corr, "reproduces the syndrome")`;

// What smoke_check.py printed on CPython 3.13 with no licence key.
const SMOKE_OUTPUT = `version: 5.0.0
licence: community
correction: [1 1 0 0 0] reproduces the syndrome`;

const LEGACY_V3_CODE = `# Legacy QECTOR Decoder v3 (${LEGACY_V3_VERSION}, archived · 18 wheels, Python 3.9–3.14)
pip install ${LEGACY_V3_INSTALL_SPEC}`;

export default function Installer() {
  return (
    <>
      <SEO
        title={`Install QECTOR Mega v${MEGA_VERSION}`}
        description="Install qector-mega 5.0.0 with one pip command on Linux, Windows or macOS, check the result, verify the SHA-256 digest of the wheel, and fix the common installation errors."
      />

      <PageHero
        narrow
        eyebrow="Installation"
        title="One command, nothing to compile."
        lead={
          <>
            QECTOR Mega v{MEGA_VERSION} ships as {MEGA_WHEELS_COUNT} compiled wheels on PyPI and GitHub Releases. There
            is no source distribution, and the only runtime dependency is NumPy 1.24 or later. The user manual of 13
            December predates the Windows and macOS builds and the PyPI release; this page is current.
          </>
        }
        actions={
          <>
            <a href="#install" className="btn-cyan text-sm">
              <Download size={16} aria-hidden="true" />
              Install {MEGA_VERSION}
            </a>
            <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              PyPI
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Wheels and SHA256SUMS
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Wheels', value: `${MEGA_WHEELS_COUNT}, all compiled` },
          { label: 'Python on Linux', value: `CPython ${MEGA_PYTHON_RANGE}` },
          { label: 'Depends on', value: 'NumPy 1.24 or later' },
          { label: 'Licence key', value: 'Not needed for the core' },
        ]}
      />

      {/* 01 · Platform */}
      <section className="section-feature section-padding" aria-labelledby="install-platforms">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="install-platforms"
            index="01"
            eyebrow="Before you start"
            heading="Check that your platform has a wheel."
            description="pip can only install a wheel built for your interpreter and operating system. If none fits, it answers “No matching distribution found”."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLATFORMS.map((platform) => (
              <div key={platform.name} className="concept">
                <span className="concept__name">{platform.wheels}</span>
                <h3>{platform.name}</h3>
                <p>{platform.build}</p>
                <span className="concept__how">{platform.requires}</span>
              </div>
            ))}
          </div>
          <div className="limits mt-4">
            <h3>Not built for v{MEGA_VERSION}</h3>
            <ul>
              <li>CPython 3.14 on Linux</li>
              <li>Linux on ARM64, and Alpine (musl)</li>
              <li>Macs with an Intel processor</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 02 · Install */}
      <section id="install" className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70 scroll-mt-24" aria-labelledby="install-pip">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="install-pip"
            index="02"
            eyebrow="Install"
            heading="Install from PyPI into a virtual environment."
            description="The package installs no command-line tool. Decoders, the sinter plugin and the servers are all imported from Python."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={INSTALL_CODE} language="bash" filename="install_pypi.sh" />
            <div className="space-y-3">
              <CodeBlock code={SMOKE_CODE} language="python" filename="smoke_check.py" />
              <CodeBlock code={SMOKE_OUTPUT} language="text" filename="output" />
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-3xl">
            The script on the right loads the compiled extension, reads the licence state and checks that the
            correction reproduces the syndrome. With no key installed the tier is <code className="text-cyan-200">community</code>,
            and the 35 core classes work.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/getting-started" className="btn-cyan text-sm">
              Next: the 15-minute tutorial
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/how-it-works" className="btn-outline text-sm">
              How it works
            </Link>
          </div>
        </div>
      </section>

      {/* 03 · Verify */}
      <section className="section-feature section-padding" aria-labelledby="install-verify">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="install-verify"
            index="03"
            eyebrow="Verify first"
            heading="For air-gapped hosts, check the wheels before installing."
            description={
              <>
                Download the wheels and <code className="text-cyan-200">SHA256SUMS</code> from{' '}
                <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                  GitHub Release v{MEGA_VERSION}
                </a>
                , compare every digest, then install without a network. The signed provenance archive is{' '}
                <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                  on Zenodo
                </a>
                .
              </>
            }
          />
          <WheelCheck />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <CodeBlock code={VERIFY_WHEELS_CODE} language="bash" filename="verify_sha256.sh" />
            <CodeBlock
              code="Get-FileHash .\qector_mega-5.0.0-cp39-abi3-win_amd64.whl -Algorithm SHA256"
              language="powershell"
              filename="verify.ps1 (Windows)"
            />
          </div>
          <div className="data-table data-table--stack data-table--wide mt-6" tabIndex={0} role="region" aria-label="QECTOR Mega v5.0.0 wheel SHA256SUMS table">
            <table>
              <caption>The seven wheels of release {MEGA_VERSION} and their SHA-256 digests.</caption>
              <thead>
                <tr>
                  <th scope="col">Wheel</th>
                  <th scope="col">Python</th>
                  <th scope="col">Built with</th>
                  <th scope="col">SHA-256</th>
                </tr>
              </thead>
              <tbody>
                {MEGA_WHEELS.map((w) => (
                  <tr key={w.filename}>
                    <th scope="row">
                      <span className="wheel-name">{w.filename}</span>
                      <span className="data-table__sub">
                        {w.platform} · {(w.sizeBytes / 1e6).toFixed(2)} MB · {w.crates} crates in the SBOM
                      </span>
                    </th>
                    <td data-label="Python">{w.python}</td>
                    <td data-label="Built with">{w.features}</td>
                    <td data-label="SHA-256">
                      <span className="wheel-hash">{w.sha256}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04 · Troubleshooting */}
      <section id="troubleshooting" className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70 scroll-mt-24" aria-labelledby="install-trouble">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="install-trouble"
            index="04"
            eyebrow="Troubleshooting"
            heading="Four errors, each reproduced with the released wheel."
            description="Open the message you see. Each answer gives the cause and the command that fixes it."
          />
          <div className="faq2 max-w-4xl">
            {TROUBLESHOOTING.map((item) => (
              <details key={item.id} id={item.id} className="scroll-mt-28">
                <summary>
                  <span className="[overflow-wrap:anywhere]">{item.q}</span>
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <div className="faq2__body">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy v3 */}
      <section className="section-padding py-14">
        <div className="max-w-6xl mx-auto">
          <details className="faq2__single">
            <summary>
              <span className="flex flex-wrap items-center gap-2.5">
                Installing the legacy QECTOR Decoder v3 ({LEGACY_V3_VERSION})
                <span className="badge-legacy">Archived</span>
              </span>
              <Plus size={18} aria-hidden="true" />
            </summary>
            <div className="faq2__body">
              <p>
                Only needed to maintain an existing v3 pipeline, Workbench 1.0.7 or the Claude plugin 2.0.2. New
                projects should install <code className="text-cyan-200">{MEGA_INSTALL_SPEC}</code>.
              </p>
              <CodeBlock code={LEGACY_V3_CODE} language="bash" filename="legacy_v3.sh" />
              <p className="flex flex-wrap gap-x-5 gap-y-2">
                <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
                  Legacy package on PyPI
                </a>
                <a href={MEGA_LINKS.legacyGithub} target="_blank" rel="noopener noreferrer" className="link-accent">
                  Legacy repository
                </a>
                <Link to="/pricing" className="link-accent">
                  Moving to version 5
                </Link>
              </p>
            </div>
          </details>
        </div>
      </section>

      <RelatedArticles
        index="05"
        ids={[
          '19ReleaseLicensing', '18RustPyo3Architecture', '34BatchThreads',
          '21QectorMegaV5Architecture', '23CudaF64GpuParity', '26PairedDecoderBenchmarks',
        ]}
      />
    </>
  );
}
