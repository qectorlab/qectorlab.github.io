import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { ArrowRight, Cpu, Layers, Mail, Radio, ShieldCheck, Sparkles } from 'lucide-react';

const CASES = [
  {
    icon: ShieldCheck,
    audience: 'Surface-Code & Circuit-Level Teams',
    capability: 'core (no key) + accuracy_plus',
    title: 'High-Throughput Exact & Correlated Matching',
    desc: 'Drop SparseBlossomDecoder or DemDecoder(enable_correlations=True) into Stim/Sinter pipelines: 98/98 LER parity vs PyMatching 2.4.0 (d\u00a0=\u00a03–99), 1.58× median single-shot latency speedup, 5.2–15.4× lower LER with correlations, and 1/6–1/3 multithreaded PSS memory.',
  },
  {
    icon: Layers,
    audience: 'qLDPC & Bivariate Bicycle Researchers',
    capability: 'core (orders 0–4) + qldpc_advanced (orders 5–8) + gpu',
    title: 'Overflow-Free BP-OSD, BP-LSD & Tesla T4 f64 GPU',
    desc: 'Decode [[144,12,12]] Gross codes and hypergraph DEMs without binary64 tanh overflow (12/12 paired wins vs ldpc 2.4.1, reproduced 12/12). Scale batches with CUDABpOsdDecoder f64 (0/3.4M discordant shots vs CPU f64).',
  },
  {
    icon: Sparkles,
    audience: 'Post-Selection & Magic-State Distillation',
    capability: 'core (no key)',
    title: 'Complementary-Gap Soft-Output Filtering',
    desc: 'Use SoftOutputDecoder to rank shot confidence with exact complementary gaps (cuts d=11 p=0.3% LER from 2.5e-4 to 5e-6 by discarding 1% of shots), with explicit documented calibration bounds.',
  },
  {
    icon: Radio,
    audience: 'Real-Time Control & Multi-Round Pipelines',
    capability: 'streaming_realtime + fpga',
    title: 'Windowed Streaming, Space-Time & FPGA Host',
    desc: 'Run StreamingDecoder, SlidingWindowDecoder, 3D SpaceTimeDecoder, MultiBlockTick, and FpgaHost for bounded-latency multi-round decoding within -6 to +13 failures/10,000 of full 3D matching.',
  },
  {
    icon: Cpu,
    audience: 'Hardware Vendors, OEMs & Cloud Platforms',
    capability: 'c_abi_oem + servers + commercial_use',
    title: '32-Symbol Frozen C ABI, Native MCP & gRPC',
    desc: 'Link QECTOR Mega v5.0.0 directly into C/C++ hardware stacks via the 32-symbol frozen C ABI, or expose the built-in 13-tool MCP server and gRPC decode service under an air-gapped QM4 commercial agreement.',
  },
];

export default function UseCases() {
  return (
    <>
      <SEO
        title={`Use Cases · QECTOR Mega v${MEGA_VERSION}`}
        description="How quantum hardware teams, qLDPC researchers, surface-code labs, real-time control engineers, and C ABI OEMs use QECTOR Mega v5.0.0."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-5xl mx-auto">
          <span className="eyebrow-pill mb-5">Applications · QECTOR Mega v{MEGA_VERSION}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Use Cases" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            From keyless local Sinter sweeps to air-gapped CUDA f64 qLDPC clusters and embedded C ABI controllers.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-5xl mx-auto space-y-6">
          {CASES.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="card-surface flex flex-col md:flex-row gap-5">
                <div className="w-11 h-11 rounded-xl bg-cyan-300/10 border border-cyan-300/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">{c.audience}</span>
                    <span className="badge-v5">{c.capability}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-100">{c.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            );
          })}

          <div className="card-featured flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-8">
            <div>
              <h2 className="text-xl font-bold text-slate-50 mb-1">Scoping QECTOR Mega v{MEGA_VERSION} for Your Lab?</h2>
              <p className="text-sm text-slate-300">
                Start with the keyless 35-class <code className="text-cyan-200">core</code> suite or request a scoped QM4 evaluation token.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
                <Mail size={15} aria-hidden="true" />
                admin@qector.store
              </a>
              <Link to="/pricing" className="btn-outline text-sm">
                Capabilities <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
