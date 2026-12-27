import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Gauge, Layers, Mail, Radio, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';

interface UseCase {
  id: string;
  icon: LucideIcon;
  who: string;
  title: string;
  text: string;
  start: string;
  capability: string;
  measured: string;
  know: string;
  link: { to: string; label: string };
}

// Figures from the white paper and the user manual of release 5.0.0; each "know first" is a stated limit.
const CASES: UseCase[] = [
  {
    id: 'surface-code',
    icon: ShieldCheck,
    who: 'Surface-code teams',
    title: 'Run Stim and sinter sweeps with exact and correlated matching',
    text: 'Pass the detector error model that Stim prints to DemDecoder, or register the sinter plugin and collect statistics as you already do. The matcher fails the same shots as PyMatching; correlated matching fails fewer.',
    start: 'DemDecoder, SparseBlossomDecoder, qector_decoders()',
    capability: 'core, no key',
    measured: 'Same failing shots as PyMatching 2.4.0 at 98 of 98 points. Out of 100,000 shots at p = 0.5 %, correlated matching failed 59 at d = 15 and 7 at d = 21, against 308 and 108 for plain matching.',
    know: 'Building a large decoder is slower than in PyMatching. Build once per model and reuse the object.',
    link: { to: '/compare', label: 'Compare with PyMatching' },
  },
  {
    id: 'qldpc',
    icon: Layers,
    who: 'qLDPC researchers',
    title: 'Decode bivariate bicycle codes and models with hyperedges',
    text: 'BP followed by OSD or LSD always returns a correction when one exists. Orders 0 to 4 need no key; both the exhaustive and the combination-sweep methods are available.',
    start: 'BPOSDDecoder, BpLsdDecoder',
    capability: 'core up to order 4; qldpc_advanced for orders 5 to 8',
    measured: 'Fewer failures than ldpc 2.4.1 in 12 of 12 pairs on the [[144, 12, 12]] gross code at p = 5 to 7 %, on the same shots.',
    know: 'The lead was measured on three qLDPC codes under code-capacity noise. On surface codes the two libraries agree.',
    link: { to: '/evidence', label: 'See the gross-code table' },
  },
  {
    id: 'post-selection',
    icon: Sparkles,
    who: 'Post-selection and distillation',
    title: 'Rank shots by confidence and discard the doubtful ones',
    text: 'SoftOutputDecoder returns, with each prediction, the complementary gap: the extra weight of the best correction that predicts the opposite logical value. A small gap marks a shot the decoder could not separate.',
    start: 'SoftOutputDecoder.from_dem_str, decode_batch_packed_with_gaps',
    capability: 'core, no key',
    measured: 'At d = 11 and p = 0.3 %, discarding the 1 % of shots with the smallest gap lowers the logical error rate of the kept shots from 2.5 × 10⁻⁴ to 5 × 10⁻⁶.',
    know: 'The gap ranks shots well but is not a calibrated probability. Use it to rank and to threshold.',
    link: { to: '/how-it-works#glossary', label: 'What the gap means' },
  },
  {
    id: 'streaming',
    icon: Radio,
    who: 'Control and multi-round pipelines',
    title: 'Decode syndrome rounds as they arrive',
    text: 'A sliding window decodes a block of rounds, commits the early part of the correction and carries the open defects into the next window. StreamingDecoder takes rounds one at a time; SlidingWindowDecoder gives the same outputs from a stored history.',
    start: 'StreamingDecoder, SlidingWindowDecoder, SpaceTimeDecoder',
    capability: 'streaming_realtime',
    measured: 'Windowed decoding differs from full space-time matching by −6 to +13 failures per 10,000 shots on toric codes under phenomenological noise.',
    know: 'Nothing is proved beyond faithfulness, and the release tests publish no real-time latency figure for streaming.',
    link: { to: '/how-it-works#decoders', label: 'All decoder families' },
  },
  {
    id: 'gpu',
    icon: Gauge,
    who: 'GPU batch decoding',
    title: 'Move large BP-OSD batches to an NVIDIA GPU',
    text: 'The CUDA BP-OSD kernel computes in 64-bit floating point and returns the same corrections as the CPU decoder. The CUDA Union-Find kernel is bit-identical to the CPU one in the release tests.',
    start: 'CUDABpOsdDecoder, CUDABatchDecoder',
    capability: 'gpu (Linux wheels)',
    measured: 'On a Tesla T4, 3.4 million shots: the GPU route fails exactly the CPU decoder’s shots, with every correction identical.',
    know: 'Verified on one GPU model. The exact kernel is slower than eight CPU threads at three of the six measured points.',
    link: { to: '/evidence', label: 'GPU checks in the evidence' },
  },
  {
    id: 'embedding',
    icon: Cpu,
    who: 'Hardware vendors and platforms',
    title: 'Embed the engine in a control stack or behind a service',
    text: 'Link the engine from C or C++ through a frozen C ABI of 32 symbols, or run the built-in MCP and gRPC servers. Decoding through the servers and redistribution inside a product are licensed rights.',
    start: 'C ABI, run_mcp_server, start_grpc_server',
    capability: 'c_abi_oem, servers, commercial_use',
    measured: 'The MCP server exposes 13 tools. Without a key it starts, lists its tools and answers the information tools; decode tools are refused with a typed error.',
    know: 'The servers have no authentication, no TLS and no rate limiting of their own. gRPC binds to loopback unless you opt out.',
    link: { to: '/commercial', label: 'Enterprise and OEM licensing' },
  },
];

export default function UseCases() {
  return (
    <>
      <SEO
        title={`Use cases · QECTOR Mega v${MEGA_VERSION}`}
        description="Six jobs and the decoder for each: surface-code sweeps, qLDPC codes, post-selection, streaming, GPU batches and embedding, with the measured result and one limit to know first."
      />

      <PageHero
        narrow
        eyebrow="Use cases"
        title="Six jobs, the decoder for each, and what to know first."
        lead="Each case names the classes to start with, the licence capability they need, what the release tests measured, and one limit that should shape your decision."
        actions={
          <>
            <Link to="/how-it-works#decoders" className="btn-cyan text-sm">
              Choose a decoder
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/getting-started" className="btn-outline text-sm">
              Run the tutorial
            </Link>
          </>
        }
      />

      <section className="section-padding pb-10" aria-label="Jump to a use case">
        <div className="max-w-6xl mx-auto">
          <ul className="jump">
            {CASES.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.who}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding pb-16">
        <div className="max-w-6xl mx-auto space-y-5">
          {CASES.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.id} id={item.id} className="case scroll-mt-28">
                <div className="case__main">
                  <span className="case__who">
                    <Icon size={16} aria-hidden="true" />
                    {String(index + 1).padStart(2, '0')} · {item.who}
                  </span>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                  <Link to={item.link.to} className="link-accent case__link">
                    {item.link.label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <dl className="case__facts">
                  <div>
                    <dt>Start with</dt>
                    <dd>
                      <code>{item.start}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>Capability</dt>
                    <dd>
                      <code>{item.capability}</code>
                    </dd>
                  </div>
                  <div>
                    <dt>Measured</dt>
                    <dd>{item.measured}</dd>
                  </div>
                  <div className="case__know">
                    <dt>Know first</dt>
                    <dd>{item.know}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="cases-next">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            id="cases-next"
            eyebrow="Next step"
            heading="Try the core first, then ask for what is missing."
            description="The first three cases run with no key. For streaming, GPU kernels, higher orders or embedding, write with your platform and intended use."
          />
          <div className="flex flex-wrap gap-3">
            <Link to="/installer" className="btn-cyan text-sm">
              Install {MEGA_VERSION}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={MEGA_LINKS.licensingMailto} className="btn-outline text-sm">
              <Mail size={15} aria-hidden="true" />
              {MEGA_LINKS.email}
            </a>
            <Link to="/pricing" className="btn-outline text-sm">
              Licensing and capabilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
