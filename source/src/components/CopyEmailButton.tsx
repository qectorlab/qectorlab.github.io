import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyTextButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export default function CopyTextButton({
  text,
  label,
  copiedLabel = 'Copied',
  className = '',
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(copiedLabel === 'Copié' ? 'Copier le texte' : 'Copy this text', text);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:text-cyan-200 hover:border-cyan-300/40 transition-colors text-sm font-mono ${className}`}
      aria-label={copied ? `${text} copied` : `Copy ${text}`}
    >
      {copied ? (
        <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : (label ?? text)}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${text} copied to clipboard` : ''}
      </span>
    </button>
  );
}
