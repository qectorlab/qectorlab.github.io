import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from './NeuralReveal';
import { alternatesFor, splitCode, tokenize, type LegalDoc } from '../lib/legal';

function Inline({ text }: { text: string }) {
  return (
    <>
      {tokenize(text).map((t, i) => {
        if (t.kind === 'bold') {
          return (
            <strong key={i} className="font-semibold text-slate-50">
              {splitCode(t.text).map((c, j) =>
                c.kind === 'code' ? <code key={j} className="font-mono text-[0.9em] text-cyan-200">{c.text}</code> : c.text,
              )}
            </strong>
          );
        }
        if (t.kind === 'code') return <code key={i} className="font-mono text-[0.9em] text-cyan-200">{t.text}</code>;
        if (t.kind === 'link') {
          const href = t.href ?? '#';
          if (href.startsWith('/') && !href.endsWith('.txt')) return <Link key={i} to={href} className="text-cyan-300 hover:underline">{t.text}</Link>;
          const external = href.startsWith('http');
          return (
            <a key={i} href={href} className="text-cyan-300 hover:underline [overflow-wrap:anywhere]" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {t.text}
            </a>
          );
        }
        return <span key={i}>{t.text}</span>;
      })}
    </>
  );
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const fr = doc.lang === 'fr';
  return (
    <>
      <SEO title={doc.seoTitle} description={doc.description} lang={doc.lang} alternates={alternatesFor(doc)} />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-3xl mx-auto">
          <span className="eyebrow-pill mb-5">{doc.badge}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-5 text-slate-50">
            <NeuralReveal text={doc.title} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            <Inline text={doc.intro} />
          </p>
          <p className="text-sm text-slate-400 mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            {doc.version && <span>{doc.version}</span>}
            <Link to={doc.twin} hrefLang={fr ? 'en' : 'fr'} className="link-accent">
              {fr ? 'English version' : 'Version française'}
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding pb-24">
        <div className="max-w-3xl mx-auto space-y-8">
          <nav aria-label={fr ? 'Sommaire' : 'Contents'} className="card-surface">
            <h2 className="kicker !text-slate-400 mb-3">{fr ? 'Sommaire' : 'Contents'}</h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm list-none pl-0">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-secondary hover:text-cyan-300">{s.heading}</a>
                </li>
              ))}
            </ul>
          </nav>

          {doc.sections.map((s) => (
            <div key={s.id} id={s.id} className={`card-surface scroll-mt-24 ${s.accent ? 'border-cyan-300/25' : ''}`}>
              <h2 className="text-xl font-bold mb-4">{s.heading}</h2>
              {s.paras?.map((p, i) => (
                <p key={i} className="text-secondary text-sm leading-relaxed mb-3 last:mb-0">
                  <Inline text={p} />
                </p>
              ))}
              {s.bullets && (
                <ul className="space-y-2 text-secondary text-sm leading-relaxed list-disc pl-5 mt-2">
                  {s.bullets.map((b, i) => (
                    <li key={i}><Inline text={b} /></li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="overflow-x-auto mt-3" tabIndex={0} role="region" aria-label={s.heading}>
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-gridline">
                        <th className="py-2 pr-4 font-semibold text-slate-100">{s.table.head[0]}</th>
                        <th className="py-2 font-semibold text-slate-100">{s.table.head[1]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map(([a, b], i) => (
                        <tr key={i} className="border-b border-gridline/50 align-top">
                          <td className="py-2 pr-4 text-slate-100 md:whitespace-nowrap"><Inline text={a} /></td>
                          <td className="py-2 text-secondary"><Inline text={b} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
