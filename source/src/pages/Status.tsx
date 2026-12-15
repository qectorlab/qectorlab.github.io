import { useEffect, useState } from 'react';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { CheckCircle2, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';

interface ProbeState {
  status: 'checking' | 'ok' | 'degraded';
  detail: string;
}

export default function Status() {
  const [pypi, setPypi] = useState<ProbeState>({ status: 'checking', detail: 'Querying pypi.org/pypi/qector-mega/json…' });
  const [health, setHealth] = useState<ProbeState>({ status: 'checking', detail: 'Checking /health.json…' });

  useEffect(() => {
    let active = true;
    fetch('https://pypi.org/pypi/qector-mega/json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { info?: { version?: string } }) => {
        if (!active) return;
        const ver = data?.info?.version;
        if (!ver) throw new Error('Missing version');
        setPypi({ status: 'ok', detail: `Published on PyPI (latest: v${ver})` });
      })
      .catch(() => {
        if (!active) return;
        setPypi({ status: 'degraded', detail: `Could not reach pypi.org from browser (expected v${MEGA_VERSION})` });
      });

    fetch('/health.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { version?: string; package?: string }) => {
        if (!active) return;
        if (data.package !== 'qector-mega' || data.version !== MEGA_VERSION) {
          setHealth({ status: 'degraded', detail: 'Release metadata does not match this site build.' });
          return;
        }
        setHealth({ status: 'ok', detail: `${data.package ?? 'qector-mega'} v${data.version ?? MEGA_VERSION} metadata OK` });
      })
      .catch(() => {
        if (!active) return;
        setHealth({ status: 'degraded', detail: 'Static metadata endpoint unreachable' });
      });

    return () => {
      active = false;
    };
  }, []);

  const badge = (state: ProbeState['status']) => {
    if (state === 'ok') return 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30';
    if (state === 'degraded') return 'text-gold-300 bg-gold-400/10 border-gold-400/30';
    return 'text-cyan-300 bg-cyan-300/10 border-cyan-300/30';
  };

  return (
    <>
      <SEO
        title={`Status · QECTOR Mega v${MEGA_VERSION}`}
        description="Live status of QECTOR Mega v5.0.0 PyPI package index and site metadata. Installed wheels verify QM4 licences completely offline with zero network dependency."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow-pill mb-5">Air-Gapped Runtime · Live Distribution Checks</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="Service Status" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Installed <code className="font-mono text-cyan-200">qector_mega v{MEGA_VERSION}</code> wheels never depend
            on any external service, decoding and Ed25519 <code className="font-mono text-gold-300">QM4..</code>{' '}
            verification run 100% offline.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">PyPI Package Index (qector-mega)</h2>
              <p className="text-xs text-slate-400 mt-0.5">{pypi.detail}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-mono border shrink-0 ${badge(pypi.status)}`}>
              {pypi.status === 'checking' ? <RefreshCw size={12} className="inline animate-spin mr-1" aria-hidden="true" /> : <CheckCircle2 size={12} className="inline mr-1" aria-hidden="true" />}
              {pypi.status.toUpperCase()}
            </span>
          </div>

          <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">qector.store Static Metadata (/health.json)</h2>
              <p className="text-xs text-slate-400 mt-0.5">{health.detail}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-mono border shrink-0 ${badge(health.status)}`}>
              {health.status.toUpperCase()}
            </span>
          </div>

          <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">Offline Licence Verification (QM4 Ed25519)</h2>
              <p className="text-xs text-slate-400 mt-0.5">Verified locally in Rust · No licence server · Always available air-gapped</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono border text-emerald-300 bg-emerald-400/10 border-emerald-400/30 shrink-0">
              <ShieldCheck size={12} className="inline mr-1" aria-hidden="true" />
              OFFLINE-NATIVE
            </span>
          </div>

          <div className="card-surface text-xs text-slate-300 space-y-2">
            <div className="font-semibold text-slate-100 text-sm">Canonical Distribution &amp; Archive Links</div>
            <div className="flex flex-wrap gap-4">
              <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1">
                GitHub Release v{MEGA_VERSION} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1">
                PyPI qector-mega {MEGA_VERSION} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1">
                Zenodo Provenance ({MEGA_ZENODO_RECORDS[3].doi}) <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
