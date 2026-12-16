import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import SectionHeader from '../components/SectionHeader';
import DecodePath from '../components/DecodePath';
import DecoderChooser from '../components/DecoderChooser';
import AlgorithmCard from '../components/AlgorithmCard';
import MetricsBand from '../components/MetricsBand';
import CodeBlock from '../components/CodeBlock';
import {
  MEGA_EVIDENCE_METRICS,
  MEGA_INSTALL_SPEC,
  MEGA_LINKS,
  MEGA_PYTHON_RANGE,
  MEGA_VERSION,
  MEGA_WHEELS_COUNT,
  MEGA_ZENODO_RECORDS,
} from '../lib/releases';
import { AlertTriangle, ArrowRight, Download, FileText, Mail } from 'lucide-react';

const CORE_DECODERS = [
  {
    title: 'SparseBlossomDecoder & BlossomDecoder',
    tag: 'core · Exact Graphlike MWPM',
    badge: { label: '98/98 Parity', color: 'cyan' as const },
    desc: 'Exact minimum-weight perfect matching on circuit-noise detector graphs up to d\u00a0=\u00a099 (970,200 detectors). Matches PyMatching 2.4.0 shot-for-shot across all 98 circuit-noise points (11 follow-up discordances all verified gap-0 equal-weight ties).',
    proof: '1.58× median latency speedup (1.08–8.94×) · 1/6–1/3 multithread PSS',
  },
  {
    title: 'DemDecoder & Correlated Matching',
    tag: 'core · Stim DEM Native',
    badge: { label: '5.2–15.4× Lower LER', color: 'green' as const },
    desc: 'Parses Stim detector error models natively with parallel-edge collapse and correlated matching. Cuts logical failures 5.2–15.4× vs plain matching at p\u00a0=\u00a00.5%, d\u00a0=\u00a015–21; tied with PyMatching-correlated for d\u00a0≥\u00a05 and beats it at d\u00a0=\u00a03.',
    proof: '1.38× median throughput (0.75–1.90×) · Sinter plugin included',
  },
  {
    title: 'BPOSDDecoder & BpLsdDecoder',
    tag: 'core (0–4) · qldpc_advanced (5–8)',
    badge: { label: '12/12 vs ldpc', color: 'cyan' as const },
    desc: 'Log-domain belief propagation using tabulated φ(x) = -ln tanh(x/2) + ordered statistics / localized statistics decoding. Eliminates binary64 tanh overflow (ldpc#126) and beats ldpc 2.4.1 in 12/12 paired [[144,12,12]] Gross-code tests.',
    proof: '2.0–2.5× faster (OSD-0), 2.5–5.3× faster (OSD-CS4) on d\u00a0≤\u00a09',
  },
  {
    title: 'SoftOutputDecoder (Complementary Gap)',
    tag: 'core · Post-Selection',
    badge: { label: '50× LER Drop', color: 'purple' as const },
    desc: 'Computes exact complementary-gap confidence scores alongside MWPM corrections. At d\u00a0=\u00a011, p\u00a0=\u00a00.3%, discarding the least confident 1% of shots cuts LER from 2.5e-4 down to 5e-6.',
    proof: 'Calibration caveat documented: overstates probability above ~3 nats',
  },
  {
    title: 'UnionFindDecoder, FastUnionFind & Batch',
    tag: 'core · Graphlike & Rayon Parallel',
    badge: { label: 'Zero-Alloc Hot Path', color: 'green' as const },
    desc: 'Deterministic cluster-growth and forest-peeling decoders with CPU SIMD/Rayon batching, CssMatchingDecoder, LookupTableDecoder, TwoStageDecoder, ErasureBpOsdDecoder, and HybridCascadeDecoder.',
    proof: 'Bit-deterministic across thread counts · H·c = s enforced',
  },
  {
    title: 'CUDABatchDecoder & CUDABpOsdDecoder',
    tag: 'gpu · Linux Full Wheel (Tesla T4 r6)',
    badge: { label: '0 / 3.4M Parity', color: 'gold' as const },
    desc: 'Rewritten in r6 to f64 with uploaded CPU φ tables and no FMA contraction: 0 discordant shots across 3.4M same-seed shots vs CPU f64 BP-OSD (1.9–7.8× 1 CPU thread, PCIe included), plus bit-identical CUDA Union-Find.',
    proof: '14/14 GPU checks pass · 110/110 licensed smoke tests',
  },
];

const ADVANCED_FAMILIES = [
  {
    title: 'TensorNetworkDecoder, RelayBp & BeamSearch',
    tag: 'qldpc_advanced · Exact Small-Code & Layered BP',
    desc: 'Coset-mode TensorNetworkDecoder matches the exact 2^18 MLD oracle on the L=3 toric code outside equal-weight ties. RelayBpDecoder adds layered schedules; BeamSearchDecoder / UltraBeamDecoder support bounded search.',
    muted: false,
  },
  {
    title: 'StreamingDecoder, SlidingWindow & MultiBlockTick',
    tag: 'streaming_realtime · Bounded-Latency Temporal',
    desc: 'Windowed multi-round decoding within -6 to +13 failures per 10,000 shots of full space-time PyMatching (15/16 rows |z|\u00a0<\u00a02). Includes 3D SpaceTimeDecoder and multi-block tick orchestration.',
    muted: false,
  },
  {
    title: 'Vendor Presets, Servers, FPGA & Experimental ML',
    tag: 'vendor_ionq · vendor_pasqal · servers · fpga · ml',
    desc: 'IonQ trapped-ion and Pasqal neutral-atom Rydberg/erasure presets (uncalibrated), native 13-tool MCP & gRPC servers, FpgaHost interface, 32-symbol frozen C ABI, and experimental Neural/GNN/RL surfaces (no pretrained weights).',
    muted: true,
  },
];

const EXPLICIT_LIMITS = [
  'No finite-size-scaling threshold is claimed; all reported results are scoped to the r6 hardware & circuits in DOI 10.5281/zenodo.25176184.',
  'DEM build time is 5.5–8.4× slower at d\u00a0≥\u00a059 and peak build memory is 4.1–4.4× higher at d\u00a0=\u00a021–51 compared to PyMatching 2.4.0.',
  'Union-Find is slow on full circuit DEMs (0.01–0.27× PyMatching); use SparseBlossomDecoder for circuit-level graphlike workloads.',
  'SoftOutputDecoder complementary gap overstates log-odds above ~3 nats (1.4–7.6× observed vs predicted from 4–14 nats).',
  'HybridCascadeDecoder prefilter accepts ~0% of shots at d\u00a0≥\u00a07; BeamSearch/UltraBeam perform poorly on qLDPC codes.',
  'IonQ and Pasqal decoders ship uncalibrated presets; ML decoders are experimental with no bundled pretrained weights; no independent third-party reproduction yet.',
];

export default function Decoder() {
  return (
    <>
      <SEO
        title={`QECTOR Mega v${MEGA_VERSION} · Rust/Python QEC Decoding Engine`}
        description="QECTOR Mega v5.0.0: 65 classes, 83 functions, 12 offline capabilities, type-enforced residual faithfulness (0/6.5M), SparseBlossom, overflow-free BP-OSD/LSD, CUDA f64 parity, and 32-symbol C ABI."
        alternates={[
          { lang: 'en', href: 'https://qector.store/decoder/' },
          { lang: 'fr', href: 'https://qector.store/fr/decoder/' },
          { lang: 'x-default', href: 'https://qector.store/decoder/' },
        ]}
      />

      {/* Hero */}
      <section className="pt-14 pb-16 md:py-24 section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow-pill mb-5">The engine · qector_mega {MEGA_VERSION}</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] mb-5 text-slate-50">
                <NeuralReveal text="One engine, 65 decoder classes, one rule." triggerOnView={false} />
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed mb-7">
                QECTOR Mega v{MEGA_VERSION} is a library of decoders for quantum error correction, written in Rust with
                Python bindings. It covers matching, Union-Find, BP-OSD and BP+LSD, soft output, streaming windows and
                GPU batch kernels. Every one of them returns a correction only when it reproduces the syndrome.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-cyan text-sm">
                  <Download size={16} aria-hidden="true" />
                  Download v{MEGA_VERSION} Wheels
                </a>
                <Link to="/technical-reference" className="btn-outline text-sm">
                  Browse 159-Entry API Index
                </Link>
                <a href={MEGA_LINKS.licensingMailto} className="btn-gold text-sm">
                  <Mail size={16} aria-hidden="true" />
                  Licensing Inquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-cyan-300/20 bg-[#050b1a]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/engine-arch-640.avif 640w, /images/engine-arch-1200.avif 1200w"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/engine-arch-640.webp 640w, /images/engine-arch.webp 1200w"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <img
                    src="/images/engine-arch.png"
                    alt="QECTOR Mega v5.0.0 layered quantum decoding architecture"
                    width={1200}
                    height={675}
                    className="w-full h-auto block"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <MetricsBand metrics={MEGA_EVIDENCE_METRICS} heading="Verified r6 Release Test Results" narrow className="pb-6" />

      {/* Decode path */}
      <section className="section-feature section-padding" aria-labelledby="decoder-path">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-path"
            index="01"
            eyebrow="How a decode runs"
            heading="One gate between every decoder and your code."
            description="Every decoder writes its proposal into a buffer it cannot return. Only the gate turns that buffer into a correction, and only when it reproduces the syndrome."
          />
          <DecodePath />
        </div>
      </section>

      {/* Decoder chooser */}
      <section className="section-feature section-padding border-y border-slate-800/70 bg-[#060c16]/70" aria-labelledby="decoder-choose">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="decoder-choose"
            index="02"
            eyebrow="Choose a decoder"
            heading="Start from what you are decoding."
            description="Pick your input to see the decoder to try first, what is proved about it, and what the release tests measured."
          />
          <DecoderChooser />
          <p className="mt-6 text-sm text-slate-400">
            Every family, with its guarantee and its licence capability, is listed in{' '}
            <Link to="/how-it-works#decoders" className="link-accent underline underline-offset-4">
              How it works
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Core & GPU Decoder Families */}
      <section className="section-band section-padding">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            index="03"
            eyebrow="Decoder families"
            heading="What each family is for."
            description="Every decoder returns a Correction only after clearing the internal Rust GF(2) residual gate, or raises a typed NativeError subclass."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {CORE_DECODERS.map((d) => (
              <AlgorithmCard key={d.title} {...d} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADVANCED_FAMILIES.map((d) => (
              <AlgorithmCard key={d.title} {...d} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specs Table */}
      <section className="section-band section-padding border-y border-slate-800/70 bg-[#050b1b]/60">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            index="04"
            eyebrow="Specifications"
            heading="Technical specifications."
          />
          <div className="card-surface overflow-x-auto !py-3" tabIndex={0} role="region" aria-label="QECTOR Mega v5.0.0 technical specifications">
            <table className="w-full min-w-[560px] text-sm text-left">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-mono uppercase tracking-wider text-cyan-300">
                  <th className="py-3 pr-6">Attribute</th>
                  <th className="py-3">QECTOR Mega v{MEGA_VERSION}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Core &amp; Bindings</td>
                  <td className="py-3">~272,000 lines Rust core, PyO3 Python bindings (<code className="text-cyan-200">import qector_mega</code>), 32-symbol frozen C ABI</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Public Surface</td>
                  <td className="py-3">65 classes (35 in Community <code className="text-cyan-200">core</code>, 30 gated), 11 typed exceptions, 83 functions, 2 submodules</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Prebuilt Wheels</td>
                  <td className="py-3">{MEGA_WHEELS_COUNT} closed-source wheels (no sdist): 5 Linux <code className="text-cyan-200">manylinux_2_35_x86_64</code> (CPython {MEGA_PYTHON_RANGE}, <code className="text-cyan-200">--features full</code>), 1 macOS 11+ arm64 (<code className="text-cyan-200">cp39-abi3</code>), 1 Windows x64 (<code className="text-cyan-200">cp39-abi3</code>)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Runtime Requirements</td>
                  <td className="py-3">Python {MEGA_PYTHON_RANGE}, NumPy ≥ 1.24 (<code className="text-cyan-200">uint8</code> arrays only)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Ecosystem Adapters</td>
                  <td className="py-3">Stim DEM native, Sinter plugin (8 decoders via <code className="text-cyan-200">qector_mega.sinter_plugin.qector_decoders()</code>), Qiskit adapter, 13-tool MCP server, gRPC server</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Licensing &amp; Privacy</td>
                  <td className="py-3"><code className="text-cyan-200">LicenseRef-Qector-Proprietary</code> · Offline Ed25519 <code className="text-gold-300">QM4..</code> tokens · Zero telemetry, zero licence servers</td>
                </tr>
                <tr>
                  <td className="py-3 pr-6 font-semibold text-slate-100">Documentation DOIs</td>
                  <td className="py-3">
                    <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline font-mono text-xs mr-3">White Paper ({MEGA_ZENODO_RECORDS[0].doi})</a>
                    <a href={MEGA_ZENODO_RECORDS[2].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline font-mono text-xs mr-3">User Manual ({MEGA_ZENODO_RECORDS[2].doi})</a>
                    <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="text-cyan-300 hover:underline font-mono text-xs">Test Report ({MEGA_ZENODO_RECORDS[1].doi})</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <CodeBlock code={`pip install ${MEGA_INSTALL_SPEC}`} language="bash" filename="install.sh" />
          </div>
        </div>
      </section>

      {/* Explicit Honest Limits */}
      <section className="section-feature section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="card-surface border-gold-400/25">
            <div className="kicker kicker-gold mb-3">
              <AlertTriangle size={15} className="shrink-0" aria-hidden="true" />
              Limits published in the white paper and test report
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">What QECTOR Mega v{MEGA_VERSION} Does Not Claim</h2>
            <ul className="space-y-2.5 text-sm text-slate-300 list-disc pl-5">
              {EXPLICIT_LIMITS.map((limit) => (
                <li key={limit} className="leading-relaxed">{limit}</li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap gap-3">
              <Link to="/evidence" className="btn-outline text-sm">
                <FileText size={15} aria-hidden="true" />
                Inspect Full r6 Verification Report
              </Link>
              <Link to="/compare" className="btn-outline text-sm">
                Compare vs PyMatching &amp; ldpc
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
