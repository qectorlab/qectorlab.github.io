import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, ExternalLink } from 'lucide-react';
import { SEO } from '../lib/seo';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import DecodePath from '../components/DecodePath';
import DecoderChooser from '../components/DecoderChooser';
import { ThreadScalingChart } from '../components/ResultCharts';
import { MATCHING_PARITY, TYPED_ERRORS, WHITE_PAPER, formatCount } from '../lib/results';
import { MEGA_VERSION } from '../lib/releases';

// The two questions the white paper keeps apart (p. 3 and p. 5).
const QUESTIONS = [
  {
    name: 'Soundness',
    question: 'Does the answer reproduce the syndrome?',
    text: 'Enforced for every decoder by one gate. A correction that does not reproduce the syndrome never reaches your code.',
    how: 'Proved, and enforced by the type system',
  },
  {
    name: 'Accuracy',
    question: 'Is the answer in the right logical class?',
    text: 'It depends on the decoder, the code and the noise. It is measured against a reference decoder on identical shots.',
    how: 'Measured, decoder by decoder',
  },
  {
    name: 'Completeness',
    question: 'Does the decoder always answer?',
    text: 'Exact matching, OSD and LSD always answer when a correction exists. Relay-BP and the beam searches can stop without one, and then raise a typed error.',
    how: 'Proved for some decoders, stated for the rest',
  },
];

interface Family {
  name: string;
  classes: string;
  use: string;
  guarantee: string;
  status: string;
  licence: string;
}

// White paper Table 7 (p. 24–25); licence column from Appendix B (p. 27).
const FAMILIES: Family[] = [
  { name: 'Sparse blossom', classes: 'SparseBlossomDecoder', use: 'Graph-like codes. The default matcher.', guarantee: 'Minimum weight', status: 'Verified', licence: 'core' },
  { name: 'Blossom', classes: 'BlossomDecoder', use: 'Graph-like codes, with up to 16 best corrections.', guarantee: 'Minimum weight in exact mode', status: 'Verified', licence: 'core' },
  { name: 'Correlated matching', classes: 'DemDecoder', use: 'Stim detector error models under circuit-level noise.', guarantee: 'Exact matching in each of two passes', status: 'Verified', licence: 'core' },
  { name: 'Soft output', classes: 'SoftOutputDecoder', use: 'Post-selection: each prediction comes with a confidence gap.', guarantee: 'Minimum weight', status: 'Verified', licence: 'core' },
  { name: 'Union-Find', classes: 'UnionFindDecoder, FastUnionFindDecoder', use: 'Code-capacity decoding of graph-like codes, where it is fast.', guarantee: 'Corrects every error of weight up to (d − 1)/2 on the surface code', status: 'Verified', licence: 'core' },
  { name: 'BP + OSD', classes: 'BPOSDDecoder', use: 'qLDPC codes and models with hyperedges.', guarantee: 'Complete: always answers', status: 'Verified', licence: 'core, orders 5–8 with qldpc_advanced' },
  { name: 'BP + LSD', classes: 'BpLsdDecoder', use: 'qLDPC codes at low error rates.', guarantee: 'Complete: always answers', status: 'Verified', licence: 'core, orders 5–8 with qldpc_advanced' },
  { name: 'Relay-BP', classes: 'RelayBpDecoder', use: 'qLDPC codes where plain BP does not converge.', guarantee: 'None; refuses with a typed error', status: 'Verified', licence: 'qldpc_advanced' },
  { name: 'Belief matching', classes: 'DemBeliefMatchingDecoder', use: 'Surface codes where BP can inform the matching weights.', guarantee: 'Exact matching for the BP weights', status: 'Verified', licence: 'accuracy_plus' },
  { name: 'Tensor network', classes: 'TensorNetworkDecoder', use: 'Small codes, when the most likely class is wanted.', guarantee: 'Exact without truncation', status: 'Verified', licence: 'qldpc_advanced' },
  { name: 'Beam searches', classes: 'BeamSearchDecoder, UltraBeamDecoder', use: 'Options, not defaults.', guarantee: 'None; a flag or a refusal', status: 'Verified', licence: 'qldpc_advanced' },
  { name: 'Streaming and windows', classes: 'StreamingDecoder, SlidingWindowDecoder', use: 'Syndrome rounds that arrive over time.', guarantee: 'None beyond faithfulness', status: 'Verified', licence: 'streaming_realtime' },
  { name: 'CUDA kernels', classes: 'CUDABatchDecoder, CUDABpOsdDecoder', use: 'Batches on an NVIDIA GPU.', guarantee: 'Same output as the CPU, measured', status: 'One GPU model', licence: 'gpu' },
  { name: 'Learned predecoders', classes: 'NeuralPredecoder, GNNPredecoder', use: 'Research. No trained model ships.', guarantee: 'None; the output still passes the gate', status: 'Experimental', licence: 'ml' },
  { name: 'Vendor presets', classes: 'IonQSuperionDecoder, PasqalDecoder', use: 'Presets over the generic decoders.', guarantee: 'Those of the decoder selected', status: 'Preset, not calibrated', licence: 'vendor_ionq, vendor_pasqal' },
];

// Stated limits (white paper p. 6, 10, 18 and 25).
const LIMITS = [
  { title: 'No threshold value', text: 'The paper gives crossings on a coarse grid and states no threshold for any decoder.' },
  { title: 'One CPU model, one GPU model', text: 'All CPU measurements come from one Xeon model and all GPU measurements from one Tesla T4, on Linux.' },
  { title: 'No independent reproduction', text: 'The re-verification used the author’s data and tooling on a second host.' },
  { title: 'Construction is slower', text: 'Building a matching decoder takes 5.5 to 8.4 times PyMatching’s time at d ≥ 59.' },
  { title: 'Union-Find on circuit-level models', text: 'It is slow there, 0.01 to 0.27 times PyMatching’s throughput, and less accurate than matching up to d = 21.' },
  { title: 'Not a formal verification', text: 'The proofs are about the algorithms as described, not about every line of the Rust code.' },
];

const GLOSSARY = [
  { term: 'Syndrome', text: 'The outcomes of the parity checks a code measures on its qubits. It does not identify the error; it constrains it.' },
  { term: 'Decoder', text: 'The classical algorithm that turns a syndrome into a correction.' },
  { term: 'Residual-faithful', text: 'A correction c is faithful for a check matrix H and a syndrome s when Hc = s, with arithmetic modulo 2.' },
  { term: 'Residual', text: 'The quantity Hc ⊕ s. It is zero exactly when the correction reproduces the syndrome.' },
  { term: 'Reachable', text: 'A syndrome that some error can produce. For an unreachable syndrome no faithful correction exists, and every decoder must refuse.' },
  { term: 'Complete', text: 'A decoder that always answers when the syndrome is reachable.' },
  { term: 'Logical failure', text: 'A shot where the correction, combined with the real error, changes the encoded state. A faithful correction can still be one.' },
  { term: 'Graph-like', text: 'A check matrix in which every bit is in at most two checks. Matching and Union-Find need this.' },
  { term: 'Hyperedge', text: 'A bit that is in three or more checks. Models with hyperedges go to BP-OSD or BP+LSD.' },
  { term: 'Detector error model', text: 'A list of independent error mechanisms, each with a probability, the detectors it flips and the logical observables it flips. Stim prints it as text.' },
  { term: 'Code-capacity noise', text: 'Each qubit fails independently and the checks are measured perfectly.' },
  { term: 'Circuit-level noise', text: 'Every gate, reset, measurement and idle step of the syndrome-extraction circuit can fail.' },
  { term: 'MAP and MLD', text: 'Two targets. MAP looks for the most likely error. MLD looks for the most likely class of errors and is optimal for the logical error rate.' },
  { term: '[[n, k, d]]', text: 'A code on n qubits with k logical qubits and distance d.' },
  { term: 'Gross code', text: 'The [[144, 12, 12]] bivariate bicycle code used in the qLDPC measurements.' },
  { term: 'Complementary gap', text: 'The extra weight of the best correction that predicts the opposite logical value. A small gap marks an uncertain shot.' },
  { term: 'McNemar z', text: 'A paired statistic: z = (a − b) / √(a + b), where a and b count the shots that only one of two decoders fails. Negative favours QECTOR Mega.' },
  { term: 'Bit-identity', text: 'The same input gives the same output on every vector tier, with any number of threads, and on the GPU paths declared exact.' },
];

export default function HowItWorks() {
  return (
    <>
      <SEO
        title={`How QECTOR Mega v${MEGA_VERSION} Works · Decode Path, Decoders and Limits`}
        description="A plain-language guide to QECTOR Mega v5.0.0: the gate that checks every correction, how to choose a decoder, the eight typed errors, the stated limits and a glossary."
      />

      <PageHero
        eyebrow="How it works"
        title="What happens between a syndrome and a correction."
        lead="A decoder turns the checks your code measured into a correction. This page explains the one rule every decoder in QECTOR Mega obeys, how to choose a decoder, and what the library does not promise."
        actions={
          <>
            <Link to="/getting-started" className="btn-cyan text-sm">
              Run the tutorial
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={WHITE_PAPER.url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Read the white paper
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'The rule', value: 'Hc = s, or a typed error' },
          { label: 'Checked', value: 'In one gate, for every decoder' },
          { label: 'Measured', value: '0 unfaithful in 6.5 M shots' },
          { label: 'Source', value: 'White paper, 29 pages' },
        ]}
      />

      {/* 01 · Three questions */}
      <section className="section-feature section-padding" aria-labelledby="hiw-questions">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-questions"
            index="01"
            eyebrow="The idea"
            heading="Three questions, kept apart."
            description="The syndrome does not identify the error; it constrains it. Many corrections fit one syndrome, so a decoder can be judged in three separate ways. QECTOR Mega answers the first one for you."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {QUESTIONS.map((item, index) => (
              <div key={item.name} className={`concept ${index === 0 ? 'concept--lead' : ''}`}>
                <span className="concept__name">{item.name}</span>
                <h3>{item.question}</h3>
                <p>{item.text}</p>
                <span className="concept__how">{item.how}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · The decode path */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="hiw-path">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-path"
            index="02"
            eyebrow="The decode path"
            heading="Five steps, one way out."
            description="A decoder kernel writes its proposal into a buffer it cannot return. Only the gate can turn that buffer into a correction, and it does so only when the residual is zero."
          />
          <DecodePath />
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>Three classes report failure by a flag, not an exception.</strong>{' '}
              <code>UltraBeamDecoder.decode</code> returns <code>(correction, faithful)</code>, <code>DenseCudaPredecoder</code>{' '}
              returns <code>(corrections, solved)</code>, and <code>MultiBlockTick.tick</code> returns <code>None</code> for a
              failed block. Read the flag before you use the row.
            </p>
          </div>
        </div>
      </section>

      {/* 03 · Decoders */}
      <section id="decoders" className="section-feature section-padding scroll-mt-24" aria-labelledby="hiw-decoders">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-decoders"
            index="03"
            eyebrow="Decoders"
            heading="Choose by what you are decoding."
            description="No single decoder suits every code. Start from your input, then use the table to see what is proved about each family beyond faithfulness, which holds for all of them."
          />
          <DecoderChooser />
          <div className="data-table data-table--stack data-table--wide mt-6" tabIndex={0} role="region" aria-label="Decoder families">
            <table>
              <caption>
                Decoder families in QECTOR Mega {MEGA_VERSION}. “Verified” means measured against a reference on identical
                shots in the release tests.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Family</th>
                  <th scope="col">Use it for</th>
                  <th scope="col">Proved beyond faithfulness</th>
                  <th scope="col">Status</th>
                  <th scope="col">Capability</th>
                </tr>
              </thead>
              <tbody>
                {FAMILIES.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">
                      {row.name}
                      <span className="data-table__sub">{row.classes}</span>
                    </th>
                    <td data-label="Use it for">{row.use}</td>
                    <td data-label="Proved beyond faithfulness">{row.guarantee}</td>
                    <td data-label="Status">{row.status}</td>
                    <td data-label="Capability">
                      <code>{row.licence}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04 · Typed errors */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="hiw-errors">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-errors"
            index="04"
            eyebrow="When it refuses"
            heading="Eight typed errors, each with a next step."
            description="Every refusal is a Python exception that subclasses NativeError, itself a ValueError. Each one tells you whether a retry can succeed."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Typed errors">
            <table>
              <thead>
                <tr>
                  <th scope="col">Exception</th>
                  <th scope="col">Raised when</th>
                  <th scope="col">What to do</th>
                </tr>
              </thead>
              <tbody>
                {TYPED_ERRORS.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">
                      <code>{row.name}</code>
                    </th>
                    <td data-label="Raised when">{row.when}</td>
                    <td data-label="What to do">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 05 · Measured */}
      <section className="section-feature section-padding" aria-labelledby="hiw-measured">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-measured"
            index="05"
            eyebrow="Checked against references"
            heading="The same shots fail, or fewer."
            description="Sparse blossom is checked against PyMatching 2.4.0 on circuit-level surface-code memory experiments. At all 98 test points, from d = 3 to d = 99, both libraries fail exactly the same shots."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            <div className="data-table" tabIndex={0} role="region" aria-label="Failures at p = 0.5 %">
              <table>
                <caption>
                  Logical failures at p = 0.5 %, up to 100,000 shots per point. The counts are identical for
                  SparseBlossomDecoder and PyMatching 2.4.0.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Distance</th>
                    <th scope="col">Failures, both libraries</th>
                  </tr>
                </thead>
                <tbody>
                  {MATCHING_PARITY.map((row) => (
                    <tr key={row.d}>
                      <th scope="row">d = {row.d}</th>
                      <td>{formatCount(row.failures)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ThreadScalingChart />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/evidence" className="btn-cyan text-sm">
              All measurements and reports
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/compare" className="btn-outline text-sm">
              Compare with PyMatching and ldpc
            </Link>
          </div>
        </div>
      </section>

      {/* 06 · Limits */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="hiw-limits">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-limits"
            index="06"
            eyebrow="Limits"
            heading="What the library does not promise."
            description="The limits are stated with the results. These are the ones most likely to affect a decision to use it."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIMITS.map((item) => (
              <div key={item.title} className="limit-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · Glossary */}
      <section id="glossary" className="section-feature section-padding scroll-mt-24" aria-labelledby="hiw-glossary">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            id="hiw-glossary"
            index="07"
            eyebrow="Glossary"
            heading="The terms used on this site."
            description="Short definitions, following the white paper."
          />
          <dl className="glossary">
            {GLOSSARY.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RelatedArticles
        index="08"
        ids={[
          '01QecFoundations', '21QectorMegaV5Architecture', '16DecoderSelection',
          '25SyndromeAudit', '26PairedDecoderBenchmarks',
        ]}
      />
    </>
  );
}
