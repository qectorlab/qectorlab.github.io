import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from './PageHero';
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
          if (href.startsWith('/') && !href.endsWith('.txt')) return <Link key={i} to={href} className="link-accent">{t.text}</Link>;
          const external = href.startsWith('http');
          return (
            <a key={i} href={href} className="link-accent [overflow-wrap:anywhere]" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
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

      <PageHero
        narrow
        eyebrow={doc.badge}
        title={doc.title}
        lead={<Inline text={doc.intro} />}
        actions={
          <>
            <Link to={doc.twin} hrefLang={fr ? 'en' : 'fr'} className="btn-outline text-sm">
              {fr ? 'English version' : 'Version française'}
            </Link>
            {doc.version && <span className="legal__version">{doc.version}</span>}
          </>
        }
      />

      <section className="section-padding pb-24">
        <div className="legal max-w-6xl mx-auto">
          <nav aria-label={fr ? 'Sommaire' : 'Contents'} className="legal__toc">
            <h2>{fr ? 'Sommaire' : 'Contents'}</h2>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal__body">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id} className={`legal__section scroll-mt-28${s.accent ? ' legal__section--accent' : ''}`}>
                <h2>{s.heading}</h2>
                {s.paras?.map((p, i) => (
                  <p key={i}>
                    <Inline text={p} />
                  </p>
                ))}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b, i) => (
                      <li key={i}>
                        <Inline text={b} />
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="data-table data-table--stack" tabIndex={0} role="region" aria-label={s.heading}>
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{s.table.head[0]}</th>
                          <th scope="col">{s.table.head[1]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map(([a, b], i) => (
                          <tr key={i}>
                            <th scope="row">
                              <Inline text={a} />
                            </th>
                            <td data-label={s.table?.head[1]}>
                              <Inline text={b} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
