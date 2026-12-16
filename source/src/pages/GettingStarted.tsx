import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import { ArrowRight, ExternalLink } from 'lucide-react';
import RelatedArticles from '../components/RelatedArticles';
import PageHero from '../components/PageHero';
import CodeBlock from '../components/CodeBlock';
import { MEGA_INSTALL_SPEC, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import step1 from '../content/tutorial/step1.py?raw';
import step2 from '../content/tutorial/step2.py?raw';
import step3 from '../content/tutorial/step3.py?raw';
import step4 from '../content/tutorial/step4.py?raw';
import step5 from '../content/tutorial/step5.py?raw';

interface Step {
  n: string;
  title: string;
  summary: string;
  /** Shell command to run first. */
  pre?: string;
  code: string;
  filename: string;
  /** What the script printed with qector-mega 5.0.0, stim 1.16.0 and sinter 1.16.0. */
  output: string;
  outputNote?: string;
}

const STEPS: Step[] = [
  {
    n: '01',
    title: 'Install, and read the licence state',
    summary:
      'Install the wheel and check that the compiled extension loads. With no key the tier is “community”, and the 35 core classes are ready to use.',
    pre: `pip install ${MEGA_INSTALL_SPEC}`,
    code: step1,
    filename: 'step1_check.py',
    output: `qector_mega: 5.0.0
license_info: {'valid': True, 'error': None, 'tier': 'community', 'features': ['core'], ...}`,
    outputNote: 'The dictionary goes on with the licence fields (id, dates, seats), all empty without a key.',
  },
  {
    n: '02',
    title: 'Decode one syndrome, and check the answer',
    summary:
      'Build a distance-5 repetition code and pass its syndrome as a NumPy uint8 array (a Python list raises TypeError). Two decoders return a correction, and each one reproduces the syndrome.',
    code: step2,
    filename: 'step2_first_decode.py',
    output: `UnionFindDecoder [0 0 1 0 0]
SparseBlossomDecoder [0 0 1 0 0]`,
  },
  {
    n: '03',
    title: 'Decode a surface code from Stim',
    summary:
      'Give DemDecoder the detector error model that Stim prints, switch correlated matching on, and count how many of 2,000 shots end in a logical error.',
    pre: 'pip install stim',
    code: step3,
    filename: 'step3_stim_dem.py',
    output: 'logical errors (correlated SparseBlossom): 6 / 2000',
    outputNote: 'The sampler seed is fixed, so stim 1.16.0 reproduces this count.',
  },
  {
    n: '04',
    title: 'Decode a code that matching cannot handle',
    summary:
      'When a qubit sits in more than two checks, matching no longer applies. BPOSDDecoder runs belief propagation, then OSD, and always returns a correction when one exists. Orders 0 to 4 need no key.',
    code: step4,
    filename: 'step4_bposd.py',
    output: 'H shape=(8, 17), syndrome weight=4, correction weight=2, syndrome faithful',
  },
  {
    n: '05',
    title: 'Run a sweep with sinter',
    summary:
      'Pass custom_decoders=qector_decoders() to sinter.collect and name a decoder such as qector_sparse. sinter then samples, decodes and counts errors across worker processes.',
    pre: 'pip install sinter stim',
    code: step5,
    filename: 'step5_sinter.py',
    output: `{'d': 3, 'p': 0.002} 0 / 2000
{'d': 3, 'p': 0.004} 5 / 2000
{'d': 5, 'p': 0.002} 1 / 2000
{'d': 5, 'p': 0.004} 2 / 2000`,
    outputNote: 'One example run. Sinter draws fresh samples, so the error counts change from run to run.',
  },
];

export default function GettingStarted() {
  return (
    <>
      <SEO
        title={`Getting started · QECTOR Mega v${MEGA_VERSION}`}
        description="A 15-minute tutorial for QECTOR Mega v5.0.0 in five runnable scripts, each shown with the output it printed. No licence key is needed."
      />

      <PageHero
        narrow
        eyebrow="Tutorial"
        title="Five scripts, fifteen minutes, no licence key."
        lead={
          <>
            Each step is a complete script with the output it printed against the released wheel. You need CPython 3.9
            to 3.13 and NumPy 1.24 or later. If <code className="font-mono text-cyan-200">pip</code> answers “No
            matching distribution found”, see{' '}
            <Link to="/installer#troubleshooting" className="link-accent">
              installation troubleshooting
            </Link>
            .
          </>
        }
        actions={
          <>
            <a href="#step-01" className="btn-cyan text-sm">
              Start with step 1
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link to="/how-it-works" className="btn-outline text-sm">
              How it works first
            </Link>
          </>
        }
        facts={[
          { label: 'Steps', value: '5, each runnable alone' },
          { label: 'Licence key', value: 'Not needed' },
          { label: 'Also installs', value: 'stim and sinter, from step 3' },
          { label: 'Outputs', value: 'Printed by the 5.0.0 wheel' },
        ]}
      />

      <section className="section-padding pb-8" aria-label="Steps of the tutorial">
        <div className="max-w-6xl mx-auto">
          <ol className="jump">
            {STEPS.map((step) => (
              <li key={step.n}>
                <a href={`#step-${step.n}`}>
                  {step.n} · {step.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto">
          <ol className="tutorial">
            {STEPS.map((step) => (
              <li key={step.n} id={`step-${step.n}`} className="scroll-mt-28">
                <div className="tutorial__intro">
                  <span className="tutorial__n">{step.n}</span>
                  <h2>{step.title}</h2>
                  <p>{step.summary}</p>
                  {step.outputNote && <p className="tutorial__note">{step.outputNote}</p>}
                </div>
                <div className="tutorial__code">
                  {step.pre && <CodeBlock code={step.pre} language="bash" />}
                  <CodeBlock code={step.code.trim()} language="python" filename={step.filename} />
                  <CodeBlock code={step.output} language="output" className="!mb-0" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="tutorial-next">
        <div className="max-w-6xl mx-auto">
          <h2 id="tutorial-next" className="sub-head">
            Where to go next
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/manual" className="concept concept--link">
              <span className="concept__name">Manual</span>
              <h3>Data types, errors and batches</h3>
              <p>What to pass in, what comes back, and the symptoms people meet first.</p>
            </Link>
            <Link to="/how-it-works#decoders" className="concept concept--link">
              <span className="concept__name">Decoders</span>
              <h3>Choose a decoder for your code</h3>
              <p>Fifteen decoder families, with what is proved about each and the capability it needs.</p>
            </Link>
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="concept concept--link">
              <span className="concept__name">
                PDF <ExternalLink size={12} className="inline" aria-hidden="true" />
              </span>
              <h3>The 52-page user manual</h3>
              <p>Sixteen executed examples, the full API index and the benchmarking method.</p>
            </a>
          </div>
        </div>
      </section>

      <RelatedArticles
        ids={[
          '01QecFoundations', '13DemPipeline', '30HandlingDecoderErrors',
          '25SyndromeAudit', '21QectorMegaV5Architecture', '26PairedDecoderBenchmarks',
        ]}
      />
    </>
  );
}
