import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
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
    title: 'Install & Check Offline Licence State',
    summary:
      'Install the prebuilt wheel and confirm the compiled Rust core loads cleanly. The 35-class core capability runs immediately with no licence key.',
    pre: `pip install ${MEGA_INSTALL_SPEC}`,
    code: step1,
    filename: 'step1_check.py',
    output: `qector_mega: 5.0.0
license_info: {'valid': True, 'error': None, 'tier': 'community', 'features': ['core'], ...}`,
    outputNote: 'The dictionary goes on with the licence fields (id, dates, seats), all empty without a key.',
  },
  {
    n: '02',
    title: 'First Checked Decode (H·c = s mod 2)',
    summary:
      'Build a distance-5 repetition code, pass a uint8 NumPy syndrome array (Python lists raise TypeError), and verify that UnionFindDecoder and SparseBlossomDecoder both satisfy the residual faithfulness invariant.',
    code: step2,
    filename: 'step2_first_decode.py',
    output: `UnionFindDecoder [0 0 1 0 0]
SparseBlossomDecoder [0 0 1 0 0]`,
  },
  {
    n: '03',
    title: 'Decode a Stim Surface-Code DEM (Correlated MWPM)',
    summary:
      'Feed a Stim Detector Error Model straight into DemDecoder.from_dem_str() with correlated matching enabled and score predicted logical observables directly in batch.',
    pre: 'pip install stim',
    code: step3,
    filename: 'step3_stim_dem.py',
    output: 'logical errors (correlated SparseBlossom): 6 / 2000',
    outputNote: 'The sampler seed is fixed, so stim 1.16.0 reproduces this count.',
  },
  {
    n: '04',
    title: 'Non-Graphlike Decoding with Overflow-Free BP-OSD',
    summary:
      'Any check matrix with qubit degree > 2 is a hypergraph. Use BPOSDDecoder or BpLsdDecoder (orders 0–4 included in Community core) with tabulated φ(x) = -ln tanh(x/2) that never overflows in binary64.',
    code: step4,
    filename: 'step4_bposd.py',
    output: 'H shape=(8, 17), syndrome weight=4, correction weight=2, syndrome faithful',
  },
  {
    n: '05',
    title: 'Scale Sweeps with the Built-In Sinter Plugin',
    summary:
      'Pass custom_decoders=qector_decoders() from qector_mega.sinter_plugin into sinter.collect() to decode bit-packed shots natively across workers (8 registered decoders).',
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
        title={`Getting Started · QECTOR Mega v${MEGA_VERSION}`}
        description="15-minute hands-on tutorial for QECTOR Mega v5.0.0: install qector-mega==5.0.0, checked decoding, Stim DemDecoder with correlations, overflow-free BP-OSD, and Sinter."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow-pill mb-5">15-Minute Hands-On Guide · qector_mega v{MEGA_VERSION}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Getting Started" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Five runnable steps covering the Community <code className="font-mono text-cyan-200">core</code> workflow
            in <code className="font-mono text-cyan-200">qector_mega {MEGA_VERSION}</code>, no licence key required.
            Requires Python 3.9–3.13 and NumPy ≥ 1.24. Every script below was run against the released wheel, and
            its output is shown under it.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            If <code className="font-mono text-cyan-200">pip</code> answers “No matching distribution found”, see{' '}
            <Link to="/installer#troubleshooting" className="link-accent">
              installation troubleshooting
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {STEPS.map((s) => (
            <div key={s.n} className="card-surface">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-300/15 text-cyan-200 border border-cyan-300/30 whitespace-nowrap">
                  Step {s.n}
                </span>
                <h2 className="text-xl font-bold text-slate-100">{s.title}</h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">{s.summary}</p>
              {s.pre && <CodeBlock code={s.pre} language="bash" />}
              <CodeBlock code={s.code.trim()} language="python" filename={s.filename} />
              <CodeBlock code={s.output} language="output" className="!mb-0" />
              {s.outputNote && <p className="mt-2.5 text-xs text-slate-400">{s.outputNote}</p>}
            </div>
          ))}

          <div className="card-featured flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-50 mb-1">Next: Read the 52-Page User Manual</h2>
              <p className="text-sm text-slate-300">
                Dive into typed exceptions, SoftOutputDecoder complementary gaps, GPU f64 parity, and QM4 activation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={MEGA_ZENODO_RECORDS[2].url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyan text-sm"
              >
                User Manual PDF (DOI)
              </a>
              <Link to="/technical-reference" className="btn-outline text-sm">
                API Index (159)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
