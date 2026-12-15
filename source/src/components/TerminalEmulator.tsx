import { useState, useRef, useEffect } from 'react';
import { Terminal, ChevronRight, Play } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'success' | 'info';
}

export default function TerminalEmulator() {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    { text: 'QECTOR Mega v5.0.0 Interactive Command Preview (local simulation)', type: 'info' },
    { text: 'Type "help" to inspect real install, SHA256SUMS, and verification commands.', type: 'info' },
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof screen.scrollTo === 'function') {
      screen.scrollTo({ top: screen.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      screen.scrollTop = screen.scrollHeight;
    }
  }, [lines, isExecuting]);

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    setLines((prev) => [...prev, { text: `qector@mega-v5:~$ ${cmd}`, type: 'input' }]);
    setInput('');
    setIsExecuting(true);

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    if (trimmed === 'help') {
      await sleep(150);
      setLines((prev) => [
        ...prev,
        { text: 'Available preview commands:', type: 'info' },
        { text: '  pip install qector-mega==5.0.0  - Install prebuilt v5.0.0 wheel', type: 'output' },
        { text: '  sha256sum -c SHA256SUMS         - Verify 7 release wheel digests', type: 'output' },
        { text: '  license-status                  - Inspect offline QM4 capabilities', type: 'output' },
        { text: '  clear                           - Clear terminal output', type: 'output' },
      ]);
    } else if (trimmed === 'clear') {
      setLines([]);
    } else if (trimmed.startsWith('pip install')) {
      await sleep(250);
      setLines((prev) => [
        ...prev,
        { text: 'Preview: downloads the prebuilt wheel for Linux x86_64, Windows x64, or macOS ARM64.', type: 'output' },
        { text: 'Requires: Python 3.9–3.13, numpy>=1.24. Closed-source wheels only (no sdist).', type: 'output' },
        { text: '✓ Run in your own shell: pip install qector-mega==5.0.0', type: 'success' },
      ]);
    } else if (trimmed.startsWith('sha256sum')) {
      await sleep(250);
      setLines((prev) => [
        ...prev,
        { text: 'Preview: compares downloaded wheels against GitHub Release v5.0.0 SHA256SUMS:', type: 'output' },
        { text: '  5 Linux manylinux_2_35_x86_64 wheels (cp39–cp313, --features full)', type: 'output' },
        { text: '  1 macOS 11+ arm64 cp39-abi3 wheel + 1 Windows amd64 cp39-abi3 wheel', type: 'output' },
        { text: '✓ Provenance & CycloneDX SBOM archived at doi:10.5281/zenodo.25180612', type: 'success' },
      ]);
    } else if (trimmed === 'license-status' || trimmed === 'status') {
      await sleep(250);
      setLines((prev) => [
        ...prev,
        { text: 'python -c "import qector_mega as qm; print(qm.__version__, qm.license_info())"', type: 'output' },
        { text: 'Offline Ed25519 verification: zero network calls, zero telemetry.', type: 'output' },
        { text: 'Community core (35 classes) works with no key; commercial QM4 tokens via admin@qector.store.', type: 'success' },
      ]);
    } else {
      await sleep(150);
      setLines((prev) => [
        ...prev,
        { text: `Command not in preview: "${cmd}". Type "help" for available commands.`, type: 'info' },
      ]);
    }

    setIsExecuting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isExecuting) return;
    handleCommand(input);
  };

  return (
    <div className="flex flex-col border border-slate-800 bg-[#050b1a]/95 rounded-2xl overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-300" aria-hidden="true" />
          <span className="font-mono text-xs text-slate-300 font-semibold">qector-mega-5.0.0.sh</span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/70" />
        </div>
      </div>

      <div
        ref={screenRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="p-5 font-mono text-xs h-64 overflow-y-auto space-y-2 select-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
      >
        {lines.map((line, idx) => {
          let colorClass = 'text-slate-300';
          if (line.type === 'input') colorClass = 'text-cyan-300 font-semibold';
          else if (line.type === 'success') colorClass = 'text-emerald-400 font-semibold';
          else if (line.type === 'info') colorClass = 'text-gold-300';

          return (
            <div key={idx} className={`${colorClass} leading-relaxed whitespace-pre-wrap`}>
              {line.text}
            </div>
          );
        })}
        {isExecuting && (
          <div aria-hidden="true" className="text-muted-foreground animate-pulse flex items-center gap-1">
            <span>Running preview...</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center border-t border-slate-800 bg-slate-900/60 px-4 py-2.5">
        <ChevronRight className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isExecuting}
          className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-cyan-200 px-2 py-1 placeholder-slate-400"
          placeholder='Try "help", "pip install qector-mega==5.0.0", or "sha256sum -c SHA256SUMS"...'
          aria-label="Terminal input"
        />
        <button
          type="submit"
          disabled={isExecuting || !input.trim()}
          className="p-1.5 text-cyan-300 hover:text-cyan-200 disabled:text-slate-600 transition-colors"
          aria-label="Run command"
        >
          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
