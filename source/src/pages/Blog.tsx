import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../lib/seo';
import PageHero from '../components/PageHero';
import SectionHeader from '../components/SectionHeader';
import PostCard from '../components/PostCard';
import { blogPosts, TRACKS, type BlogPost } from '../lib/blogData';
import { MEGA_VERSION } from '../lib/releases';

// blogPosts is already in reading order: track by track, each from first principles onward.
// Articles not yet rewritten for version 5 (`legacy`) come last and are listed apart.
const POSITION = new Map(blogPosts.map((post, index) => [post.id, index + 1]));
const number = (post: BlogPost) => String(POSITION.get(post.id) ?? 0).padStart(2, '0');
const CURRENT = blogPosts.filter((post) => !post.legacy);
const EARLIER = blogPosts.filter((post) => post.legacy);
const NEW_POSTS = CURRENT.filter((post) => post.isNew);
const LIVE_TRACKS = TRACKS.filter((track) => CURRENT.some((post) => post.category === track.name));
const EARLIER_LABEL = 'Earlier notes';
// The first three of these that are current.
const START_HERE = [
  '01QecFoundations',
  '16DecoderSelection',
  '21QectorMegaV5Architecture',
  '25SyndromeAudit',
  '26PairedDecoderBenchmarks',
]
  .map((id) => CURRENT.find((post) => post.id === id))
  .filter((post): post is BlogPost => Boolean(post))
  .slice(0, 3);
const FILTERS = [
  'All',
  ...LIVE_TRACKS.map((track) => track.name),
  ...(NEW_POSTS.length > 0 ? ['New'] : []),
  ...(EARLIER.length > 0 ? [EARLIER_LABEL] : []),
];
const matchesFilter = (post: BlogPost, filter: string) => {
  if (filter === 'All') return true;
  if (filter === 'New') return Boolean(post.isNew);
  if (filter === EARLIER_LABEL) return Boolean(post.legacy);
  return !post.legacy && post.category === filter;
};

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
          {post.isNew && <span className="post-row__new">New</span>}
          <span>{post.legacy ? 'v3 package' : post.category}</span>
          <span>{post.readTime}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Blog() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtering = query.trim() !== '' || activeFilter !== 'All';
  const filtered = useMemo(
    () =>
      blogPosts.filter(
        (post) =>
          matchesFilter(post, activeFilter) &&
          [post.title, post.description, post.category].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [activeFilter, query],
  );

  return (
    <>
      <SEO
        title="Field notes on quantum error correction · QECTOR"
        description={`${blogPosts.length} articles on decoding quantum error correction codes, in reading order, from a first parity check to the tests behind the release. Examples run on QECTOR Mega v${MEGA_VERSION}.`}
      />

      <PageHero
        narrow
        eyebrow="Field notes"
        title="Decoding, worked through by hand and in code."
        lead={
          EARLIER.length === 0
            ? `${CURRENT.length} articles in reading order, from a first parity check to the tests behind the release. Every Python example was run on the QECTOR Mega v${MEGA_VERSION} wheel, and what it printed is shown under it.`
            : `${CURRENT.length} articles are written for QECTOR Mega v${MEGA_VERSION}: their Python examples were run on the released wheel, and what they printed is shown under them. ${EARLIER.length} earlier notes were written for the older v3 package and are being rewritten.`
        }
        facts={[
          { label: `For v${MEGA_VERSION}`, value: `${CURRENT.length} articles, ${LIVE_TRACKS.length} tracks` },
          NEW_POSTS.length > 0
            ? { label: 'New this month', value: `${NEW_POSTS.length} articles` }
            : { label: 'Earlier notes', value: `${EARLIER.length}, for the v3 package` },
          { label: 'Examples', value: `Run on v${MEGA_VERSION}, output shown` },
          {
            label: 'Start with',
            value: (
              <Link to={`/blog/${START_HERE[0].id}`} className="link-accent">
                {START_HERE[0].title}
              </Link>
            ),
          },
        ]}
      />

      <section className="section-padding pb-10" aria-label="Find an article">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center flex-wrap gap-4 mb-4">
            <input
              type="search"
              className="field !py-3 sm:max-w-md"
              placeholder="Search by title or topic"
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
                  setActiveFilter('All');
                }}
              >
                Clear filters
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by track">
            {FILTERS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={activeFilter === name}
                onClick={() => setActiveFilter(name)}
                className="chip"
              >
                {name}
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
                {filtered.map((post) => (
                  <PostRow key={post.id} post={post} heading="h2" />
                ))}
              </ul>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="section-feature section-padding border-t border-slate-800/70" aria-labelledby="blog-start">
            <div className="max-w-6xl mx-auto">
              <SectionHeader
                id="blog-start"
                index="01"
                eyebrow="Start here"
                heading="Three ways in."
                description="Each stands on its own. Pick the one closest to what you are doing, then follow the reading order from there."
              />
              <div className="post-grid">
                {START_HERE.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>

          {LIVE_TRACKS.map((track, index) => {
            const posts = CURRENT.filter((post) => post.category === track.name);
            const id = `blog-${track.name.toLowerCase().replace(/[^a-z]+/g, '-')}`;
            return (
              <section
                key={track.name}
                className={`section-feature section-padding border-t border-slate-800/70${index % 2 === 0 ? ' bg-[#060c16]/70' : ''}`}
                aria-labelledby={id}
              >
                <div className="max-w-6xl mx-auto">
                  <SectionHeader
                    id={id}
                    index={String(index + 2).padStart(2, '0')}
                    eyebrow={`${track.name} · ${posts.length} ${posts.length === 1 ? 'article' : 'articles'}`}
                    heading={track.heading}
                    description={track.description}
                  />
                  <ol className="post-rows">
                    {posts.map((post) => (
                      <PostRow key={post.id} post={post} heading="h3" />
                    ))}
                  </ol>
                </div>
              </section>
            );
          })}

          {EARLIER.length > 0 && (
            <section className="section-feature section-padding border-t border-slate-800/70" aria-labelledby="blog-earlier">
              <div className="max-w-6xl mx-auto">
                <SectionHeader
                  id="blog-earlier"
                  index={String(LIVE_TRACKS.length + 2).padStart(2, '0')}
                  eyebrow={`${EARLIER_LABEL} · ${EARLIER.length}`}
                  heading="Written for the v3 package."
                  description={
                    <>
                      These notes date from August 2026. The mathematics still applies, but their code uses the class
                      names of the older <code>qector-decoder-v3</code> package and has not been run on version 5.
                      Each is being replaced by a rewritten article; for the current classes see{' '}
                      <Link to="/how-it-works" className="link-accent">
                        how it works
                      </Link>
                      .
                    </>
                  }
                />
                <ol className="post-rows">
                  {EARLIER.map((post) => (
                    <PostRow key={post.id} post={post} heading="h3" />
                  ))}
                </ol>
              </div>
            </section>
          )}
        </>
      )}
    </>
  );
}
