import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import ChangelogEntry from '../components/ChangelogEntry';
import { MEGA_LINKS, MEGA_RELEASE_DATE, MEGA_VERSION, MEGA_ZENODO_RECORDS, PYPI_RELEASES } from '../lib/releases';
import { ExternalLink } from 'lucide-react';

const V5_ITEMS = [
  'Flagship QECTOR Mega v5.0.0 release (~272,000 lines of Rust, PyO3 Python bindings, 32-symbol frozen C ABI).',
  '7 prebuilt proprietary closed-source wheels (SPDX: LicenseRef-Qector-Proprietary) published on PyPI and GitHub Releases with SHA256SUMS: 5 Linux manylinux_2_35_x86_64 wheels (cp39–cp313, --features full, 301-crate CycloneDX SBOM) + macOS 11+ arm64 and Windows x64 cp39-abi3 wheels (203-crate SBOM).',
  'Type-enforced residual faithfulness in Rust (UnverifiedCorrection → Correction): 0 unfaithful corrections across 6.5M decoded shots (658 decoder-matrix rows, 37 typed refusals).',
  'SparseBlossomDecoder achieves 98/98 shot-for-shot LER parity with PyMatching 2.4.0 (d\u00a0=\u00a03–99, up to 970,200 detectors) with 1.58× median single-shot latency speedup (1.08–8.94×) and 1/6–1/3 multithreaded PSS memory.',
  'BPOSDDecoder and BpLsdDecoder beat ldpc 2.4.1 in 12/12 paired [[144,12,12]] Gross-code comparisons (reproduced 12/12) via tabulated φ(x) = -ln tanh(x/2), eliminating binary64 tanh overflow (filed as quantumgizmos/ldpc#126).',
  'CUDABpOsdDecoder rewritten in r6 to f64 with uploaded CPU φ tables and no FMA contraction: 0/3.4M discordant shots vs CPU f64 on Tesla T4; 14/14 GPU checks pass; 110/110 licensed smoke tests.',
  '65 classes (35 in keyless Community core, 30 gated across 12 capabilities), 11 typed NativeError exceptions, 83 functions, 8 Sinter plugin decoders, Qiskit adapter, 13-tool native MCP server, and gRPC server.',
  'Offline Ed25519 QM4.. capability tokens (~/.config/qector/license.key) replacing legacy v3 distance-capped Stripe tiers; direct commercial licensing via admin@qector.store.',
  'Five permanent Zenodo deposits: White Paper (25178874), 78-page Test Results Report (25176184), 52-page User Manual (25175013), Signed Provenance & SBOM (25180612), and Supplemental Archive (25227313).',
];

const V101_ITEMS = [
  'Legacy v3 maintenance release (qector-decoder-v3==1.0.1): code-family distance fixes, Union-Find peeling and GPU parity fixes.',
  '18 binary wheels (CPython 3.9–3.14 on Windows x64, Linux manylinux_2_17 x86_64, macOS arm64) with Sigstore provenance.',
  'QECTOR_OFFLINE=1 keeps the native core offline; optional dependency advisories patched.',
];

const V100_ITEMS = [
  'Legacy v3 first stable release: API stability tiers, Sinter/qiskit entry points, AmbiguityClusterDecoder, TwoStageDecoder, ColourCodeDecoder, Relay-BP, CS-OSD, qector CLI, and 6-record Aug 2026 Zenodo corpus.',
];

export default function Changelog() {
  return (
    <>
      <SEO
        title={`Changelog · QECTOR Mega v${MEGA_VERSION}`}
        description="Complete release history for QECTOR Mega v5.0.0 (2026-12-15) and archived legacy QECTOR Decoder v3 releases."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow-pill mb-5">Release History · Current v{MEGA_VERSION}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Changelog" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Release milestones for <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong> (
            {MEGA_RELEASE_DATE}) and the archived legacy <code className="text-cyan-200">qector-decoder-v3</code> train.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <ChangelogEntry
            version={`QECTOR Mega v${MEGA_VERSION} · ${MEGA_RELEASE_DATE}`}
            latest
            note={
              <span className="inline-flex flex-wrap gap-3">
                <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                  GitHub Release v5.0.0 <ExternalLink size={11} className="inline" aria-hidden="true" />
                </a>
                <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                  PyPI qector-mega 5.0.0
                </a>
                <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                  78-page Test Report (DOI 25176184)
                </a>
              </span>
            }
            items={V5_ITEMS}
          />

          <div className="pt-4">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-xl font-bold text-slate-200">Legacy QECTOR Decoder v3 History</h2>
              <span className="badge-legacy">Archived v3</span>
            </div>
            <div className="space-y-5">
              <ChangelogEntry
                version="qector-decoder-v3 v1.0.1 · 2026-11-06"
                note={
                  <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
                    Archived on PyPI (qector-decoder-v3)
                  </a>
                }
                items={V101_ITEMS}
              />
              <ChangelogEntry
                version="qector-decoder-v3 v1.0.0 · 2026-08-06"
                note={
                  <a href="https://doi.org/10.5281/zenodo.21941046" target="_blank" rel="noopener noreferrer" className="link-accent">
                    Legacy Reference Manual DOI 10.5281/zenodo.21941046
                  </a>
                }
                items={V100_ITEMS}
              />
            </div>
          </div>

          <div className="card-surface">
            <h2 className="text-lg font-bold text-slate-100 mb-3">Complete Release Timeline (UTC)</h2>
            <ul className="space-y-1.5 text-xs font-mono text-slate-400">
              {PYPI_RELEASES.map((r) => (
                <li key={r.version} className="flex flex-wrap justify-between gap-2 py-1 border-b border-slate-800/60 last:border-0">
                  <span className={r.version === MEGA_VERSION ? 'text-cyan-300 font-bold' : 'text-slate-200'}>
                    v{r.version}
                  </span>
                  <span>{r.releaseDate}</span>
                  <span className="text-slate-400">{r.label}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 mt-4">
              Looking for migration guidance? Visit <Link to="/installer" className="link-accent">/installer/</Link> or{' '}
              <Link to="/pricing" className="link-accent">/pricing/</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
