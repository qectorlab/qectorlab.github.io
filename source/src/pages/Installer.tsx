import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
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
import { CheckCircle2, Download, ExternalLink, LifeBuoy, ShieldCheck } from 'lucide-react';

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

print("Version:", qm.__version__)
print("License info:", qm.license_info())

checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
H = np.zeros((4, 5), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

syndrome = np.array([0, 1, 0, 0], dtype=np.uint8)
corr = qm.SparseBlossomDecoder(checks, n_qubits=5).decode(syndrome)
assert np.array_equal((H @ corr) % 2, syndrome)
print("Faithful correction verified:", corr)`;

const LEGACY_V3_CODE = `# Legacy QECTOR Decoder v3 (${LEGACY_V3_VERSION}, archived · 18 wheels, Python 3.9–3.14)
pip install ${LEGACY_V3_INSTALL_SPEC}`;

export default function Installer() {
  return (
    <>
      <SEO
        title={`Installation & SHA256SUMS · QECTOR Mega v${MEGA_VERSION}`}
        description="Install QECTOR Mega v5.0.0 from PyPI or verified GitHub Release wheels. 7 prebuilt closed-source wheels for Linux x86_64, Windows x64, and macOS ARM64 with published SHA256SUMS."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">
            {MEGA_WHEELS_COUNT} Prebuilt Wheels · Closed-Source · No sdist
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`Install QECTOR Mega v${MEGA_VERSION}`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-7">
            QECTOR Mega v{MEGA_VERSION} ships as {MEGA_WHEELS_COUNT} prebuilt Rust/Python binary wheels on PyPI and
            GitHub Releases. There is no source tarball and nothing to compile; the only runtime dependency is
            NumPy ≥ 1.24. The December 13 manual predates the two portable builds and the PyPI release.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <Download size={16} aria-hidden="true" />
              GitHub Release v{MEGA_VERSION} &amp; SHA256SUMS
            </a>
            <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              PyPI · qector-mega {MEGA_VERSION}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Signed Provenance &amp; SBOM
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Supported platforms */}
          <div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Supported platforms</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PLATFORMS.map((platform) => (
                <div key={platform.name} className="card-surface !p-5">
                  <h3 className="font-bold text-slate-100 mb-1.5">{platform.name}</h3>
                  <p className="text-xs font-mono text-cyan-200 leading-relaxed mb-3">{platform.requires}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{platform.build}</p>
                  <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/80">{platform.wheels}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Not built for v{MEGA_VERSION}: CPython 3.14 on Linux, Linux on ARM64, Alpine (musl) and Intel Macs. On
              those, <code className="text-cyan-200">pip</code> finds no wheel; see{' '}
              <a href="#troubleshooting" className="link-accent">troubleshooting</a>.
            </p>
          </div>

          {/* Step 1 */}
          <div className="card-surface">
            <h2 className="text-2xl font-bold text-slate-100 mb-3">Install via PyPI</h2>
            <p className="text-sm text-slate-300 mb-4">
              Install into a virtual environment on a supported CPython. There is no command-line script in{' '}
              <code className="text-cyan-200">qector_mega</code>: decoders, Sinter plugins and servers are all imported
              from Python.
            </p>
            <CodeBlock code={INSTALL_CODE} language="bash" filename="install_pypi.sh" />
          </div>

          {/* Step 2: SHA256SUMS & 7 Wheels */}
          <div className="card-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-2xl font-bold text-slate-100">Or verify the GitHub wheels first</h2>
              <span className="badge-v5">7 / 7 SHA-256 Verified</span>
            </div>
            <p className="text-sm text-slate-300 mb-4">
              For air-gapped clusters or strict supply-chain verification, download the wheels and{' '}
              <code className="text-cyan-200">SHA256SUMS</code> from{' '}
              <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                GitHub Release v{MEGA_VERSION}
              </a>{' '}
              and check every digest before installing:
            </p>
            <WheelCheck />
            <CodeBlock code={VERIFY_WHEELS_CODE} language="bash" filename="verify_sha256.sh" />

            <p className="mt-4 text-sm text-slate-300">On Windows, compare the PowerShell output with the Windows row below before installing.</p>
            <CodeBlock code="Get-FileHash .\qector_mega-5.0.0-cp39-abi3-win_amd64.whl -Algorithm SHA256" language="powershell" filename="verify.ps1" />
            <div className="overflow-x-auto mt-6" tabIndex={0} role="region" aria-label="QECTOR Mega v5.0.0 wheel SHA256SUMS table">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-800 font-mono uppercase tracking-wider text-cyan-300">
                    <th className="py-2.5 pr-4">Wheel &amp; Platform</th>
                    <th className="py-2.5 pr-4">Python / ABI</th>
                    <th className="py-2.5 pr-4">Compiled Features</th>
                    <th className="py-2.5">SHA-256 Digest</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  {MEGA_WHEELS.map((w) => (
                    <tr key={w.filename} className="align-top">
                      <td className="py-3 pr-4">
                        <div className="font-mono text-slate-100 break-all">{w.filename}</div>
                        <div className="text-slate-400 mt-0.5">{w.platform} · {(w.sizeBytes / 1e6).toFixed(2)} MB · {w.crates} crates SBOM</div>
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">{w.python}</td>
                      <td className="py-3 pr-4">{w.features}</td>
                      <td className="py-3 font-mono text-[11px] text-cyan-200 break-all">{w.sha256}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Step 3: Smoke test */}
          <div className="card-surface">
            <h2 className="text-2xl font-bold text-slate-100 mb-3">Check your installation</h2>
            <p className="text-sm text-slate-300 mb-4">
              Confirm the native Rust extension loads, inspect offline licence state, and verify{' '}
              <code className="text-cyan-200">H·c = s (mod 2)</code> on a local check matrix:
            </p>
            <CodeBlock code={SMOKE_CODE} language="python" filename="smoke_check.py" />
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" aria-hidden="true" />
                35 core classes work with no licence key
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-cyan-300" aria-hidden="true" />
                Offline QM4 activation via ~/.config/qector/license.key
              </span>
            </div>
          </div>

          {/* Troubleshooting */}
          <div id="troubleshooting" className="card-surface">
            <div className="kicker mb-2">
              <LifeBuoy size={15} aria-hidden="true" />
              Reproduced with the released wheel
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">Troubleshooting</h2>
            <div className="space-y-3">
              {TROUBLESHOOTING.map((item) => (
                <details key={item.id} id={item.id} className="faq-item tile group">
                  <summary className="font-semibold text-slate-100 text-sm sm:text-base flex items-center justify-between gap-4">
                    <span className="[overflow-wrap:anywhere]">{item.q}</span>
                    <span className="text-cyan-300 font-mono text-lg shrink-0 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                  <div className="mt-3 pt-3 border-t border-slate-800/80 text-sm text-slate-300 leading-relaxed space-y-3">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Legacy v3 Collapsible Section */}
          <details className="card-surface border-gold-400/20">
            <summary className="font-bold text-slate-100 flex items-center justify-between gap-3">
              <span className="flex flex-wrap items-center gap-2.5">
                <span>Legacy v3 Installation (qector-decoder-v3=={LEGACY_V3_VERSION})</span>
                <span className="badge-legacy">Archived v3</span>
              </span>
              <span className="text-gold-300 font-mono text-lg shrink-0" aria-hidden="true">+</span>
            </summary>
            <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 text-sm text-slate-300">
              <p>
                Only needed if maintaining an existing legacy v3 pipeline, Workbench v1.0.7, or Claude Plugin v2.0.2.
                New projects should install <code className="text-cyan-200">{MEGA_INSTALL_SPEC}</code>.
              </p>
              <CodeBlock code={LEGACY_V3_CODE} language="bash" filename="legacy_v3.sh" />
              <div className="flex flex-wrap gap-4 text-xs">
                <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
                  Legacy PyPI (qector-decoder-v3) →
                </a>
                <a href={MEGA_LINKS.legacyGithub} target="_blank" rel="noopener noreferrer" className="link-accent">
                  Legacy GitHub (qector-decoder) →
                </a>
                <Link to="/pricing" className="link-accent">
                  Migration to Mega v{MEGA_VERSION} →
                </Link>
              </div>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
