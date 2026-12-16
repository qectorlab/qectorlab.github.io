import type { ReactNode } from 'react';

interface PageHeroProps {
  /** Short label above the title. */
  eyebrow: string;
  title: ReactNode;
  /** One or two sentences that say what the page is for. */
  lead: ReactNode;
  /** Buttons or links under the lead. */
  actions?: ReactNode;
  /** Facts shown at the right on wide screens. */
  facts?: { label: string; value: ReactNode }[];
  /** Match a page whose sections are 72rem wide instead of 80rem. */
  narrow?: boolean;
}

/** The header of an inner page: label, title, lead, and an optional column of facts. */
export default function PageHero({ eyebrow, title, lead, actions, facts, narrow = false }: PageHeroProps) {
  return (
    <section className="page-hero section-padding">
      <div className={`page-hero__inner ${facts ? 'page-hero__inner--facts' : ''} ${narrow ? 'page-hero__inner--narrow' : ''}`}>
        <div className="page-hero__copy">
          <p className="page-hero__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-hero__lead">{lead}</p>
          {actions && <div className="page-hero__actions">{actions}</div>}
        </div>
        {facts && (
          <dl className="page-hero__facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
