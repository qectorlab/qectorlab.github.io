import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import PostCard from './PostCard';
import { blogPosts, type BlogPost } from '../lib/blogData';

interface RelatedArticlesProps {
  /** Article ids in order of preference. Unknown ids and unrewritten v3 notes are skipped; the first three left are shown. */
  ids: string[];
  /** Two-digit position of this section on the page. */
  index?: string;
  heading?: string;
  description?: string;
  /** French labels around the (English) articles. */
  fr?: boolean;
}

/** Closing section of a page: the articles that explain what the page states. */
export default function RelatedArticles({ ids, index, heading, description, fr = false }: RelatedArticlesProps) {
  const posts = ids
    .map((id) => blogPosts.find((post) => post.id === id && !post.legacy))
    .filter((post): post is BlogPost => Boolean(post))
    .slice(0, 3);
  const total = blogPosts.filter((post) => !post.legacy).length;
  if (posts.length === 0) return null;
  return (
    <section
      className="section-feature section-padding border-t border-slate-800/70"
      aria-labelledby="related-articles"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          id="related-articles"
          index={index}
          eyebrow={fr ? 'Articles (en anglais)' : 'From the field notes'}
          heading={heading ?? (fr ? 'Pour aller plus loin.' : 'Go deeper, one article at a time.')}
          description={
            description ??
            (fr
              ? 'Chaque article développe un point de cette page, avec des exemples Python exécutés.'
              : 'Each article works through one point of this page, with Python examples that were run.')
          }
        />
        <div className="post-grid">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} more={fr ? 'Lire l’article' : undefined} />
          ))}
        </div>
        <p className="mt-7">
          <Link to="/blog" className="btn-outline text-sm">
            {fr ? `Les ${total} articles` : `All ${total} articles`}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
