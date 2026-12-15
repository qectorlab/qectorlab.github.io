import { useMemo, useState } from 'react';
import api from '../content/api-5.0.0.json';

// API index generated from the shipped qector_mega 5.0.0 wheel stubs
// (qector_mega.pyi, sinter_plugin.py, qiskit_adapter.py).

interface ApiItem {
  name: string;
  kind: string;
  signature: string;
  summary: string;
  methods: { name: string; signature: string }[];
}

const KINDS = ['class', 'exception', 'function', 'module'] as const;

export default function ApiIndex() {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<string>('all');
  const items = api.items as ApiItem[];

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: items.length };
    for (const item of items) c[item.kind] = (c[item.kind] ?? 0) + 1;
    return c;
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (kind === 'all' || i.kind === kind) &&
        (!q ||
          i.name.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q) ||
          i.methods.some((m) => m.name.toLowerCase().includes(q))),
    );
  }, [items, query, kind]);

  const labels: Record<string, string> = {
    all: 'All',
    class: 'Classes',
    exception: 'Exceptions',
    function: 'Functions',
    module: 'Modules',
  };

  return (
    <section className="section-padding pb-24" aria-labelledby="api-index">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h2 id="api-index" className="text-3xl font-bold">
            Complete API Index
          </h2>
          <span className="badge-v5">qector_mega v{api.version}</span>
        </div>
        <p className="text-secondary text-sm mb-6 max-w-3xl">
          Extracted directly from the machine-checked type stubs shipped in the{' '}
          <code className="font-mono text-cyan-200">{api.package} {api.version}</code> wheels ({api.generated}):{' '}
          {counts.class ?? 0} classes, {counts.exception ?? 0} typed exceptions, {counts.function ?? 0} functions, and{' '}
          {counts.module ?? 0} ecosystem submodules ({items.length} entries total).
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          <label className="sr-only" htmlFor="api-q">
            Filter the API index
          </label>
          <input
            id="api-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by symbol, method, or description (e.g. SparseBlossom, BPOSD, CUDA, license)..."
            className="flex-1 min-w-[16rem] bg-surface border border-gridline rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-muted-foreground focus:outline-none focus:border-cyan-300/60"
          />
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Symbol kind">
            {['all', ...KINDS].map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  kind === k
                    ? 'border-cyan-300/50 text-cyan-200 bg-cyan-300/15'
                    : 'border-gridline text-secondary hover:text-slate-100 bg-surface/60'
                }`}
              >
                {labels[k]} ({counts[k] ?? 0})
              </button>
            ))}
          </div>
        </div>

        <ul className="space-y-3">
          {shown.map((i) => (
            <li
              key={i.name}
              className="bg-[#091126]/65 border border-slate-800/90 hover:border-cyan-300/30 rounded-2xl p-4 transition-colors"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${
                    i.kind === 'exception'
                      ? 'text-gold-300 border-gold-400/30 bg-gold-400/10'
                      : i.kind === 'class'
                        ? 'text-cyan-300 border-cyan-300/25 bg-cyan-300/10'
                        : 'text-slate-300 border-slate-700 bg-slate-800/60'
                  }`}
                >
                  {i.kind}
                </span>
                <code className="font-mono text-cyan-200 text-sm break-all">
                  {i.name}
                  <span className="text-slate-400">{i.signature}</span>
                </code>
              </div>
              {i.summary && <p className="text-secondary text-sm mt-2 leading-relaxed">{i.summary}</p>}
              {i.methods.length > 0 && (
                <details className="mt-2.5">
                  <summary className="text-xs text-cyan-300/90 cursor-pointer hover:text-cyan-200 select-none">
                    {i.methods.length} public {i.kind === 'module' ? 'exports' : 'methods'}
                  </summary>
                  <ul className="mt-2 grid md:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 border-t border-slate-800/80">
                    {i.methods.map((m) => (
                      <li key={m.name}>
                        <code className="font-mono text-xs text-slate-200 break-all">
                          {m.name}
                          <span className="text-muted-foreground">{m.signature}</span>
                        </code>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
          {shown.length === 0 && (
            <li className="text-muted-foreground text-sm py-8 text-center">No symbols match your filter.</li>
          )}
        </ul>
      </div>
    </section>
  );
}
