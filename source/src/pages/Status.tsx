import { useEffect, useState } from 'react';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { AlertTriangle, CheckCircle2, CircleHelp, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';

interface ProbeState {
  /** unknown: this browser could not run the check, which says nothing about the service. */
  status: 'checking' | 'ok' | 'unknown' | 'degraded';
  detail: string;
}

const CHECKING_PYPI: ProbeState = { status: 'checking', detail: 'Querying pypi.org/pypi/qector-mega/json…' };
const CHECKING_HEALTH: ProbeState = { status: 'checking', detail: 'Checking /health.json…' };

const BADGES = {
  checking: { label: 'Checking', icon: RefreshCw, style: 'text-cyan-300 bg-cyan-300/10 border-cyan-300/30' },
  ok: { label: 'OK', icon: CheckCircle2, style: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30' },
  unknown: { label: 'Not checked', icon: CircleHelp, style: 'text-slate-300 bg-slate-400/10 border-slate-500/40' },
  degraded: { label: 'Mismatch', icon: AlertTriangle, style: 'text-gold-300 bg-gold-400/10 border-gold-400/30' },
} as const;

function StatusBadge({ status }: { status: ProbeState['status'] }) {
  const { label, icon: Icon, style } = BADGES[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase border shrink-0 self-start sm:self-auto ${style}`}>
      <Icon size={12} className={status === 'checking' ? 'animate-spin' : ''} aria-hidden="true" />
      {label}
    </span>
  );
}

export default function Status() {
  const [pypi, setPypi] = useState<ProbeState>(CHECKING_PYPI);
  const [health, setHealth] = useState<ProbeState>(CHECKING_HEALTH);
  const [run, setRun] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('https://pypi.org/pypi/qector-mega/json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { info?: { version?: string } }) => {
        if (!active) return;
        const ver = data?.info?.version;
        if (!ver) throw new Error('Missing version');
        setPypi(
          ver === MEGA_VERSION
            ? { status: 'ok', detail: `The latest release on PyPI is v${ver}, the version this site documents.` }
            : { status: 'degraded', detail: `PyPI reports v${ver} as the latest release; this site documents v${MEGA_VERSION}.` },
        );
      })
      .catch(() => {
        if (!active) return;
        setPypi({
          status: 'unknown',
          detail: 'This browser could not query pypi.org (offline, blocked or filtered). That says nothing about PyPI itself: open the project page below to check.',
        });
      });

    fetch('/health.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { version?: string; package?: string }) => {
        if (!active) return;
        if (data.package !== 'qector-mega' || data.version !== MEGA_VERSION) {
          setHealth({ status: 'degraded', detail: 'Release metadata does not match this site build.' });
          return;
        }
        setHealth({ status: 'ok', detail: `${data.package} v${data.version} metadata matches this site build.` });
      })
      .catch(() => {
        if (!active) return;
        setHealth({ status: 'unknown', detail: 'The static metadata file could not be loaded in this browser.' });
      });

    return () => {
      active = false;
    };
  }, [run]);

  const recheck = () => {
    setPypi(CHECKING_PYPI);
    setHealth(CHECKING_HEALTH);
    setRun((n) => n + 1);
  };
  const busy = pypi.status === 'checking' || health.status === 'checking';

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
            on any external service: decoding and Ed25519 <code className="font-mono text-gold-300">QM4..</code>{' '}
            verification run entirely offline. The two checks below are made by your browser, now.
          </p>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="space-y-5" aria-live="polite">
            <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-100">PyPI Package Index (qector-mega)</h2>
                <p className="text-sm text-slate-400 mt-1 leading-relaxed">{pypi.detail}</p>
              </div>
              <StatusBadge status={pypi.status} />
            </div>

            <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-100">qector.store Static Metadata (/health.json)</h2>
                <p className="text-sm text-slate-400 mt-1 leading-relaxed">{health.detail}</p>
              </div>
              <StatusBadge status={health.status} />
            </div>
          </div>

          <div className="card-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">Offline Licence Verification (QM4 Ed25519)</h2>
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                Verified locally in Rust. There is no licence server to be down, so this never depends on a network.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase border text-emerald-300 bg-emerald-400/10 border-emerald-400/30 shrink-0 self-start sm:self-auto">
              <ShieldCheck size={12} aria-hidden="true" />
              Offline
            </span>
          </div>

          <div>
            <button type="button" onClick={recheck} disabled={busy} className="btn-outline text-sm disabled:opacity-60">
              <RefreshCw size={14} className={busy ? 'animate-spin' : ''} aria-hidden="true" />
              Check again
            </button>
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
