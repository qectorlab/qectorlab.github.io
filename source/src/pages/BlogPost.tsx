import { lazy, Suspense, useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../lib/seo';
import { blogPosts } from '../lib/blogData';
import { EmbeddedPostContext } from '../lib/embeddedPost';
import ArticleAids from '../components/ArticleAids';
import { ArrowLeft, ArrowRight, Calendar, Clock, Info } from 'lucide-react';

const MarkdownArticle = lazy(() => import('../components/MarkdownArticle'));

// blogPosts is in reading order: track by track, each from first principles onward.
const readingOrder = blogPosts;

interface FetchedState {
  filename: string;
  markdown: string | null;
  error: string | null;
}

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);
  const position = post ? readingOrder.indexOf(post) : -1;
  const previous = position > 0 ? readingOrder[position - 1] : null;
  const next = position >= 0 && position < readingOrder.length - 1 ? readingOrder[position + 1] : null;
  // Same track, leaving out the two articles already offered as previous and next.
  const related = blogPosts
    .filter((p) => !p.legacy && p.category === post?.category && p !== post && p !== previous && p !== next)
    .slice(0, 3);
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
        <h1 className="text-3xl font-bold text-slate-100 mb-4">Article not found</h1>
        <p className="text-slate-300 mb-6">No article has this address. The index lists all {blogPosts.length}.</p>
        <Link to="/blog" className="btn-cyan text-sm">
          Back to the articles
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
            <header className="post-head">
              <Link to="/blog" className="post-head__back">
                <ArrowLeft size={14} aria-hidden="true" />
                All articles
              </Link>
              <div className="post-head__meta">
                <span className={post.legacy ? 'badge-legacy' : 'badge-v5'}>{post.legacy ? 'v3 package' : post.category}</span>
                <span>
                  <Calendar size={12} aria-hidden="true" />
                  {post.date}
                </span>
                <span>
                  <Clock size={12} aria-hidden="true" />
                  {post.readTime}
                </span>
                {position >= 0 && (
                  <span>
                    Article {position + 1} of {readingOrder.length}
                  </span>
                )}
              </div>
              <h1>{post.title}</h1>
              <p className="post-head__lead">{post.description}</p>
            </header>

            {post.legacy && (
              <div className="note mb-8">
                <Info size={18} aria-hidden="true" />
                <p>
                  <strong>An earlier note, written for the v3 package.</strong> It dates from August 2026 and follows
                  the manual of QECTOR Decoder v3 (DOI 10.5281/zenodo.21941046). Its code uses the class names of{' '}
                  <code>qector-decoder-v3</code> and has not been run on the current release. The mathematics still
                  applies. For version 5 see{' '}
                  <Link to="/how-it-works" className="link-accent">
                    how it works
                  </Link>{' '}
                  and{' '}
                  <Link to="/getting-started" className="link-accent">
                    the tutorial
                  </Link>
                  .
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
                      Previous article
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
                      Next article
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
                <h2 className="sub-head">More in {post.category}</h2>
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
