import { useMemo, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { tokenize } from '../lib/highlight';
import { useIsFrench } from '../lib/i18n';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

/**
 * A code sample with its file name, language and a copy button that is always
 * visible (touch screens have no hover). Highlighting only wraps pieces of
 * the text in spans, so selecting or copying gives the exact code.
 */
export default function CodeBlock({ code, language = 'python', filename, className = '' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const fr = useIsFrench();
  const tokens = useMemo(() => tokenize(code, language), [code, language]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(fr ? 'Copiez ce code' : 'Copy this code', code);
    }
  };

  const copyLabel = fr ? 'Copier' : 'Copy';
  const copiedLabel = fr ? 'Copié' : 'Copied';

  return (
    <div className={`code-block ${className}`}>
      <div className="code-block__bar">
        <span className="flex items-center gap-2.5 min-w-0">
          {filename && <span className="truncate">{filename}</span>}
          <span className="code-block__lang">{language}</span>
        </span>
        <button type="button" onClick={handleCopy} className="code-block__copy">
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{copied ? copiedLabel : copyLabel}</span>
          {filename && <span className="sr-only"> {filename}</span>}
        </button>
      </div>
      <pre tabIndex={0} aria-label={filename ? `${filename} (${language})` : `${language} code`}>
        <code className={`language-${language}`}>
          {tokens.map((token, index) =>
            token.kind ? (
              <span key={index} className={`tok-${token.kind}`}>
                {token.text}
              </span>
            ) : (
              token.text
            ),
          )}
        </code>
      </pre>
      <span className="sr-only" aria-live="polite">
        {copied ? (fr ? 'Code copié dans le presse-papiers' : 'Code copied to clipboard') : ''}
      </span>
    </div>
  );
}
