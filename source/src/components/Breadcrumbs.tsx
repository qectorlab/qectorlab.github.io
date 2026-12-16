import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { crumbsFor } from '../lib/siteNav';

/** The trail from the home page to the current page, shown under the header. */
export default function Breadcrumbs({ path }: { path: string }) {
  const crumbs = crumbsFor(path);
  if (crumbs.length < 2) return null;
  const fr = path.startsWith('/fr');

  return (
    <nav className="crumbs section-padding" aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'}>
      <ol>
        {crumbs.map((crumb, index) => (
          <li key={`${crumb.label}-${index}`}>
            {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
            {crumb.to ? (
              <Link to={crumb.to}>{crumb.label}</Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
