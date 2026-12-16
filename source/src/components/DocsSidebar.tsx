import { Link, useLocation } from 'react-router-dom';
import { DOCS_GROUPS } from '../lib/siteNav';

/** Section navigation shown beside the documentation pages on wide screens. */
export default function DocsSidebar({ path }: { path: string }) {
  const { hash } = useLocation();

  return (
    <aside className="docs-side">
      <nav aria-label="Documentation sections">
        {DOCS_GROUPS.map((group) => (
          <div key={group.title} className="docs-side__group">
            <p className="docs-side__title">{group.title}</p>
            <ul>
              {group.links.map((link) => {
                const [linkPath, linkHash = ''] = link.to.split('#');
                const samePage = linkPath === path;
                // A link to a section is current only while that section is the target.
                const current = samePage && (linkHash ? hash === `#${linkHash}` : true);
                return (
                  <li key={link.to}>
                    <Link to={link.to} aria-current={current && !linkHash ? 'page' : undefined} data-active={current}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
