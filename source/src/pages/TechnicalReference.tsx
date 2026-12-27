import { useState } from 'react';
import sinterExample from '../content/tutorial/step5.py?raw';
import { SEO } from '../lib/seo';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import ApiIndex from '../components/ApiIndex';
import CodeBlock from '../components/CodeBlock';
import { MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';

interface RefEntry {
  id: string;
  name: string;
  capability: string;
  signature: string;
  summary: string;
  example: string;
}

const FEATURED_API: RefEntry[] = [
  {
    id: 'sparse-blossom',
    name: 'SparseBlossomDecoder',
    capability: 'core, no key',
    signature: 'SparseBlossomDecoder(check_to_qubits, n_qubits=None, edge_weights=None)',
    summary:
      'Exact minimum-weight matching for graph-like codes. It fails exactly the shots PyMatching 2.4.0 fails at 98 of 98 circuit-noise points, d\u00a0=\u00a03 to 99, with a median per-shot latency 1.58 times lower.',
    example: `import numpy as np, qector_mega as qm
dec = qm.SparseBlossomDecoder([[0, 1], [1, 2], [2, 3]], n_qubits=4)
corr = dec.decode(np.array([0, 1, 0], dtype=np.uint8))`,
  },
  {
    id: 'dem-decoder',
    name: 'DemDecoder',
    capability: 'core, no key',
    signature: 'DemDecoder.from_dem_str(text, method="sparse_blossom", enable_correlations=False, osd_order=None, osd_method=None)',
    summary:
      'Builds a decoder from the detector error model that Stim prints, and predicts observables from detection events, packed or not. With enable_correlations=True, 59 of 100,000 shots failed at d\u00a0=\u00a015 and 7 at d\u00a0=\u00a021 (p\u00a0=\u00a00.5\u00a0%), against 308 and 108 without it.',
    example: `import stim, qector_mega as qm
dem = stim.Circuit.generated("surface_code:rotated_memory_z", distance=5, rounds=5, after_clifford_depolarization=0.005).detector_error_model(decompose_errors=True)
dec = qm.DemDecoder.from_dem_str(str(dem), method="sparse_blossom", enable_correlations=True)`,
  },
  {
    id: 'bposd',
    name: 'BPOSDDecoder and BpLsdDecoder',
    capability: 'core to order 4, then qldpc_advanced',
    signature: 'BPOSDDecoder(check_to_qubits, n_qubits, error_rate, bp_method=None, osd_order=None, ms_scaling_factor=None, bp_schedule=None, osd_method=None)',
    summary:
      'Belief propagation followed by OSD or LSD, for qLDPC codes and models with hyperedges. Fewer failures than ldpc 2.4.1 in 12 of 12 pairs on the [[144,\u00a012,\u00a012]] gross code, on the same shots.',
    example: `import numpy as np, qector_mega as qm
checks, n = qm.py_generate_triangular_color_code_4_8_8_checks(5)
dec = qm.BPOSDDecoder(checks, n_qubits=n, error_rate=0.02, osd_order=4, osd_method="osd_cs")`,
  },
  {
    id: 'soft-output',
    name: 'SoftOutputDecoder',
    capability: 'core, no key',
    signature: 'SoftOutputDecoder.from_dem_str(text)',
    summary:
      'Matching that also returns the complementary gap of each prediction, in nats. Use decode_with_gap() for one shot and decode_batch_packed_with_gaps() for packed batches. The gap ranks shots; it is not a calibrated probability.',
    example: `import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z", distance=5, rounds=5,
    after_clifford_depolarization=0.003,
)
dem = circuit.detector_error_model(decompose_errors=True)
dets = circuit.compile_detector_sampler(seed=42).sample(1)
soft = qm.SoftOutputDecoder.from_dem_str(str(dem))
pred, gap = soft.decode_with_gap(dets[0].astype(np.uint8))`,
  },
  {
    id: 'cuda-bposd',
    name: 'CUDABpOsdDecoder and CUDABatchDecoder',
    capability: 'gpu, Linux wheels',
    signature: 'CUDABpOsdDecoder(check_to_qubits, error_rate, n_qubits=None)',
    summary:
      'BP-OSD and Union-Find batches on an NVIDIA GPU. On a Tesla T4 the BP-OSD kernel returned the CPU decoder’s correction on all 3.4 million tested shots. Verified on that one GPU model; it can be slower than eight CPU threads.',
    example: `# Requires a Linux full wheel, GPU capability and CUDA hardware.
import numpy as np
import qector_mega as qm

checks, n = qm.py_generate_repetition_code_checks(5)
syndromes_u8_2d = np.array([[0, 1, 1, 0], [1, 0, 0, 0]], dtype=np.uint8)
gpu_dec = qm.CUDABpOsdDecoder(checks, error_rate=0.05, n_qubits=n)
corrs = gpu_dec.batch_decode(syndromes_u8_2d)`,
  },
  {
    id: 'sinter-qiskit',
    name: 'sinter_plugin and qiskit_adapter',
    capability: 'core, no key',
    signature: 'qector_mega.sinter_plugin.qector_decoders() -> dict',
    summary:
      'qector_decoders() returns the dictionary that sinter.collect takes as custom_decoders: eight decoder names, such as qector_sparse and qector_bposd, that decode sinter’s packed shots directly. The Qiskit adapter decodes BitArray syndromes.',
    example: sinterExample,
  },
];

// Environment variables a user of the wheel is likely to need (user manual, Appendix D).
const ENV_VARS = [
  ['QECTOR_LICENSE_KEY', 'QM4 token', 'unset', 'The licence token.'],
  ['QECTOR_LICENSE_FILE', 'path', 'unset', 'File holding the token. Set but unreadable is an error.'],
  ['QECTOR_THREADS', '1 to 256', 'host parallelism', 'Size of the batch pool, read when the pool is created. set_batch_threads wins over it.'],
  ['QECTOR_BATCH_PARALLEL_THRESHOLD', 'integer ≥ 1', '32', 'Batches below this many rows run on one thread.'],
  ['QECTOR_BATCH_CHUNK_SHOTS', 'integer ≥ 1', '512', 'Shots per work item.'],
  ['QECTOR_POOL_VERBOSE', '1', 'off', 'Log pool creation and pinning.'],
  ['QECTOR_BLOSSOM_K_MULT', 'float > 0', '2.0', 'Candidate-neighbour multiplier of BlossomDecoder.'],
  ['QECTOR_DEM_MAX_INSTRUCTIONS', '1 to 10⁹', '64,000,000', 'Cap on the instructions of an unrolled detector error model.'],
  ['QECTOR_CUDA_DEVICE_ID', 'integer ≥ 0', '0', 'Which CUDA device to use.'],
  ['QECTOR_CUDA_MAX_WORKSPACE_BYTES', 'bytes', '536,870,912', 'Lowers the 512 MiB cap on device workspaces. It cannot raise it.'],
  ['CUDA_HOME, CUDA_PATH', 'path', 'unset', 'Where the CUDA headers are found.'],
  ['QECTOR_OPENCL_TIMEOUT_MS', 'integer > 0', '5000', 'OpenCL completion timeout.'],
  ['QECTOR_GRPC_INSECURE_BIND', '1', 'off', 'Allow the gRPC server to bind to a non-loopback address.'],
  ['QECTOR_GRPC_MAX_BATCH_SIZE', 'integer > 0', '4096', 'Messages per StreamDecode stream.'],
];

// Status of each surface in 5.0.0 (user manual, Part I § 13).
const STABILITY = [
  ['Core decoders, DemDecoder, sinter plugin, error types', 'Stable', 'Covered by the release gates, the wheel smoke test and the same-shot comparisons of the release tests.'],
  ['C ABI, 32 exported symbols', 'Frozen', 'Additions are append-only across 5.x.'],
  ['CUDA', 'Verified on one GPU', '14 of 14 installation and GPU checks on a Tesla T4. Other GPUs are untested.'],
  ['OpenCL, FPGA host', 'Code-complete', 'Little or no hardware verification. They return a typed “unavailable” error, never a made-up result.'],
  ['Machine-learning decoders', 'Experimental', 'No trained model ships.'],
  ['Vendor presets', 'Presets', 'Built from public literature; not calibrated on vendor noise data and not endorsed.'],
  ['MCP and gRPC servers', 'Local use', 'No authentication, TLS or rate limiting of their own. Review the boundary before any deployment.'],
];

export default function TechnicalReference() {
  const [selectedId, setSelectedId] = useState(FEATURED_API[0].id);
  const selected = FEATURED_API.find((e) => e.id === selectedId) ?? FEATURED_API[0];

  return (
    <>
      <SEO
        title={`Technical reference and API index · QECTOR Mega v${MEGA_VERSION}`}
        description="Six entry points, the environment variables, and a searchable index of the 159 public names in the qector-mega 5.0.0 wheels."
      />

      <PageHero
        narrow
        eyebrow="Technical reference"
        title="Every public name in the wheel, searchable."
        lead={
          <>
            Six entry points to start from, the environment variables, the status of each part of the release, and an
            index of 159 entries generated from the type stubs shipped in the {MEGA_VERSION} wheels. The{' '}
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="link-accent">
              user manual
            </a>{' '}
            explains how the parts fit together.
          </>
        }
        actions={
          <>
            <a href="#api-index" className="btn-cyan text-sm">
              Search the API index
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link to="/manual" className="btn-outline text-sm">
              Manual summary
            </Link>
            <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Manual PDF
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </>
        }
        facts={[
          { label: 'Index', value: '159 entries' },
          { label: 'Classes', value: '65, of which 35 need no key' },
          { label: 'Functions', value: '83' },
          { label: 'Source', value: 'Type stubs in the wheel' },
        ]}
      />

      {/* 01 · Entry points */}
      <section className="section-feature section-padding" aria-labelledby="ref-entry">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="ref-entry"
            index="01"
            eyebrow="Entry points"
            heading="Six places to start."
            description="Pick one to see its signature, what the release tests measured, and a short example."
          />
          <div className="inspector">
            <div className="inspector__tabs" role="tablist" aria-label="Featured API entries" aria-orientation="vertical">
              {FEATURED_API.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  id={`ref-tab-${entry.id}`}
                  aria-controls="ref-panel"
                  aria-selected={entry.id === selected.id}
                  onClick={() => setSelectedId(entry.id)}
                >
                  <span>{entry.name}</span>
                  <small>{entry.capability}</small>
                </button>
              ))}
            </div>
            <div className="inspector__panel" role="tabpanel" id="ref-panel" aria-labelledby={`ref-tab-${selected.id}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3>{selected.name}</h3>
                <span className="badge-v5">{selected.capability}</span>
              </div>
              <code className="inspector__sig">{selected.signature}</code>
              <p>{selected.summary}</p>
              <CodeBlock code={selected.example} language="python" filename={`${selected.id}.py`} />
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Environment variables */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="ref-env">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="ref-env"
            index="02"
            eyebrow="Environment variables"
            heading="Fourteen settings you may need."
            description="An invalid value is ignored in favour of the default; it is never reinterpreted."
          />
          <div className="data-table data-table--stack data-table--wide" tabIndex={0} role="region" aria-label="Environment variables">
            <table>
              <thead>
                <tr>
                  <th scope="col">Variable</th>
                  <th scope="col">Values</th>
                  <th scope="col">Default</th>
                  <th scope="col">Effect</th>
                </tr>
              </thead>
              <tbody>
                {ENV_VARS.map(([name, values, fallback, effect]) => (
                  <tr key={name}>
                    <th scope="row">
                      <code>{name}</code>
                    </th>
                    <td data-label="Values">{values}</td>
                    <td data-label="Default">{fallback}</td>
                    <td data-label="Effect">{effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 03 · Status */}
      <section className="section-feature section-padding" aria-labelledby="ref-status">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="ref-status"
            index="03"
            eyebrow="Status"
            heading="How far each part has been verified."
            description="Not every class in the wheel has the same standing. This is the status the manual gives each surface in 5.0.0."
          />
          <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label="Status of each surface in 5.0.0">
            <table>
              <thead>
                <tr>
                  <th scope="col">Surface</th>
                  <th scope="col">Status</th>
                  <th scope="col">What that means</th>
                </tr>
              </thead>
              <tbody>
                {STABILITY.map(([surface, status, meaning]) => (
                  <tr key={surface}>
                    <th scope="row">{surface}</th>
                    <td data-label="Status">{status}</td>
                    <td data-label="What that means">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 04 · Full index */}
      <ApiIndex />
    </>
  );
}
