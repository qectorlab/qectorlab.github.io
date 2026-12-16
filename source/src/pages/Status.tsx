import { useEffect, useState } from 'react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { AlertTriangle, CheckCircle2, CircleHelp, ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';

interface ProbeState {
  /** unknown: this browser could not run the check, which says nothing about the service. */
  status: 'checking' | 'ok' | 'unknown' | 'degraded';
  detail: string;
}

const CHECKING_PYPI: ProbeState = { status: 'checking', detail: 'Asking pypi.org for the latest release…' };
const CHECKING_HEALTH: ProbeState = { status: 'checking', detail: 'Reading /health.json…' };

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
        description="Live checks of the qector-mega package on PyPI and of this site. The installed library works offline and depends on none of them."
      />

      <PageHero
        narrow
        eyebrow="Status"
        title="The software needs no service of ours to run."
        lead={
          <>
            An installed copy of <code className="font-mono text-cyan-200">qector_mega</code> {MEGA_VERSION} decodes and
            verifies its licence offline, so there is no QECTOR server whose outage could stop it. The two checks below
            concern distribution only, and your browser runs them now.
          </>
        }
        actions={
          <button type="button" onClick={recheck} disabled={busy} className="btn-cyan text-sm disabled:opacity-60">
            <RefreshCw size={15} className={busy ? 'animate-spin' : ''} aria-hidden="true" />
            Check again
          </button>
        }
        facts={[
          { label: 'Decoding', value: 'Local, no network' },
          { label: 'Licence check', value: 'Offline' },
          { label: 'Checked here', value: 'PyPI index, site metadata' },
          { label: 'Checked by', value: 'Your browser, on demand' },
        ]}
      />

      <section className="section-padding pb-12">
        <div className="max-w-6xl mx-auto">
          <ul className="status" aria-live="polite">
            <li>
              <div>
                <h2>Package on PyPI</h2>
                <p>{pypi.detail}</p>
              </div>
              <StatusBadge status={pypi.status} />
            </li>
            <li>
              <div>
                <h2>Release metadata of this site</h2>
                <p>{health.detail}</p>
              </div>
              <StatusBadge status={health.status} />
            </li>
            <li>
              <div>
                <h2>Licence verification</h2>
                <p>Done inside the library, with no network. There is no licence server that could be down.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase border text-emerald-300 bg-emerald-400/10 border-emerald-400/30 shrink-0 self-start sm:self-auto">
                <ShieldCheck size={12} aria-hidden="true" />
                Offline
              </span>
            </li>
          </ul>
          <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-3xl">
            “Not checked” means this browser could not run the check, for example behind a filter. It says nothing about
            the service itself.
          </p>
        </div>
      </section>

      <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="status-links">
        <div className="max-w-6xl mx-auto">
          <h2 id="status-links" className="sub-head">
            Where the release is published
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              PyPI <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              GitHub release <ExternalLink size={13} aria-hidden="true" />
            </a>
            <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
              Provenance on Zenodo <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
