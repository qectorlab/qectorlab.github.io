import { useState, useRef } from 'react';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { MEGA_WHEELS, MEGA_LINKS, MEGA_VERSION } from '../lib/releases';

interface Result {
  kind: 'working' | 'match' | 'problem';
  text: string;
  digest?: string;
}

const STYLES = {
  working: { icon: Loader2, tone: 'text-slate-300' },
  match: { icon: CheckCircle2, tone: 'text-emerald-300' },
  problem: { icon: AlertTriangle, tone: 'text-gold-300' },
} as const;

/**
 * Hashes a wheel the visitor picked, in the browser (Web Crypto), and compares
 * it with the release manifest in lib/releases.ts. The file is never uploaded.
 */
export default function WheelCheck() {
  const [result, setResult] = useState<Result | null>(null);
  const request = useRef(0);

  async function verify(file?: File) {
    const id = ++request.current;
    if (!file) return setResult(null);
    const wheel = MEGA_WHEELS.find((w) => w.filename === file.name);
    if (!wheel) {
      return setResult({ kind: 'problem', text: `Unknown file name. Choose an original v${MEGA_VERSION} wheel from the release.` });
    }
    if (file.size !== wheel.sizeBytes) {
      return setResult({ kind: 'problem', text: 'File size differs from the release. Do not install this file.' });
    }
    setResult({ kind: 'working', text: 'Computing SHA-256…' });
    try {
      const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const digest = Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, '0')).join('');
      if (id !== request.current) return;
      setResult(
        digest === wheel.sha256
          ? { kind: 'match', text: `SHA-256 matches the v${MEGA_VERSION} manifest for ${wheel.platform}.`, digest }
          : { kind: 'problem', text: 'SHA-256 mismatch. Do not install this file. Computed digest:', digest },
      );
    } catch {
      if (id === request.current) {
        setResult({ kind: 'problem', text: 'This file could not be read or hashed here. Use the command-line checks below.' });
      }
    }
  }

  const style = result ? STYLES[result.kind] : null;
  const Icon = style?.icon;

  return (
    <div className="tile !p-5 mb-6">
      <label htmlFor="wheel" className="block font-semibold text-slate-100">
        Check one wheel in your browser
      </label>
      <p className="text-sm text-slate-300 mt-2 mb-4">
        Your file stays on this device. A match confirms the bytes agree with the published manifest. For the five
        Linux builds, also check the{' '}
        <a
          className="link-accent"
          href={MEGA_LINKS.githubRepo + '/tree/v5.0.0/verify'}
          target="_blank"
          rel="noopener noreferrer"
        >
          release verification scripts
        </a>
        .
      </p>
      <input
        type="file"
        id="wheel"
        accept=".whl"
        onChange={(e) => void verify(e.target.files?.[0])}
        className="max-w-full text-sm text-slate-300 file:bg-slate-800 file:text-cyan-200 file:font-semibold file:py-2 file:px-3.5 file:mr-3 file:rounded-lg file:border-0 file:cursor-pointer hover:file:bg-slate-700"
      />
      <div role="status" className="text-sm mt-3 min-h-[1.25rem]">
        {result && style && Icon && (
          <div className={`flex items-start gap-2 ${style.tone}`}>
            <Icon size={16} className={`shrink-0 mt-0.5 ${result.kind === 'working' ? 'animate-spin' : ''}`} aria-hidden="true" />
            <div className="min-w-0">
              <p>{result.text}</p>
              {result.digest && <p className="font-mono text-xs text-slate-300 break-all mt-1">{result.digest}</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
