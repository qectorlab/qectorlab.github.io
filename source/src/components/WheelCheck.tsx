import { useState, useRef } from 'react';
import { MEGA_WHEELS, MEGA_LINKS } from '../lib/releases';

export default function WheelCheck() {
  const [message, setMessage] = useState('');
  const request = useRef(0);
  async function verify(file?: File) {
    const id = ++request.current;
    if (!file) return setMessage('');
    const wheel = MEGA_WHEELS.find(w => w.filename === file.name);
    if (!wheel) return setMessage('Unknown filename. Choose an original v5.0.0 wheel from the release.');
    if (file.size !== wheel.sizeBytes) return setMessage('File size differs from the release. Do not install this file.');
    setMessage('Computing SHA-256…');
    try {
      const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const digest = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
      if (id === request.current) setMessage(digest === wheel.sha256
        ? `SHA-256 matches the v5.0.0 manifest for ${wheel.platform}. ${digest}`
        : `SHA-256 mismatch. Do not install this file. Computed digest: ${digest}`);
    } catch {
      if (id === request.current) setMessage('Cannot read or hash this file. Use the command-line checks below.');
    }
  }
  return <div className="rounded-xl border border-slate-700 p-5 mb-6">
    <label htmlFor="wheel" className="font-semibold">Check one wheel in your browser</label>
    <p className="text-sm text-slate-300 mt-2 mb-4">Your file stays on this device. A match confirms the bytes agree with the published manifest.
      For the five Linux builds, also check the <a className="link-accent" href={MEGA_LINKS.githubRepo + '/tree/v5.0.0/verify'}>release verification scripts</a>.</p>
    <input type="file" id="wheel" accept=".whl" onChange={e => void verify(e.target.files?.[0])}
      className="max-w-full text-sm file:bg-slate-800 file:text-cyan-200 file:py-2 file:px-3 file:mr-3 file:rounded-md file:border-0 file:cursor-pointer" />
    <p role="status" className="break-words text-sm mt-3">{message}</p>
  </div>;
}
