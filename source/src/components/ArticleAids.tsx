import { useEffect, useRef, useState } from 'react';

interface TocItem {
  id: string;
  label: string;
}

/** Heading text as displayed: without the "#" anchor and without KaTeX's hidden MathML copy. */
function headingLabel(heading: Element): string {
  const copy = heading.cloneNode(true) as Element;
  copy.querySelectorAll('.heading-anchor, .katex-mathml').forEach((el) => el.remove());
  return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Reading aids for an article: a progress bar under the header and, on wide
 * screens, a table of contents that follows the reader.
 *
 * Both are built by the browser from the rendered article (`article.prose`),
 * so they do not depend on how Markdown and KaTeX turn a heading into an id,
 * and the HTML rendered at build time is unchanged. The contents column is
 * reserved in the page grid: nothing moves when the list arrives.
 *
 * Give it the article's id as `key`, so it starts afresh for another article.
 */
export default function ArticleAids() {
  const [items, setItems] = useState<TocItem[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLSpanElement>(null);

  // Table of contents: the article's Markdown renderer is a lazy chunk, so the
  // headings are looked for over the next frames.
  useEffect(() => {
    let frame = 0;
    let tries = 0;
    let observer: IntersectionObserver | null = null;
    const collect = () => {
      const headings = Array.from(document.querySelectorAll<HTMLElement>('article.prose h2[id]'));
      if (headings.length === 0) {
        if (++tries < 300) frame = requestAnimationFrame(collect);
        return;
      }
      setItems(headings.map((h) => ({ id: h.id, label: headingLabel(h) })));
      if (typeof IntersectionObserver === 'undefined') return;
      // The current section is the last heading that has passed under the header.
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        { rootMargin: '-96px 0px -65% 0px' },
      );
      headings.forEach((h) => observer!.observe(h));
    };
    frame = requestAnimationFrame(collect);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  // Progress through the article (not the whole page: the footer does not count).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.querySelector<HTMLElement>('article.prose');
      if (!bar.current) return;
      if (!article) {
        bar.current.style.transform = 'scaleX(0)';
        return;
      }
      const rect = article.getBoundingClientRect();
      const travel = rect.height - window.innerHeight * 0.6;
      const done = travel > 0 ? Math.min(1, Math.max(0, (120 - rect.top) / travel)) : 0;
      bar.current.style.transform = `scaleX(${done.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span ref={bar} />
      </div>
      <div className="article-toc hidden xl:block">
        {items.length > 1 && (
          <nav aria-label="On this page">
            <p className="kicker !text-slate-400 mb-3">On this page</p>
            <ul>
              {items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}
