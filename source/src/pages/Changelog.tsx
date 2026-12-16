import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import ChangelogEntry from '../components/ChangelogEntry';
import { MEGA_LINKS, MEGA_RELEASE_DATE, MEGA_VERSION, MEGA_ZENODO_RECORDS, PYPI_RELEASES } from '../lib/releases';

const V5_ITEMS = [
  'First release of QECTOR Mega, a new product line with its own package and API: about 272,000 lines of Rust, Python bindings, and a C ABI of 32 symbols frozen across 5.x.',
  'Seven compiled wheels on PyPI and GitHub Releases, each with a SHA-256 digest and a CycloneDX bill of materials: five full Linux x86_64 builds for CPython 3.9 to 3.13, plus portable CPU builds for Windows x64 and macOS on Apple silicon.',
  'A correction is returned only if it reproduces the syndrome, enforced by one gate in the Rust type system. Across 6.5 million decoded shots and 658 decoder-by-workload rows: 0 unfaithful corrections and 37 typed refusals.',
  'SparseBlossomDecoder fails exactly the shots PyMatching 2.4.0 fails at 98 of 98 points, from d\u00a0=\u00a03 to d\u00a0=\u00a099 (970,200 detectors), with a median per-shot latency 1.58 times lower (range 1.08 to 8.94).',
  'BPOSDDecoder and BpLsdDecoder fail fewer shots than ldpc 2.4.1 in 12 of 12 pairs on the [[144,\u00a012,\u00a012]] gross code. The cause, tanh rounding to exactly 1 in 64-bit floating point, was reported upstream as quantumgizmos/ldpc#126.',
  'CUDABpOsdDecoder now computes in 64-bit floating point and returns the CPU decoder’s correction on all 3.4 million shots tested on a Tesla T4.',
  '65 classes, of which 35 need no licence key; 83 functions; a sinter plugin with eight decoder names; a Qiskit adapter; an MCP server with 13 tools; and a gRPC server.',
  'Licences are signed QM4 tokens verified offline. They replace the distance-capped tiers and the online checkout of the v3 line.',
  'Five records archived on Zenodo with permanent DOIs: white paper, release test results, user manual, signed provenance with bills of materials, and a supplemental archive.',
];

const V101_ITEMS = [
  'Maintenance release of the legacy line: fixes to code-family distances, Union-Find peeling and GPU parity.',
  '18 wheels for CPython 3.9 to 3.14 on Windows x64, Linux x86_64 and macOS arm64, with Sigstore provenance.',
  'QECTOR_OFFLINE=1 keeps the native core offline; advisories in optional dependencies patched.',
];

const V100_ITEMS = [
  'First stable release of the legacy line: API stability tiers, sinter and Qiskit entry points, the qector command-line tool, and six Zenodo records.',
];

export default function Changelog() {
  return (
    <>
      <SEO
        title={`Changelog · QECTOR Mega v${MEGA_VERSION}`}
        description="What changed in each release: QECTOR Mega v5.0.0, published on 2026-12-15, and the archived releases of QECTOR Decoder v3."
      />

      <PageHero
        narrow
        eyebrow="Changelog"
        title="What changed, release by release."
        lead={
          <>
            QECTOR Mega v{MEGA_VERSION} was published on {MEGA_RELEASE_DATE}. It is a separate product from the earlier{' '}
            <code className="font-mono text-cyan-200">qector-decoder-v3</code> line, whose releases are archived below.
          </>
        }
        actions={
          <>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              GitHub Release v{MEGA_VERSION}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/installer" className="btn-outline text-sm">
              Install {MEGA_VERSION}
            </Link>
          </>
        }
        facts={[
          { label: 'Current release', value: `QECTOR Mega v${MEGA_VERSION}` },
          { label: 'Published', value: MEGA_RELEASE_DATE },
          { label: 'Package', value: 'qector-mega on PyPI' },
          { label: 'Legacy line', value: 'qector-decoder-v3, archived' },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="changelog-releases">
        <div className="max-w-6xl mx-auto">
          <SectionHeader id="changelog-releases" index="01" eyebrow="Releases" heading="Three releases, newest first." />
          <ol className="timeline timeline--releases">
            <ChangelogEntry
              version={`QECTOR Mega v${MEGA_VERSION}`}
              date={MEGA_RELEASE_DATE}
              latest
              note={
                <>
                  <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                    GitHub release
                  </a>
                  <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="link-accent">
                    PyPI
                  </a>
                  <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                    Release test results
                  </a>
                  <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                    White paper
                  </a>
                </>
              }
              items={V5_ITEMS}
            />
            <ChangelogEntry
              version="QECTOR Decoder v3 1.0.1"
              date="2026-11-06"
              note={
                <a href={MEGA_LINKS.legacyPypi} target="_blank" rel="noopener noreferrer" className="link-accent">
                  qector-decoder-v3 on PyPI
                </a>
              }
              items={V101_ITEMS}
            />
            <ChangelogEntry
              version="QECTOR Decoder v3 1.0.0"
              date="2026-08-06"
              note={
                <a href="https://doi.org/10.5281/zenodo.21941046" target="_blank" rel="noopener noreferrer" className="link-accent">
                  Legacy reference manual, doi:10.5281/zenodo.21941046
                </a>
              }
              items={V100_ITEMS}
            />
          </ol>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="changelog-dates">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="changelog-dates"
            index="02"
            eyebrow="Publication dates"
            heading="Every package release, with its date."
            description="Dates are in UTC."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Package releases and dates">
            <table>
              <thead>
                <tr>
                  <th scope="col">Version</th>
                  <th scope="col">Published</th>
                  <th scope="col">Release</th>
                </tr>
              </thead>
              <tbody>
                {PYPI_RELEASES.map((release) => (
                  <tr key={release.version}>
                    <th scope="row">v{release.version}</th>
                    <td data-label="Published">{release.releaseDate}</td>
                    <td data-label="Release">{release.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/manual#manual-v3" className="btn-outline text-sm">
              Moving from v3 to version 5
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
