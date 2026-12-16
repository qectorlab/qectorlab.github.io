import { lazy, Suspense, useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../lib/seo';
import { blogPosts } from '../lib/blogData';
import { EmbeddedPostContext } from '../lib/embeddedPost';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import ArticleAids from '../components/ArticleAids';
import { ArrowLeft, ArrowRight, Calendar, Clock, Info } from 'lucide-react';

const MarkdownArticle = lazy(() => import('../components/MarkdownArticle'));

// Reading order: the number each article file starts with (01 … 26).
const readingOrder = [...blogPosts].sort((a, b) => a.filename.localeCompare(b.filename));

interface FetchedState {
  filename: string;
  markdown: string | null;
  error: string | null;
}

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);
  const related = blogPosts.filter((p) => p.id !== id && p.release === post?.release).slice(0, 3);
  const position = post ? readingOrder.indexOf(post) : -1;
  const previous = position > 0 ? readingOrder[position - 1] : null;
  const next = position >= 0 && position < readingOrder.length - 1 ? readingOrder[position + 1] : null;
  const embedded = useContext(EmbeddedPostContext);

  const hasEmbedded = Boolean(post && embedded && embedded.filename === post.filename);
  const [fetched, setFetched] = useState<FetchedState | null>(null);

  useEffect(() => {
    if (!post || hasEmbedded) return;
    let active = true;
    fetch(`/blog/${post.filename}`)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((text) => {
        if (active) setFetched({ filename: post.filename, markdown: text, error: null });
      })
      .catch((err) => {
        if (active) {
          setFetched({
            filename: post.filename,
            markdown: null,
            error: err instanceof Error ? err.message : 'Failed to load article',
          });
        }
      });
    return () => {
      active = false;
    };
  }, [post, hasEmbedded]);

  if (!post) {
    return (
      <section className="py-24 section-padding text-center">
        <SEO title="Article Not Found · QECTOR Blog" description="Requested article not found." noindex />
        <h1 className="text-3xl font-bold text-slate-100 mb-4">Article Not Found</h1>
        <Link to="/blog" className="btn-cyan text-sm">
          Back to Blog
        </Link>
      </section>
    );
  }

  const content = hasEmbedded
    ? embedded!.markdown
    : fetched?.filename === post.filename
      ? fetched.markdown
      : null;
  const error = !hasEmbedded && fetched?.filename === post.filename ? fetched.error : null;

  return (
    <>
      <SEO title={`${post.title} · QECTOR Blog`} description={post.description} />

      <section className="pt-12 pb-24 section-padding">
        <div className="mx-auto max-w-3xl xl:max-w-none xl:grid xl:grid-cols-[minmax(0,48rem)_15rem] xl:justify-center xl:gap-14">
          <div className="min-w-0">
            <Link to="/blog" className="link-accent inline-flex items-center gap-2 text-xs font-mono mb-6">
              <ArrowLeft size={14} aria-hidden="true" />
              All QEC Field Notes
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={post.release === 'v5.0.0' ? 'badge-v5' : 'badge-legacy'}>{post.category}</span>
              <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1">
                <Calendar size={12} aria-hidden="true" />
                {post.date}
              </span>
              <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1">
                <Clock size={12} aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50 mb-4 leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">{post.description}</p>

            {post.release === 'v3' && (
              <div className="mb-8 p-4 rounded-xl bg-gold-400/5 border border-gold-400/25 flex items-start gap-3 text-sm text-slate-200">
                <Info size={16} className="text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong className="text-gold-200">From the v3 archive.</strong> This note was written in August 2026
                  alongside the v3 manual (DOI 10.5281/zenodo.21941046), and its code targets{' '}
                  <code className="text-slate-100">qector-decoder-v3</code>. The mathematics remain valid; the current
                  release is{' '}
                  <Link to="/decoder" className="link-accent font-semibold">
                    QECTOR Mega v{MEGA_VERSION}
                  </Link>{' '}
                  (<code className="text-cyan-200">pip install qector-mega=={MEGA_VERSION}</code>), licensed directly
                  via <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
                </p>
              </div>
            )}

            {error && (
              <div className="card-surface text-sm text-red-300" role="alert">
                Could not load this article ({error}).{' '}
                <a href={`/blog/${post.filename}`} className="link-accent">
                  Open the Markdown source
                </a>{' '}
                instead.
              </div>
            )}

            {content && (
              <article className="prose prose-invert prose-slate max-w-none min-w-0 overflow-x-hidden prose-headings:text-slate-100 prose-a:text-cyan-300 prose-code:text-cyan-200 prose-pre:bg-transparent prose-pre:p-0">
                <Suspense fallback={<p className="text-sm text-slate-400">Rendering article…</p>}>
                  <MarkdownArticle content={content.replace(/^#\s+[^\n]+\n+/, '')} />
                </Suspense>
              </article>
            )}

            {(previous || next) && (
              <nav aria-label="Previous and next articles" className="mt-14 grid gap-4 sm:grid-cols-2">
                {previous ? (
                  <Link to={`/blog/${previous.id}/`} className="tile group">
                    <span className="kicker !text-slate-400 mb-1.5">
                      <ArrowLeft size={13} aria-hidden="true" />
                      Previous note
                    </span>
                    <span className="block font-semibold text-slate-100 group-hover:text-cyan-200 leading-snug">
                      {previous.title}
                    </span>
                  </Link>
                ) : (
                  <span className="hidden sm:block" />
                )}
                {next && (
                  <Link to={`/blog/${next.id}/`} className="tile group sm:text-right">
                    <span className="kicker !text-slate-400 mb-1.5">
                      Next note
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                    <span className="block font-semibold text-slate-100 group-hover:text-cyan-200 leading-snug">
                      {next.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}

            {related.length > 0 && (
              <aside className="mt-10 pt-8 border-t border-slate-800">
                <h2 className="text-xl font-semibold mb-4">Further reading</h2>
                <ul className="space-y-3">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link to={`/blog/${item.id}/`} className="tile group flex items-start justify-between gap-4">
                        <span className="min-w-0">
                          <span className="block font-semibold text-slate-100 group-hover:text-cyan-200 leading-snug">
                            {item.title}
                          </span>
                          <span className="block text-sm text-slate-400 mt-1 leading-relaxed">{item.description}</span>
                        </span>
                        <ArrowRight size={16} className="text-cyan-300 shrink-0 mt-1" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>

          <ArticleAids key={post.id} />
        </div>
      </section>
    </>
  );
}
