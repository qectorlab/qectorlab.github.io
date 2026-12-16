import type { ReactNode } from 'react';

interface SectionHeaderProps {
  /** Short label above the heading, e.g. "How it works". */
  eyebrow?: string;
  /** Two-digit position of the section on the page, e.g. "02". */
  index?: string;
  heading: ReactNode;
  /** Supporting paragraph. On wide screens it sits beside the heading. */
  description?: ReactNode;
  /** `split` (default) puts the description beside the heading; `center` and `left` stack them. */
  align?: 'split' | 'center' | 'left';
  /** id for the <h2>, so the section can be labelled or linked. */
  id?: string;
  className?: string;
}

/**
 * The heading block of a page section: a numbered label, a large heading and
 * a short description. One pattern for every major section of the site.
 */
export default function SectionHeader({
  eyebrow,
  index,
  heading,
  description,
  align = 'split',
  id,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`sec-head sec-head--${align} ${className}`}>
      {(eyebrow || index) && (
        <div className="sec-head__label">
          {index && <span className="sec-head__index">{index}</span>}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <h2 id={id}>{heading}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
