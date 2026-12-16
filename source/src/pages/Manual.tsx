import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import CodeBlock from '../components/CodeBlock';
import { MEGA_INSTALL_SPEC, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { TYPED_ERRORS } from '../lib/results';

// Data model of the library (user manual, Part II § 1).
const DATA_MODEL = [
  ['Code', 'list of lists, plus n_qubits', 'One list of qubit indices per check. Row i of the parity-check matrix H has ones in those columns.'],
  ['Syndrome', 'uint8 array, shape (n_checks,)', 'One byte per check, 0 or 1. Another value is a ConfigError; another length is a LengthMismatchError.'],
  ['Batch', 'uint8 array, shape (shots, n_checks)', 'C-contiguous. Use numpy.ascontiguousarray(x, dtype=numpy.uint8) when in doubt.'],
  ['Correction', 'uint8 array, shape (n_qubits,)', 'One byte per qubit. Returned only when H·c = s (mod 2).'],
  ['Detection events', 'uint8 array, shape (shots, num_detectors)', 'For DemDecoder. Detectors keep the index order of the Stim model.'],
  ['Packed events', 'uint8 array, shape (shots, ⌈num_detectors / 8⌉)', 'The Stim and sinter layout: numpy.packbits(…, bitorder="little"). Padding bits must be zero.'],
  ['Observables', 'uint8 array, shape (shots, num_observables)', 'The predicted logical flips, unpacked or packed the same way.'],
];

const ERRORS_CODE = `import numpy as np
import qector_mega as qm

dec = qm.SparseBlossomDecoder([[0, 1], [1, 2], [2, 3], [3, 4]], n_qubits=5)

for syndrome in ([0, 1, 0, 0], [0, 1, 0], [0, 2, 0, 0]):
    try:
        print("correction:", dec.decode(np.array(syndrome, dtype=np.uint8)))
    except qm.NativeError as exc:          # every engine failure is a NativeError
        print(type(exc).__name__ + ":", exc)

try:
    dec.decode([0, 1, 0, 0])               # a list, not an array
except TypeError as exc:
    print("TypeError:", exc)`;

// What errors.py printed with the 5.0.0 wheel.
const ERRORS_OUTPUT = `correction: [1 1 0 0 0]
LengthMismatchError: length mismatch: expected 4, got 3
ConfigError: non-binary syndrome bit at index 1: got 2
TypeError: argument 'syndrome': 'list' object cannot be converted to 'PyArray<T, D>'`;

const BATCH_CODE = `import numpy as np
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(9)
dec = qm.UnionFindDecoder(checks, n_qubits=n)      # build once, reuse

rng = np.random.default_rng(7)
errors = (rng.random((10_000, n)) < 0.05).astype(np.uint8)
H = np.zeros((len(checks), n), dtype=np.uint8)
for row, qubits in enumerate(checks):
    H[row, qubits] = 1
syndromes = np.ascontiguousarray((errors @ H.T) % 2, dtype=np.uint8)

corrections = dec.batch_decode(syndromes)          # (shots, n_qubits)
faithful = np.array_equal((corrections @ H.T) % 2, syndromes)
print(corrections.shape, "all faithful:", faithful)`;

const BATCH_OUTPUT = `(10000, 9) all faithful: True`;

const THREADS = [
  ['QECTOR_THREADS', 'Size of the worker pool, 1 to 256. Read when the pool is created, at the first batch call.'],
  ['set_batch_threads(n)', 'The same from Python, before the first batch call. It wins over the variable.'],
  ['QECTOR_BATCH_PARALLEL_THRESHOLD', 'Batches below this many rows run on one thread. Default 32.'],
  ['QECTOR_BATCH_CHUNK_SHOTS', 'Shots per work item. Default 512.'],
  ['pool_status(), pool_threads()', 'Whether the pool exists, and its size.'],
];

// Example 08 of the user manual, with the output printed on its page 15.
const SOFT_CODE = `import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z", distance=5, rounds=5,
    after_clifford_depolarization=0.005, before_round_data_depolarization=0.005,
    before_measure_flip_probability=0.005, after_reset_flip_probability=0.005)
dem = circuit.detector_error_model(decompose_errors=True)
dets, obs = circuit.compile_detector_sampler(seed=7).sample(20_000, separate_observables=True)
packed = np.packbits(dets, axis=1, bitorder="little")

soft = qm.SoftOutputDecoder.from_dem_str(str(dem))
pred, gaps = soft.decode_batch_packed_with_gaps(packed, soft.num_detectors)
wrong = (pred[:, 0] & 1) != obs[:, 0]

for threshold in (0.0, 2.0, 5.0, 8.0):
    keep = gaps.min(axis=1) >= threshold
    print(f"{threshold:4.1f} nats  kept {keep.mean():7.2%}  "
          f"error rate {wrong[keep].mean():.2e}  ({int(wrong[keep].sum())} of {int(keep.sum())})")`;

const SOFT_ROWS = [
  ['0.0', '100.00 %', '1.31 × 10⁻²', '262 of 20,000'],
  ['2.0', '96.89 %', '5.78 × 10⁻³', '112 of 19,378'],
  ['5.0', '87.28 %', '8.02 × 10⁻⁴', '14 of 17,455'],
  ['8.0', '70.38 %', '7.10 × 10⁻⁵', '1 of 14,076'],
];

// Symptoms and causes (user manual, Part IV).
const TROUBLE = [
  {
    title: 'Calling a decoder',
    rows: [
      ['TypeError: argument ‘syndrome’ …', 'The input is a list, or an array of another dtype or rank. Pass numpy.asarray(x, dtype=numpy.uint8); batches must be 2-D and C-contiguous.'],
      ['ConfigError: non-binary syndrome', 'A byte other than 0 or 1. A packed array was probably passed to an unpacked method.'],
      ['ConfigError mentioning a hyperedge', 'The code is not graph-like. Use one sector, a BP decoder, or hyperedge_policy="best_effort_verified".'],
      ['UnreachableError', 'No correction reproduces this syndrome, or the kernel’s answer failed the check. Test the syndrome with gf2_solve; try a BP decoder with OSD.'],
      ['SearchExhaustedError from Relay-BP', 'No leg converged. Raise max_legs, or use method="relay_bp_lsd" on a detector error model for a guaranteed completion.'],
      ['Every observable prediction is wrong', 'Detector order. Keep the detector order of the Stim model; packed input must be little-endian within each byte.'],
      ['stats(): ‘dict’ object is not callable', 'stats is a property on the Union-Find and matching classes, and a method on DemDecoder, BpLsdDecoder and HybridCascadeDecoder.'],
    ],
  },
  {
    title: 'Performance',
    rows: [
      ['Batch decoding uses one core', 'The batch is below the parallel threshold of 32 rows, or the pool was created with one thread. Check pool_status().'],
      ['QECTOR_THREADS has no effect', 'It is read when the pool is created. Set it before the first batch call, or call resize_batch_pool(n).'],
      ['sinter is slower with more workers than cores', 'Each worker process owns a pool. Set QECTOR_THREADS=1.'],
      ['Building a large DemDecoder is slow', 'Expected in 5.0.0. Build once per model and reuse the object; never construct inside the shot loop.'],
      ['Single-shot calls are slower than expected', 'Each call pays for crossing into the extension. Use the batch methods, or decode_into with a reused output array.'],
    ],
  },
  {
    title: 'Licence, GPU and servers',
    rows: [
      ['A key is set but gated classes still refuse', 'Read license_info(): valid is False and error gives the reason (malformed, expired, wrong machine, major version).'],
      ['The licence file is ignored', 'QECTOR_LICENSE_KEY wins over QECTOR_LICENSE_FILE, which wins over the default file. Unset the earlier source.'],
      ['CUDABatchDecoder.is_available() is False', 'No device, no driver, or the CUDA headers were not found. probe_backends() gives the reason for each back end.'],
      ['gRPC refuses to bind 0.0.0.0', 'By design: loopback only unless QECTOR_GRPC_INSECURE_BIND=1. The servers have no authentication or TLS of their own.'],
    ],
  },
];

// What changes for someone who knows QECTOR Decoder v3 (user manual, Part I § 2, updated for the PyPI release).
const FROM_V3 = [
  ['Install', 'pip install qector-decoder-v3', `pip install ${MEGA_INSTALL_SPEC}`],
  ['Import', 'import qector_decoder_v3', 'import qector_mega'],
  ['Syndromes', 'Lists accepted', 'NumPy uint8 arrays; a list is a TypeError'],
  ['Stim', 'DemModel.from_stim(dem).make_decoder("blossom")', 'DemDecoder.from_dem_str(str(dem), method="sparse_blossom")'],
  ['sinter', 'decoders=["qector_blossom"]', 'custom_decoders=qector_decoders(), names such as qector_sparse'],
  ['BP-OSD', 'BpOsdDecoder(H, …, bp_method="relay")', 'BPOSDDecoder(checks, n, p, …); Relay-BP is its own class'],
  ['Command line', 'qector decode, qector bench, qector-doctor', 'None. Use probe_backends(), build_info() and the servers'],
  ['Licence', 'PolyForm Noncommercial; commercial keys', 'Proprietary; signed capability tokens'],
];

const EXTRA_ERRORS = [
  { name: 'DecodeError', when: 'Any other decode failure reported by a back end. SearchExhaustedError is a subclass.', action: 'Read the message.' },
  { name: 'IonQError', when: 'A failure of the IonQ preset classes.', action: 'Read the message.' },
];

export default function Manual() {
  const manual = MEGA_ZENODO_RECORDS[2];
  return (
    <>
      <SEO
        title={`User manual · QECTOR Mega v${MEGA_VERSION}`}
        description={`Use the QECTOR Mega v${MEGA_VERSION} Python API to prepare syndromes, decode batches, handle errors and interpret soft output. Includes the complete PDF manual.`}
      />

      <PageHero
        narrow
        eyebrow="User manual"
        title={`QECTOR Mega v${MEGA_VERSION} user manual`}
        lead={
          <>
            This guide covers input types, error handling, batches, threads and soft output. The{' '}
            <Link to="/license/" className="link-accent">QECTOR Mega licence</Link> covers the proprietary v5 package. The PDF on Zenodo is the complete reference. It was written before the
            PyPI release and the Windows and macOS builds, so follow the{' '}
            <Link to="/installer" className="link-accent">
              installation page
            </Link>{' '}
            for those.
          </>
        }
        actions={
          <>
            <a href={manual.url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <BookOpen size={16} aria-hidden="true" />
              Download the PDF
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/technical-reference" className="btn-outline text-sm">
              API index
            </Link>
            <Link to="/getting-started" className="btn-outline text-sm">
              Tutorial
            </Link>
          </>
        }
        facts={[
          { label: 'Length', value: '52 pages, 16 examples' },
          { label: 'API covered', value: '65 classes, 83 functions' },
          { label: 'DOI', value: manual.doi },
          { label: 'Examples', value: 'Run without a key' },
        ]}
      />

      {/* 01 · Data model */}
      <section className="section-feature section-padding" aria-labelledby="manual-data">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-data"
            index="01"
            eyebrow="Data in, data out"
            heading="Everything is a NumPy uint8 array."
            description="A code is a list of checks, each check being the list of qubits it touches. Syndromes go in and corrections come out as byte arrays. A Python list is rejected with a TypeError before the decoder runs."
          />
          <div className="data-table data-table--stack data-table--wide" tabIndex={0} role="region" aria-label="Data model">
            <table>
              <thead>
                <tr>
                  <th scope="col">Object</th>
                  <th scope="col">Python type</th>
                  <th scope="col">Rule</th>
                </tr>
              </thead>
              <tbody>
                {DATA_MODEL.map(([name, type, rule]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td data-label="Python type">
                      <code>{type}</code>
                    </td>
                    <td data-label="Rule">{rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note mt-4">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>Three classes report failure with a flag instead of an exception.</strong>{' '}
              <code>UltraBeamDecoder.decode</code> returns <code>(correction, faithful)</code>,{' '}
              <code>DenseCudaPredecoder</code> returns <code>(corrections, solved)</code>, and{' '}
              <code>MultiBlockTick.tick</code> returns <code>None</code> for a block that failed. Read the flag before
              you use the row.
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Errors */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="manual-errors">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-errors"
            index="02"
            eyebrow="Errors"
            heading="One family of exceptions, each saying what to do next."
            description="Every failure of the engine is a subclass of NativeError, itself a ValueError. Catch NativeError to handle them all, or a subclass to react to one cause."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-3">
              <CodeBlock code={ERRORS_CODE} language="python" filename="errors.py" />
              <CodeBlock code={ERRORS_OUTPUT} language="text" filename="output" />
            </div>
            <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Typed exceptions">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Exception</th>
                    <th scope="col">Raised when</th>
                    <th scope="col">What to do</th>
                  </tr>
                </thead>
                <tbody>
                  {[...TYPED_ERRORS, ...EXTRA_ERRORS].map((error) => (
                    <tr key={error.name}>
                      <th scope="row">
                        <code>{error.name}</code>
                      </th>
                      <td data-label="Raised when">{error.when}</td>
                      <td data-label="What to do">{error.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-3xl">
            <code className="text-cyan-200">qector_mega.TimeoutError</code> is the package’s own class, not Python’s
            builtin of the same name. It is left out of <code className="text-cyan-200">from qector_mega import *</code>{' '}
            so that it cannot shadow the builtin: catch it as <code className="text-cyan-200">qm.TimeoutError</code>.
          </p>
        </div>
      </section>

      {/* 03 · Batches and threads */}
      <section className="section-feature section-padding" aria-labelledby="manual-batches">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-batches"
            index="03"
            eyebrow="Batches and threads"
            heading="Build the decoder once, then decode in batches."
            description="Batch calls run on one worker pool per process. They are all-or-nothing: if one row cannot be decoded, the call raises and names the lowest failing row. Results are identical for any thread count."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-3">
              <CodeBlock code={BATCH_CODE} language="python" filename="batch.py" />
              <CodeBlock code={BATCH_OUTPUT} language="text" filename="output" />
            </div>
            <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Thread pool controls">
              <table>
                <caption>Controls of the worker pool.</caption>
                <thead>
                  <tr>
                    <th scope="col">Control</th>
                    <th scope="col">Effect</th>
                  </tr>
                </thead>
                <tbody>
                  {THREADS.map(([name, effect]) => (
                    <tr key={name}>
                      <th scope="row">
                        <code>{name}</code>
                      </th>
                      <td data-label="Effect">{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Soft output */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="manual-soft">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-soft"
            index="04"
            eyebrow="Soft output"
            heading="Keep the confident shots, discard the doubtful ones."
            description="SoftOutputDecoder returns the complementary gap with each prediction: the extra weight, in nats, of the best correction that predicts the opposite logical value. Raising the threshold keeps fewer shots and lowers their error rate."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <CodeBlock code={SOFT_CODE} language="python" filename="soft_output.py" />
            <div>
              <div className="data-table" tabIndex={0} role="region" aria-label="Post-selection by gap threshold">
                <table>
                  <caption>Output printed in the user manual, page 15: d = 5, 20,000 shots.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Threshold (nats)</th>
                      <th scope="col">Shots kept</th>
                      <th scope="col">Error rate of kept shots</th>
                      <th scope="col">Failures</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOFT_ROWS.map(([threshold, kept, rate, count]) => (
                      <tr key={threshold}>
                        <th scope="row">{threshold}</th>
                        <td>{kept}</td>
                        <td>{rate}</td>
                        <td>{count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="note mt-4">
                <AlertTriangle size={18} aria-hidden="true" />
                <p>
                  <strong>The gap is a ranking, not a probability.</strong> In the release tests, 1 / (1 + exp(gap))
                  overstated confidence above about 3 nats: between 4 and 14 nats the observed failure rate was 1.4 to
                  7.6 times the predicted one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Troubleshooting */}
      <section className="section-feature section-padding" aria-labelledby="manual-trouble">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-trouble"
            index="05"
            eyebrow="Troubleshooting"
            heading="Symptoms seen in the release tests, with their causes."
            description={
              <>
                Installation problems are on the{' '}
                <Link to="/installer#troubleshooting" className="link-accent">
                  installation page
                </Link>
                .
              </>
            }
          />
          <div className="space-y-8">
            {TROUBLE.map((group) => (
              <div key={group.title}>
                <h3 className="sub-head">{group.title}</h3>
                <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label={`Troubleshooting: ${group.title}`}>
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Symptom</th>
                        <th scope="col">Cause and remedy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map(([symptom, remedy]) => (
                        <tr key={symptom}>
                          <th scope="row">{symptom}</th>
                          <td data-label="Cause and remedy">{remedy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · From v3 */}
      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="manual-v3" data-nosnippet="">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="manual-v3"
            index="06"
            eyebrow="Coming from Decoder v3"
            heading="A separate package with its own API."
            description="QECTOR Mega does not replace qector-decoder-v3 in place. These are the differences you meet first."
          />
          <div className="data-table data-table--stack data-table--wide" tabIndex={0} role="region" aria-label="Differences between QECTOR Decoder v3 and QECTOR Mega 5">
            <table>
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col">QECTOR Decoder v3</th>
                  <th scope="col">QECTOR Mega {MEGA_VERSION}</th>
                </tr>
              </thead>
              <tbody>
                {FROM_V3.map(([topic, before, now]) => (
                  <tr key={topic}>
                    <th scope="row">{topic}</th>
                    <td data-label="QECTOR Decoder v3">
                      <code>{before}</code>
                    </td>
                    <td data-label={`QECTOR Mega ${MEGA_VERSION}`}>
                      <code>{now}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/pricing#pricing-activate" className="btn-outline text-sm">
              Licensing and tokens
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/how-it-works" className="btn-outline text-sm">
              How it works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
