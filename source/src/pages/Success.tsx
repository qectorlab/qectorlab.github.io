import { Link, useSearchParams } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { CheckCircle2, Mail } from 'lucide-react';

export default function Success() {
  const [params] = useSearchParams();
  const sessionId = params.get('session_id');

  return (
    <>
      <SEO
        title="Licensing Confirmation · QECTOR"
        description="Confirmation and support instructions for QECTOR licences."
        noindex
      />

      <section className="py-24 section-padding">
        <div className="max-w-2xl mx-auto card-featured text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mx-auto">
            <CheckCircle2 size={24} aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-50">
            <NeuralReveal text="Thank You" triggerOnView={false} />
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Self-serve checkout has been retired in favour of direct licensing for{' '}
            <strong className="text-slate-100">QECTOR Mega v{MEGA_VERSION}</strong>. If you completed a legacy order or
            need your offline licence token reissued, email{' '}
            <a href={MEGA_LINKS.mailto} className="link-accent font-mono">
              admin@qector.store
            </a>{' '}
            with your receipt reference.
          </p>
          {sessionId && (
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-cyan-200 break-all">
              Reference: {sessionId}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm">
              <Mail size={15} aria-hidden="true" />
              Contact admin@qector.store
            </a>
            <Link to="/pricing" className="btn-outline text-sm">
              Mega v{MEGA_VERSION} Licensing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
