import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import CodeBlock from '../components/CodeBlock';
import { CAPABILITY_GROUPS, LICENSING } from '../lib/pricing';
import { MEGA_INSTALL_SPEC, MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { AlertTriangle, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';

const TYPED_ERRORS = [
  ['NativeError(ValueError)', 'Base class for all native QECTOR Mega errors; never silently returns an unfaithful correction.'],
  ['LengthMismatchError', 'Syndrome, weight, or check-matrix vector length does not match the constructed code dimensions.'],
  ['ConfigError', 'Invalid constructor parameter (e.g. non-positive weights, out-of-range OSD order, or malformed DEM).'],
  ['TimeoutError', 'Decode call exceeded its declared latency budget (omitted from __all__ to avoid shadowing builtins).'],
  ['ResourceExhaustedError', 'Workspace, memory, or iteration resource limit exceeded.'],
  ['DecodeError / SearchExhaustedError', 'Decoder refused the shot cleanly instead of emitting an unfaithful correction (37 typed refusals in 6.5M r6 shots).'],
  ['UnreachableError', 'Syndrome lies outside the column space im(H) over GF(2) · algebraically impossible to satisfy.'],
  ['HardwareError', 'CUDA/OpenCL/FPGA device initialization or runtime fault.'],
  ['CancelledError / IonQError', 'Cancelled streaming/server job or IonQ preset-specific error.'],
];

const ERROR_HANDLING_CODE = `import numpy as np
import qector_mega as qm

dec = qm.SparseBlossomDecoder([[0, 1], [1, 2], [2, 3], [3, 4]], n_qubits=5)

try:
    # Always pass contiguous uint8 NumPy arrays (Python lists raise TypeError)
    corr = dec.decode(np.array([0, 1, 0, 0], dtype=np.uint8))
except qm.UnreachableError:
    print("Syndrome is outside im(H) over GF(2)")
except qm.DecodeError as exc:
    print("Typed refusal (never an unfaithful correction):", exc)`;

const SOFT_OUTPUT_CODE = `import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated("surface_code:rotated_memory_z", distance=5, rounds=5, after_clifford_depolarization=0.003)
dem = circuit.detector_error_model(decompose_errors=True)
soft = qm.SoftOutputDecoder.from_dem_str(str(dem))

dets, obs = circuit.compile_detector_sampler(seed=42).sample(100, separate_observables=True)
pred, gap = soft.decode_with_gap(dets[0].astype(np.uint8))
print("Predicted observable:", pred, "Complementary gap (nats):", gap)`;

export default function Manual() {
  return (
    <>
      <SEO
        title={`User Manual · QECTOR Mega v${MEGA_VERSION}`}
        description="Web companion to the 52-page QECTOR Mega v5.0.0 User Manual (DOI 10.5281/zenodo.25175013): residual faithfulness contract, typed NativeError exceptions, 12 capabilities, SoftOutput, Sinter, and QM4 offline licensing."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">52-Page User Manual · DOI {MEGA_ZENODO_RECORDS[2].doi}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text={`QECTOR Mega v${MEGA_VERSION} User Manual`} triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl mb-7">
            Operational guide to <code className="font-mono text-cyan-200">{MEGA_INSTALL_SPEC}</code>. For the complete
            normative 52-page PDF edition, download the archival Zenodo deposit below.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
              <BookOpen size={16} aria-hidden="true" />
              Download 52-Page PDF (Zenodo)
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <Link to="/technical-reference" className="btn-outline text-sm">
              159-Entry API Index
            </Link>
            <Link to="/getting-started" className="btn-outline text-sm">
              15-Min Tutorial
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Core Contract */}
          <div className="card-surface space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
              <ShieldCheck size={15} aria-hidden="true" />
              Core Correctness Invariant
            </div>
            <h2 className="text-2xl font-bold text-slate-100">Type-Enforced Residual Faithfulness &amp; Strict Inputs</h2>
            <ul className="space-y-2.5 text-sm text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-slate-100">GF(2) gate in Rust:</strong> Every decoder wraps its output in{' '}
                <code className="text-cyan-200">UnverifiedCorrection</code> and passes it through a parity check before
                emitting <code className="text-cyan-200">Correction</code>. Only three documented flag-reporting APIs
                return status flags instead of raising: <code className="text-cyan-200">UltraBeamDecoder.decode</code>{' '}
                → <code className="text-slate-200">(correction, faithful)</code>,{' '}
                <code className="text-cyan-200">DenseCudaPredecoder</code> →{' '}
                <code className="text-slate-200">(corrections, solved)</code>, and{' '}
                <code className="text-cyan-200">MultiBlockTick.tick</code> → <code className="text-slate-200">None</code>{' '}
                on a failed block.
              </li>
              <li>
                <strong className="text-slate-100">NumPy uint8 contract:</strong> Pass{' '}
                <code className="text-cyan-200">np.ndarray</code> with <code className="text-cyan-200">dtype=np.uint8</code>{' '}
                (NumPy &gt;= 1.24). Python lists raise <code className="text-gold-300">TypeError</code>.
              </li>
              <li>
                <strong className="text-slate-100">No CLI script:</strong> <code className="text-cyan-200">qector_mega</code>{' '}
                is a Python library module with built-in Sinter plugin (<code className="text-cyan-200">qector_mega.sinter_plugin</code>),
                Qiskit adapter (<code className="text-cyan-200">qector_mega.qiskit_adapter</code>), MCP server, and gRPC server.
              </li>
            </ul>
          </div>

          {/* Typed Error Hierarchy */}
          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Typed Error Hierarchy</h2>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Typed error hierarchy">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-800 font-mono uppercase text-cyan-300">
                    <th className="py-2.5 pr-4">Exception Class</th>
                    <th className="py-2.5">Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-slate-300">
                  {TYPED_ERRORS.map(([name, desc]) => (
                    <tr key={name} className="align-top">
                      <td className="py-2.5 pr-4 font-mono text-gold-300 whitespace-nowrap">{name}</td>
                      <td className="py-2.5 leading-relaxed">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <CodeBlock code={ERROR_HANDLING_CODE} language="python" filename="error_handling.py" />
          </div>

          {/* Soft Output */}
          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Complementary-Gap Soft Output</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              <code className="text-cyan-200">SoftOutputDecoder</code> returns both the predicted observable flip and
              the complementary gap in nats. At d=11, p=0.3%, post-selecting out the lowest 1% of gaps cuts LER from{' '}
              <code className="text-cyan-200">2.5e-4</code> to <code className="text-cyan-200">5e-6</code>.
            </p>
            <div className="p-3.5 rounded-xl bg-gold-400/5 border border-gold-400/20 flex items-start gap-2.5 text-xs text-slate-300">
              <AlertTriangle size={15} className="text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Calibration caveat:</strong> Observed failure rates exceed raw complementary-gap probability
                predictions above ~3 nats (1.4–7.6× between 4 and 14 nats). Use gaps as a ranking score for
                post-selection, or calibrate empirically on your circuit.
              </span>
            </div>
            <CodeBlock code={SOFT_OUTPUT_CODE} language="python" filename="soft_output.py" />
          </div>

          {/* 12 Capabilities & Offline Licensing */}
          <div className="card-surface space-y-4">
            <h2 className="text-2xl font-bold text-slate-100">Offline QM4 Capabilities &amp; Activation</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Resolution precedence:{' '}
              {LICENSING.keyResolutionOrder.map((src, i) => (
                <span key={src}>
                  <code className="text-cyan-200 text-xs">{src}</code>
                  {i < LICENSING.keyResolutionOrder.length - 1 ? ' → ' : ''}
                </span>
              ))}
              . Every capability below is checked locally in Rust:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CAPABILITY_GROUPS.map((c) => (
                <div key={c.id} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-xs font-bold text-cyan-200 mb-1">{c.name}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{c.summary}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              Need an evaluation or commercial <code className="text-gold-300">QM4..</code> token? Contact{' '}
              <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
