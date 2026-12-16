import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import NeuralReveal from '../components/NeuralReveal';
import { blogPosts } from '../lib/blogData';
import { ArrowRight, Clock } from 'lucide-react';

export default function Blog() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const seen = new Set<string>(['All']);
    for (const p of blogPosts) seen.add(p.category);
    return [...seen];
  }, []);

  const filtered = useMemo(
    () => blogPosts.filter(p => (activeCategory === 'All' || p.category === activeCategory) &&
      [p.title, p.description, p.category, p.release].join(' ').toLowerCase().includes(query.trim().toLowerCase())),
    [activeCategory, query],
  );

  return (
    <>
      <SEO
        title="QEC Field Notes · QECTOR Blog"
        description="26 technical field notes on QECTOR Mega v5.0.0, qLDPC Gross-code BP-OSD, f64 CUDA parity, Sparse Blossom, syndrome faithfulness, DEMs, and reproducible QEC engineering."
      />

      <section className="pt-14 pb-12 md:py-20 section-padding">
        <div className="max-w-6xl mx-auto">
          <span className="eyebrow-pill mb-5">{blogPosts.length} Technical Field Notes · Mega v5.0.0 &amp; Foundations</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-slate-50">
            <NeuralReveal text="QEC Field Notes" triggerOnView={false} />
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            Work through a decoder by hand, reproduce a Python experiment or examine the release tests. The archive keeps the original v3 examples separate from the six Mega articles.
          </p>
        </div>
      </section>

      <section className="section-padding pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center flex-wrap gap-4 mb-5">
            <input type="search" className="field !py-3 sm:max-w-md"
              placeholder="Search by title, topic or release" aria-label="Search articles"
              value={query} onChange={event => setQuery(event.target.value)} />
            <span role="status" className="text-sm text-slate-300">{filtered.length} of {blogPosts.length} articles</span>
            {(query || activeCategory !== 'All') && (
              <button type="button" className="link-accent text-sm" onClick={() => { setQuery(''); setActiveCategory('All'); }}>
                Clear filters
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter articles by topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  activeCategory === cat
                    ? 'bg-cyan-300/15 border-cyan-300/50 text-cyan-200'
                    : 'bg-[#0d1624] border-slate-800 text-slate-300 hover:border-slate-600 hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="card-surface text-slate-300">
              No article matches “{query.trim()}”{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}. Try a decoder
              name such as “Blossom”, or clear the filters.
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className={`card-surface group flex flex-col justify-between ${
                  post.release === 'v5.0.0' ? 'border-cyan-300/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={post.release === 'v5.0.0' ? 'badge-v5' : 'badge-legacy'}>
                      {post.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 inline-flex items-center gap-1">
                      <Clock size={12} aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-100 group-hover:text-cyan-200 transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">{post.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-500">{post.date}</span>
                  <span className="font-semibold text-cyan-300 inline-flex items-center gap-1">
                    Read note <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
