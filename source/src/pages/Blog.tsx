import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import { blogPosts, type BlogPost } from '../lib/blogData';
import { MEGA_VERSION } from '../lib/releases';

// Reading order is the number each article file starts with (01 … 26).
const byNumber = (a: BlogPost, b: BlogPost) => a.filename.localeCompare(b.filename);
const CURRENT = blogPosts.filter((post) => post.release === 'v5.0.0').sort(byNumber);
const ARCHIVE = blogPosts.filter((post) => post.release !== 'v5.0.0').sort(byNumber);
const number = (post: BlogPost) => post.filename.slice(0, 2);

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link to={`/blog/${post.id}`} className="post-card">
      <span className="post-card__meta">
        <span className={post.release === 'v5.0.0' ? 'badge-v5' : 'badge-legacy'}>{post.category}</span>
        <span className="post-card__time">
          <Clock size={12} aria-hidden="true" />
          {post.readTime}
        </span>
      </span>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <span className="post-card__more">
        Read the note <ArrowRight size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}

function PostRow({ post, heading: Heading }: { post: BlogPost; heading: 'h2' | 'h3' }) {
  return (
    <li>
      <Link to={`/blog/${post.id}`} className="post-row">
        <span className="post-row__n">{number(post)}</span>
        <span className="post-row__main">
          <Heading className="post-row__title">{post.title}</Heading>
          <span className="post-row__text">{post.description}</span>
        </span>
        <span className="post-row__side">
          <span>{post.category}</span>
          <span>{post.readTime}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Blog() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const seen = new Set<string>(['All']);
    for (const p of blogPosts) seen.add(p.category);
    return [...seen];
  }, []);

  const filtering = query.trim() !== '' || activeCategory !== 'All';
  const filtered = useMemo(
    () =>
      blogPosts
        .filter(
          (p) =>
            (activeCategory === 'All' || p.category === activeCategory) &&
            [p.title, p.description, p.category, p.release].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
        )
        .sort((a, b) => byNumber(b, a)),
    [activeCategory, query],
  );

  return (
    <>
      <SEO
        title="Field notes on quantum error correction · QECTOR"
        description="26 articles on decoding: six on QECTOR Mega v5.0.0 and its release tests, and twenty on the foundations, from codes and noise models to matching and belief propagation."
      />

      <PageHero
        narrow
        eyebrow="Field notes"
        title="Decoding, worked through by hand and in code."
        lead={`${blogPosts.length} articles. ${CURRENT.length} cover QECTOR Mega v${MEGA_VERSION} and its release tests. ${ARCHIVE.length} earlier ones explain the foundations: codes, noise models, matching and belief propagation. Their code targets the legacy v3 package; the mathematics still applies.`}
        facts={[
          { label: 'Current release', value: `${CURRENT.length} articles on v${MEGA_VERSION}` },
          { label: 'Foundations', value: `${ARCHIVE.length} articles from the v3 archive` },
          { label: 'Examples', value: 'Python, run against the packages' },
          { label: 'Start with', value: <Link to="/blog/25SyndromeAudit" className="link-accent">A faithful decode can still fail</Link> },
        ]}
      />

      <section className="section-padding pb-10" aria-label="Find an article">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center flex-wrap gap-4 mb-4">
            <input
              type="search"
              className="field !py-3 sm:max-w-md"
              placeholder="Search by title, topic or release"
              aria-label="Search articles"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span role="status" className="text-sm text-slate-300">
              {filtered.length} of {blogPosts.length} articles
            </span>
            {filtering && (
              <button
                type="button"
                className="link-accent text-sm"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className="chip"
              >
                {cat}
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
                  No article matches “{query.trim()}”{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}. Try a
                  decoder name such as “Blossom”, or clear the filters.
                </span>
              </p>
            ) : (
              <ul className="post-rows">
                {filtered.map((post) => (
                  <PostRow key={post.id} post={post} heading="h2" />
                ))}
              </ul>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="section-feature section-padding border-t border-slate-800/70" aria-labelledby="blog-current">
            <div className="max-w-6xl mx-auto">
              <SectionHeader
                id="blog-current"
                index="01"
                eyebrow={`QECTOR Mega v${MEGA_VERSION}`}
                heading="The current release, explained."
                description="How the engine checks its answers, what the release tests measured, and two experiments you can run on a laptop."
              />
              <div className="post-grid">
                {[...CURRENT].reverse().map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>

          <section className="section-feature section-padding border-t border-slate-800/70 bg-[#060c16]/70" aria-labelledby="blog-archive">
            <div className="max-w-6xl mx-auto">
              <SectionHeader
                id="blog-archive"
                index="02"
                eyebrow="Foundations · v3 archive"
                heading="Twenty notes on how decoding works."
                description={
                  <>
                    Written in August 2026 with the manual of QECTOR Decoder v3. Read them in order for a course from the
                    decoder contract to shipping a release. Class names in their code are those of the legacy package;
                    for the current ones see{' '}
                    <Link to="/how-it-works" className="link-accent">
                      how it works
                    </Link>
                    .
                  </>
                }
              />
              <ol className="post-rows">
                {ARCHIVE.map((post) => (
                  <PostRow key={post.id} post={post} heading="h3" />
                ))}
              </ol>
            </div>
          </section>
        </>
      )}
    </>
  );
}
