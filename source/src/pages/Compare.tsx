import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { CorrelatedMatchingChart, GrossCodeChart, GrossCodeTable, LatencyChart } from '../components/ResultCharts';
import { MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { AlertTriangle, ExternalLink } from 'lucide-react';

// The open-source columns describe each project as its own documentation does.
const COMPARISON_ROWS = [
  {
    feature: 'Exact matching',
    qector: 'Yes. Fails the same shots as PyMatching 2.4.0 at 98 of 98 points; median time per shot 1.08 to 8.94 times lower (median 1.58).',
    pymatching: 'Yes, the reference implementation. Builds a decoder faster and with less memory.',
    ldpc: 'No.',
    fusion: 'Yes, with parallel fusion of partitions.',
  },
  {
    feature: 'Correlated matching',
    qector: 'Yes, with enable_correlations=True. Tied with PyMatching’s correlated mode from d = 5.',
    pymatching: 'Yes.',
    ldpc: 'Not applicable.',
    fusion: 'Through custom edge weights.',
  },
  {
    feature: 'qLDPC codes (BP-OSD, BP+LSD)',
    qector: 'Yes. Fewer failures than ldpc 2.4.1 in 12 of 12 comparisons on the gross code.',
    pymatching: 'No: an error that trips more than two checks must be split first.',
    ldpc: 'Yes, the reference implementation. Its messages can saturate above x ≈ 38.12 (issue #126).',
    fusion: 'No.',
  },
  {
    feature: 'A check on every answer',
    qector: 'One gate for all decoders; a typed error instead of an unfaithful correction. 0 unfaithful in 6.5 million shots.',
    pymatching: 'Faithful by construction on matching graphs.',
    ldpc: 'OSD solves the syndrome exactly when its inputs are finite.',
    fusion: 'Faithful by construction on matching graphs.',
  },
  {
    feature: 'GPU',
    qector: 'CUDA and OpenCL decoders in the Linux wheels; same corrections as the CPU on one Tesla T4.',
    pymatching: 'CPU only.',
    ldpc: 'CPU only.',
    fusion: 'CPU, multi-threaded.',
  },
  {
    feature: 'Soft output and streaming',
    qector: 'Complementary gap, sliding-window and streaming decoders, a sinter plugin with 8 decoder names.',
    pymatching: 'Complementary gap; sinter support.',
    ldpc: 'sinter through a wrapper.',
    fusion: 'A web visualiser; Rust and Python bindings.',
  },
  {
    feature: 'Licence',
    qector: 'Proprietary compiled wheels. 35 classes run with no key; the rest need a token.',
    pymatching: 'Apache-2.0, open source.',
    ldpc: 'MIT, open source.',
    fusion: 'MIT, open source.',
  },
];

const CHOOSE = {
  open: [
    'You need to read, change or redistribute the source code.',
    'You rebuild large matching decoders often: PyMatching builds one 5.5 to 8.4 times faster at d ≥ 59.',
    'Memory while building is your limit: QECTOR Mega peaks at 4.1 to 4.4 times PyMatching’s at d = 21 to 51.',
    'Your results already match your needs and no decoder here adds what you are missing.',
  ],
  qector: [
    'You decode many shots per decoder and want lower time per shot with the same failures.',
    'You work on qLDPC codes at error rates where belief-propagation messages grow large.',
    'You want one library for matching, BP-OSD, soft output, streaming and GPU, with one rule for every answer.',
    'You need a commercial agreement, support from the author, or the C interface inside a product.',
  ],
};

export default function Compare() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} compared with PyMatching, ldpc and fusion-blossom`}
        description="QECTOR Mega v5.0.0 next to PyMatching 2.4.0, ldpc 2.4.1 and fusion-blossom: results on identical shots, where each library is the better choice, and the limits of the comparison."
      />

      <PageHero
        narrow
        eyebrow="Compare"
        title="How QECTOR Mega compares with open-source decoders."
        lead={
          <>
            PyMatching, <code className="font-mono text-cyan-200">ldpc</code> and{' '}
            <code className="font-mono text-cyan-200">fusion-blossom</code> are open-source decoders. The charts below
            pair QECTOR Mega v{MEGA_VERSION} with two of them on identical shots, and the table lists where each
            library is the better choice.
          </>
        }
        actions={
          <>
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              Test report, 78 pages
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/how-it-works#decoders" className="btn-outline text-sm">
              Choose a decoder
            </Link>
          </>
        }
        facts={[
          { label: 'Against PyMatching 2.4.0', value: 'Same failures at 98 of 98 points' },
          { label: 'Against ldpc 2.4.1', value: 'Fewer failures in 12 of 12 pairs' },
          { label: 'Where PyMatching leads', value: 'Building a decoder from a large model' },
        ]}
      />

      <section className="section-feature section-padding" aria-labelledby="compare-pymatching">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-pymatching"
            index="01"
            eyebrow="Against PyMatching 2.4.0"
            heading="The same failures, decoded sooner."
            description="On circuit-level surface-code memory experiments from d = 3 to d = 99, SparseBlossomDecoder fails exactly the shots PyMatching fails at all 98 test points. The difference is in speed, in both directions."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <LatencyChart />
            <CorrelatedMatchingChart />
          </div>
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>PyMatching builds its decoder faster.</strong> Building a matching decoder in QECTOR Mega takes 5.5
              to 8.4 times PyMatching’s time at d ≥ 59 and holds 4.1 to 4.4 times its peak memory at d = 21 to 51. If
              you rebuild large decoders often, measure both steps.
            </p>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="compare-ldpc">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-ldpc"
            index="02"
            eyebrow="Against ldpc 2.4.1"
            heading="Fewer failures on the gross code."
            description="On the [[144, 12, 12]] gross code under code-capacity noise, with the same settings and the same 20,000 shots per noise level, QECTOR Mega fails fewer shots in all 12 pairs. Where messages stay small, as on surface codes, the two libraries agree."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <GrossCodeChart />
            <GrossCodeTable />
          </div>
        </div>
      </section>

      <section className="section-feature section-padding" aria-labelledby="compare-table">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-table"
            index="03"
            eyebrow="Feature by feature"
            heading="What each library covers."
            description="A summary across four libraries. The open-source columns describe each project as its own documentation does."
          />
          <div className="data-table data-table--wide data-table--stack" tabIndex={0} role="region" aria-label="Comparison of four decoding libraries">
            <table>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">QECTOR Mega v{MEGA_VERSION}</th>
                  <th scope="col">PyMatching 2.4.0</th>
                  <th scope="col">ldpc 2.4.1</th>
                  <th scope="col">fusion-blossom</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td data-label={`QECTOR Mega v${MEGA_VERSION}`}>{row.qector}</td>
                    <td data-label="PyMatching 2.4.0">{row.pymatching}</td>
                    <td data-label="ldpc 2.4.1">{row.ldpc}</td>
                    <td data-label="fusion-blossom">{row.fusion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-feature section-padding pb-20 border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="compare-choose">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="compare-choose"
            index="04"
            eyebrow="Which to choose"
            heading="When an open-source decoder is the better choice."
            description="PyMatching, ldpc and fusion-blossom are good software. These are the cases where each side fits."
          />
          <div className="tiers">
            <div className="tier">
              <span className="badge-legacy">Choose an open-source decoder when</span>
              <ul className="limits-list">
                {CHOOSE.open.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="tier tier--free">
              <span className="badge-v5">Choose QECTOR Mega when</span>
              <ul className="limits-list limits-list--yes">
                {CHOOSE.qector.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Every table of the test results
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/pricing" className="btn-outline text-sm">
              How licensing works
            </Link>
          </div>
        </div>
      </section>

      <RelatedArticles
        index="05"
        ids={[
          '26PairedDecoderBenchmarks', '27ShotsAndConfidence', '03SparseBlossomEventDriven',
          '24SparseBlossomSoftOutput', '22QldpcGrossCodeOverflow',
        ]}
      />
    </>
  );
}
