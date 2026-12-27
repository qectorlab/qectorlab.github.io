import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { CorrelatedMatchingChart, GrossCodeChart, GrossCodeTable, LatencyChart, ThreadScalingChart } from '../components/ResultCharts';
import CodeBlock from '../components/CodeBlock';
import MetricsBand from '../components/MetricsBand';
import {
  LEGACY_V3_ZENODO_RECORDS,
  MEGA_EVIDENCE_METRICS,
  MEGA_LINKS,
  MEGA_RELEASE_DATE,
  MEGA_VERSION,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { AlertTriangle, ExternalLink, FileText } from 'lucide-react';

// Each row: what was tested, what came out, and where the result stops.
// Sources: release test results (doi:10.5281/zenodo.25176184) and white paper, p. 20 to 25.
const SUITES = [
  {
    suite: 'Every answer is checked',
    result:
      '0 unfaithful corrections in 6.5 million decoded shots, across 658 combinations of decoder and workload. 37 decodes ended in a typed refusal instead of an answer.',
    limit: 'Three classes report failure with a flag instead of raising: UltraBeamDecoder, DenseCudaPredecoder and MultiBlockTick.',
  },
  {
    suite: 'Exact matching against PyMatching 2.4.0',
    result:
      'The same failing shots at 98 of 98 circuit-noise points, d\u00a0=\u00a03 to 99 (up to 970,200 detectors). Median time per shot 1.08 to 8.94 times lower (median 1.58), and 1.15 to 2.43 times lower at the 99.9th percentile. Eight threads scale 3.4 to 4.6 times, with one sixth to one third of the memory of eight PyMatching processes.',
    limit: 'Building the decoder takes 5.5 to 8.4 times PyMatching’s time at d\u00a0≥\u00a059. Eleven shots that differed in other sweeps were all equal-weight ties.',
  },
  {
    suite: 'Correlated matching',
    result:
      'Out of 100,000 shots at p\u00a0=\u00a00.5\u00a0%, 59 failures at d\u00a0=\u00a015 and 7 at d\u00a0=\u00a021, against 308 and 108 for plain matching. Statistically tied with PyMatching’s correlated mode from d\u00a0=\u00a05 (|z|\u00a0≤\u00a01.41), with fewer failures at d\u00a0=\u00a03.',
    limit: 'Throughput is 0.75 to 1.90 times PyMatching’s (median 1.38): below 1 at some points with d\u00a0≤\u00a09 and at d\u00a0=\u00a025.',
  },
  {
    suite: 'The gross code against ldpc 2.4.1',
    result:
      'Fewer failures in 12 of 12 comparisons at p\u00a0=\u00a05, 6 and 7\u00a0%, with 20,000 shots each (z from −3.30 to −8.00). A second run repeated all 12 (z from −4.13 to −8.43). The cause is tanh rounding to exactly 1 above x\u00a0≈\u00a038.12, reported upstream as quantumgizmos/ldpc#126.',
    limit: 'Measured on three qLDPC codes under code-capacity noise. Where messages stay small, as on the surface-code points, the two libraries agree.',
  },
  {
    suite: 'GPU against CPU',
    result:
      'CUDA BP-OSD: 0 differing shots in 3.4 million on a Tesla T4, where the earlier kernel had 4,743. The CUDA Union-Find decoder is bit-identical to the CPU one. All 14 installation and GPU checks pass.',
    limit: 'The exact kernel takes 2.4 to 4.3 times as long as the earlier one and is slower than eight CPU threads at 3 of 6 points. One GPU model was tested.',
  },
  {
    suite: 'Small codes, soft output and streaming',
    result:
      'The tensor-network decoder matched exhaustive maximum-likelihood decoding on the L\u00a0=\u00a03 toric code, outside ties. Discarding 1\u00a0% of shots by gap lowers the logical error rate from 2.5e-4 to 5e-6 at d\u00a0=\u00a011, p\u00a0=\u00a00.3\u00a0%. Windowed decoding differs from full matching by −6 to +13 failures per 10,000 shots.',
    limit: 'The gap is not a calibrated probability: between 4 and 14 nats, failures were 1.4 to 7.6 times more frequent than predicted.',
  },
  {
    suite: 'Release checks',
    result:
      '3,027 Rust library tests with every feature enabled (2,601 with the defaults), 101 integration tests in 14 binaries, 110 of 110 licensed smoke tests, and published SHA-256 digests that match all seven wheels.',
    limit: 'One CPU model and one GPU model. No independent group has reproduced the measurements yet.',
  },
];

const BIBTEX_V5 = `@software{lessard2026qectormega,
  author       = {Guillaume Lessard},
  title        = {{QECTOR Mega v5.0.0: Verified Quantum Error Correction Decoding Engine for Python}},
  year         = {2026},
  month        = dec,
  version      = {5.0.0},
  publisher    = {iD01t Productions / Zenodo},
  doi          = {10.5281/zenodo.25227313},
  url          = {https://doi.org/10.5281/zenodo.25227313},
  note         = {White Paper (10.5281/zenodo.25178874), 78-page Release Test Results Report (10.5281/zenodo.25176184), User Manual (10.5281/zenodo.25175013), Provenance \\& SBOM (10.5281/zenodo.25180612), Wheel Archive (10.5281/zenodo.25227313)}
}`;

export default function Evidence() {
  return (
    <>
      <SEO
        title={`Evidence and reports · QECTOR Mega v${MEGA_VERSION}`}
        description={`Read the QECTOR Mega v${MEGA_VERSION} release tests, paired decoder benchmarks and NVIDIA Tesla T4 results, with links to the data and limits of each comparison.`}
      />

      <PageHero
        narrow
        eyebrow="Evidence"
        title={`QECTOR Mega v${MEGA_VERSION} test results`}
        lead={
          <>
            The measurements of QECTOR Mega v{MEGA_VERSION} come from one release build, r6, and are archived in five
            Zenodo records with permanent DOIs. This page shows the main results, where each one was measured, and what
            was not tested.
          </>
        }
        actions={
          <>
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <FileText size={16} aria-hidden="true" />
              Test report, 78 pages
            </a>
            <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              White paper
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Wheels and SHA256SUMS
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Build', value: 'r6 (e409dda)' },
          { label: 'Released', value: MEGA_RELEASE_DATE },
          { label: 'Test hardware', value: 'One Xeon model, one Tesla T4' },
          { label: 'Records', value: '5 Zenodo DOIs' },
        ]}
      />

      {/* Metrics Summary */}
      <MetricsBand metrics={MEGA_EVIDENCE_METRICS} heading="Measured on release build r6" detailed narrow className="pb-6" />

      {/* Measured results */}
      <section className="section-feature section-padding" aria-labelledby="evidence-measured">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-measured"
            index="01"
            eyebrow="Measured results"
            heading="Compared on identical shots."
            description="Each chart pairs a QECTOR Mega decoder with a reference decoder on the same shots. Open “View as a table” under a chart for the numbers."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <CorrelatedMatchingChart />
            <LatencyChart />
            <GrossCodeChart />
            <div className="grid gap-4">
              <ThreadScalingChart />
              <div className="limits">
                <h3>Read these results with their limits</h3>
                <ul>
                  <li>No threshold value is given for any decoder.</li>
                  <li>All CPU measurements come from one Xeon model and all GPU measurements from one Tesla T4, on Linux.</li>
                  <li>No independent group has reproduced the results.</li>
                  <li>Building a matching decoder takes 5.5 to 8.4 times PyMatching’s time at d ≥ 59.</li>
                </ul>
              </div>
            </div>
          </div>
          <h3 className="mt-10 mb-3 text-lg font-semibold text-slate-100">Gross code: failure counts behind the chart</h3>
          <GrossCodeTable />
        </div>
      </section>

      {/* 02 · Records */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="evidence-records">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-records"
            index="02"
            eyebrow="Archived records"
            heading="Five records, each with a permanent DOI."
            description="Zenodo keeps every record unchanged, so a DOI always leads to the document that was published. Cite the DOI, not this page."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label={`Records of QECTOR Mega ${MEGA_VERSION}`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Record</th>
                  <th scope="col">What it contains</th>
                  <th scope="col">Date</th>
                  <th scope="col">DOI</th>
                </tr>
              </thead>
              <tbody>
                {MEGA_ZENODO_RECORDS.map((record) => (
                  <tr key={record.doi}>
                    <th scope="row">{record.title}</th>
                    <td data-label="What it contains">{record.scope}</td>
                    <td data-label="Date">{record.date}</td>
                    <td data-label="DOI">
                      <a href={record.url} target="_blank" rel="noopener noreferrer" className="link-accent">
                        {record.doi}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03 · What was tested */}
      <section className="section-feature section-padding" aria-labelledby="evidence-suites">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-suites"
            index="03"
            eyebrow="What was tested"
            heading="Seven groups of tests, and where each one stops."
            description="All of it ran on one host: an Intel Xeon at 2.00 GHz with 8 virtual CPUs, and one NVIDIA Tesla T4 for the GPU rows."
          />
          <div className="data-table data-table--wide data-table--stack" tabIndex={0} role="region" aria-label="Test groups, results and limits">
            <table>
              <thead>
                <tr>
                  <th scope="col">Test group</th>
                  <th scope="col">Result</th>
                  <th scope="col">Where it stops</th>
                </tr>
              </thead>
              <tbody>
                {SUITES.map((row) => (
                  <tr key={row.suite}>
                    <th scope="row">{row.suite}</th>
                    <td data-label="Result">{row.result}</td>
                    <td data-label="Where it stops">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>No threshold value is claimed.</strong> The full tables, seeds and appendices are in the{' '}
              <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="link-accent">
                release test results
              </a>
              , 78 pages.
            </p>
          </div>
        </div>
      </section>

      {/* 04 · Cite */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="evidence-cite">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-cite"
            index="04"
            eyebrow="Cite"
            heading="How to cite the release."
            description="Cite the software archive for the exact wheels you ran. For a measurement, cite the test results as well."
          />
          <CodeBlock code={BIBTEX_V5} language="bibtex" filename="qector_mega_5_0_0.bib" />
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Wheels and SHA256SUMS
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/compare" className="btn-outline text-sm">
              Compared with PyMatching and ldpc
            </Link>
          </div>
        </div>
      </section>

      {/* 05 · v3 archive */}
      <section className="section-feature section-padding pb-20" aria-labelledby="evidence-v3" data-nosnippet="">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="evidence-v3"
            index="05"
            eyebrow="Archive"
            heading="Records of the earlier v3 line."
            description={
              <>
                Kept so that existing citations of <code className="font-mono text-cyan-200">qector-decoder-v3</code> still
                resolve. They describe a different product; the records above replace them for QECTOR Mega.
              </>
            }
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Records of QECTOR Decoder v3">
            <table>
              <thead>
                <tr>
                  <th scope="col">Record</th>
                  <th scope="col">Date</th>
                  <th scope="col">Access</th>
                  <th scope="col">DOI</th>
                </tr>
              </thead>
              <tbody>
                {LEGACY_V3_ZENODO_RECORDS.map((record) => (
                  <tr key={record.doi}>
                    <th scope="row">{record.title}</th>
                    <td data-label="Date">{record.date}</td>
                    <td data-label="Access">{record.access}</td>
                    <td data-label="DOI">
                      <a href={record.url} target="_blank" rel="noopener noreferrer" className="link-accent">
                        {record.doi}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <RelatedArticles
        index="06"
        ids={[
          '10BenchmarksArchitecture', '26PairedDecoderBenchmarks', '17ReproducibleBenchmarks',
          '24SparseBlossomSoftOutput', '22QldpcGrossCodeOverflow', '23CudaF64GpuParity',
        ]}
      />
    </>
  );
}
