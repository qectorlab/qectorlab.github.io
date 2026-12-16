import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, RotateCcw, Rss, Search } from 'lucide-react';
import { SEO } from '../lib/seo';
import PostCard from '../components/PostCard';
import { blogPosts, TRACKS, type BlogPost, type Track } from '../lib/blogData';
import { MEGA_VERSION } from '../lib/releases';

const position = new Map(blogPosts.map((post, index) => [post.id, String(index + 1).padStart(2, '0')]));
const tracks = TRACKS.map((track) => ({
  ...track,
  posts: blogPosts.filter((post) => post.category === track.name),
}));
const filters = ['All', 'New', ...TRACKS.map((track) => track.name)] as const;
type Filter = 'All' | 'New' | Track;
const inTrack = (post: BlogPost, name: Filter) =>
  name === 'All' || (name === 'New' ? post.isNew : post.category === name);
const picks = ['16DecoderSelection', '27ShotsAndConfidence', '09GpuAcceleration']
  .map((id) => blogPosts.find((post) => post.id === id))
  .filter((post): post is BlogPost => Boolean(post));

const initialBits = [0, 0, 1, 0, 0];

function ParityDemo() {
  const [bits, setBits] = useState(initialBits);
  const checks = bits.slice(1).map((bit, i) => bit ^ bits[i]);
  return (
    <div className="parity-demo" role="group" aria-label="Five-bit repetition code">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-slate-100">Flip a bit</p>
        <button type="button" className="parity-demo__reset" onClick={() => setBits(initialBits)}>
          <RotateCcw size={13} aria-hidden="true" /> Reset
        </button>
      </div>
      <p className="text-sm text-slate-300">Each check lights up when its neighbors differ.</p>
      <div className="parity-demo__bits">
        {bits.map((bit, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Bit ${i + 1}, value ${bit}`}
            aria-pressed={Boolean(bit)}
            onClick={() => setBits((values) => values.map((value, j) => (i === j ? value ^ 1 : value)))}
          >
            {bit}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="parity-demo__checks">
        {checks.map((check, i) => (
          <div key={i} data-on={Boolean(check)}>
            <svg viewBox="0 0 100 36" preserveAspectRatio="none">
              <path d="M0 0 V8 L50 35 L100 8 V0" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span>{check}</span>
          </div>
        ))}
      </div>
      <div className="parity-demo__result">
        <span role="status" aria-atomic="true">Syndrome <strong>{checks.join('')}</strong></span>
        <Link to="/blog/01QecFoundations/" className="inline-flex items-center gap-1 link-accent">
          How it works <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function PostRow({ post, filtered }: { post: BlogPost; filtered: boolean }) {
  const Heading = filtered ? 'h2' : 'h3';
  return (
    <li>
      <Link to={`/blog/${post.id}/`} className="post-row">
        <span className="post-row__n">{position.get(post.id)}</span>
        <span className="post-row__main">
          <Heading className="post-row__title">{post.title}</Heading>
          <span className="post-row__text">{post.description}</span>
        </span>
        <span className="post-row__side">
          {post.isNew && <span className="post-row__new">New</span>}
          {filtered && <span>{post.category}</span>}
          <span>{post.readTime}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Blog() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const term = query.trim().toLowerCase();
  const filtering = Boolean(term) || activeFilter !== 'All';
  const filtered = blogPosts.filter((post) =>
    inTrack(post, activeFilter) && [post.title, post.description, post.category]
      .some((text) => text.toLowerCase().includes(term)),
  );

  return (
    <>
      <SEO
        title="Field notes on quantum error correction · QECTOR"
        description={`${blogPosts.length} articles on decoding quantum error correction codes, in reading order, from a first parity check to the tests behind the release. Examples run on QECTOR Mega v${MEGA_VERSION}.`}
      />

      <section className="page-hero section-padding notes-hero">
        <div className="max-w-6xl mx-auto notes-hero__inner">
          <div>
            <p className="page-hero__eyebrow">Field notes</p>
            <h1>Quantum error <span>correction</span></h1>
            <p className="page-hero__lead">
              Start with a single bit flip. Learn how to choose a decoder, measure logical errors and read the evidence
              behind QECTOR Mega v{MEGA_VERSION}.
            </p>
            <div className="notes-hero__facts">
              <span>{blogPosts.length} articles</span>
              <span>{TRACKS.length} tracks</span>
              <a href="/feed.xml" className="link-accent inline-flex items-center gap-2">
                <Rss size={14} aria-hidden="true" /> Atom feed
              </a>
            </div>
          </div>
          <ParityDemo />
        </div>
      </section>

      <section id="find-articles" className="section-padding notes-search" aria-label="Find an article">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center flex-wrap gap-x-5 gap-y-3 mb-4">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
              <input
                type="search"
                className="field !py-3 !pl-11"
                placeholder="Search articles by title or topic"
                aria-label="Search articles"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <span role="status" className="text-sm text-slate-300">
              {filtering ? `${filtered.length} of ${blogPosts.length} articles` : 'Python examples tested on v' + MEGA_VERSION}
            </span>
            {filtering && (
              <button
                type="button"
                className="link-accent text-sm"
                onClick={() => {
                  setQuery('');
                  setActiveFilter('All');
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by track">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={activeFilter === name}
                onClick={() => setActiveFilter(name)}
                className="chip"
              >
                {name}
                <span aria-hidden="true">{blogPosts.filter((post) => inTrack(post, name)).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {filtering ? (
        <section className="section-padding pb-24" aria-label="Matching articles">
          <div className="max-w-6xl mx-auto">
            {filtered.length === 0 ? (
              <p className="note">
                <span>
                  No article matches “{query.trim()}”{activeFilter !== 'All' ? ` in ${activeFilter}` : ''}. Try a
                  decoder name such as “blossom”, or clear the filters.
                </span>
              </p>
            ) : (
              <ul className="post-rows">
                {filtered.map((post) => <PostRow key={post.id} post={post} filtered />)}
              </ul>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="section-padding pb-12" aria-labelledby="blog-start">
            <div className="max-w-6xl mx-auto">
              <h2 id="blog-start" className="notes-heading mb-5">Start here</h2>
              <div className="post-grid">
                {picks.map((post) => <PostCard key={post.id} post={post} />)}
              </div>
            </div>
          </section>

          {tracks.map((track, index) => {
            const id = `blog-${track.name.toLowerCase().replace(/[^a-z]+/g, '-')}`;
            return (
              <section key={track.name} className="section-padding notes-track" aria-labelledby={id}>
                <div className="max-w-6xl mx-auto notes-track__inner">
                  <div className="notes-track__intro">
                    <span className="page-hero__eyebrow">Track {String(index + 1).padStart(2, '0')}</span>
                    <h2 className="notes-heading mt-3" id={id}>{track.name}</h2>
                    <p className="mt-3 text-slate-300 text-[15px] leading-relaxed">{track.description}</p>
                    <a href="#find-articles" className="mt-4 link-accent inline-flex items-center gap-2 text-sm">
                      <ArrowUp size={14} aria-hidden="true" /> Back to filters
                    </a>
                  </div>
                  <ol className="post-rows">
                    {track.posts.map((post) => <PostRow key={post.id} post={post} filtered={false} />)}
                  </ol>
                </div>
              </section>
            );
          })}
        </>
      )}
    </>
  );
}
