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

/** A heading counts as reached once it is this close to the top of the window (below the header). */
const REACHED_PX = 130;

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

  useEffect(() => {
    let headings: HTMLElement[] = [];
    let searchFrame = 0;
    let scrollFrame = 0;
    let tries = 0;

    // Where the reader is: progress through the article (the footer does not
    // count) and the last section heading that has passed under the header.
    // Recomputed from positions, so it is also right after a jump to a section.
    const update = () => {
      scrollFrame = 0;
      const article = document.querySelector<HTMLElement>('article.prose');
      if (bar.current) {
        let done = 0;
        if (article) {
          const rect = article.getBoundingClientRect();
          const travel = rect.height - window.innerHeight * 0.6;
          if (travel > 0) done = Math.min(1, Math.max(0, (REACHED_PX - rect.top) / travel));
        }
        bar.current.style.transform = `scaleX(${done.toFixed(4)})`;
      }
      let current: string | null = null;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > REACHED_PX) break;
        current = heading.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
    };

    // The article's Markdown renderer is a lazy chunk, so its headings are
    // looked for over the next frames.
    const collect = () => {
      headings = Array.from(document.querySelectorAll<HTMLElement>('article.prose h2[id]'));
      if (headings.length === 0) {
        if (++tries < 300) searchFrame = requestAnimationFrame(collect);
        return;
      }
      setItems(headings.map((h) => ({ id: h.id, label: headingLabel(h) })));
      update();
    };
    searchFrame = requestAnimationFrame(collect);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(searchFrame);
      cancelAnimationFrame(scrollFrame);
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
