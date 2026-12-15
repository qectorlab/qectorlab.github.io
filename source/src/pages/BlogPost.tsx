import { lazy, Suspense, useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../lib/seo';
import { blogPosts } from '../lib/blogData';
import { EmbeddedPostContext } from '../lib/embeddedPost';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { ArrowLeft, Calendar, Clock, Info } from 'lucide-react';

const MarkdownArticle = lazy(() => import('../components/MarkdownArticle'));

interface FetchedState {
  filename: string;
  markdown: string | null;
  error: string | null;
}

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);
  const related = blogPosts.filter(p => p.id !== id && p.release === post?.release).slice(0, 3);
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
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-cyan-200 mb-6"
          >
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
          <p className="text-base text-slate-300 leading-relaxed mb-6">{post.description}</p>

          {post.release === 'v3' && (
            <div className="mb-8 p-4 rounded-2xl bg-cyan-300/10 border border-cyan-300/25 flex items-start gap-3 text-xs text-slate-200">
              <Info size={15} className="text-cyan-300 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Series Note:</strong> This foundational QEC note was written in August 2026 alongside the v3
                manual (DOI 10.5281/zenodo.21941046). The mathematics remain valid; the current flagship release is{' '}
                <Link to="/decoder" className="link-accent font-semibold">
                  QECTOR Mega v{MEGA_VERSION}
                </Link>{' '}
                (<code className="text-cyan-200">pip install qector-mega=={MEGA_VERSION}</code>), with direct licensing
                via <a href={MEGA_LINKS.licensingMailto} className="link-accent">admin@qector.store</a>.
              </p>
            </div>
          )}

          {error && (
            <div className="card-surface text-sm text-red-300">Could not load article: {error}</div>
          )}

          {content && (
            <article className="prose prose-invert prose-slate max-w-none min-w-0 overflow-x-hidden prose-headings:text-slate-100 prose-a:text-cyan-300 prose-code:text-cyan-200 prose-pre:bg-transparent prose-pre:p-0">
              <Suspense fallback={<p className="text-sm text-slate-400">Rendering article…</p>}>
                <MarkdownArticle content={content.replace(/^#\s+[^\n]+\n+/, '')} />
              </Suspense>
            </article>
          )}
          <aside className="mt-14 pt-8 border-t border-slate-700">
            <h2 className="text-xl font-semibold mb-4">Further reading</h2>
            {related.map(item => <Link key={item.id} className="block link-accent py-3" to={`/blog/${item.id}/`}>{item.title} ↗</Link>)}
          </aside>
        </div>
      </section>
    </>
  );
}
