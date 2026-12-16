import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { BlogPost } from '../lib/blogData';

/** One article as a card: track, reading time, title, summary. */
export default function PostCard({ post, more = 'Read the article' }: { post: BlogPost; more?: string }) {
  return (
    <Link to={`/blog/${post.id}`} className="post-card">
      <span className="post-card__meta">
        <span className="badge-v5">{post.category}</span>
        <span className="post-card__time">
          <Clock size={12} aria-hidden="true" />
          {post.readTime}
        </span>
      </span>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <span className="post-card__more">
        {more} <ArrowRight size={14} aria-hidden="true" />
      </span>
    </Link>
  );
}
