import type { ReactNode } from 'react';

interface ChangelogEntryProps {
  /** Release name, such as "QECTOR Mega v5.0.0". */
  version: string;
  /** ISO date of the release. */
  date: string;
  /** What changed, one sentence per item. */
  items: string[];
  /** Marks the current release. */
  latest?: boolean;
  /** Links shown under the heading. */
  note?: ReactNode;
}

/** One release on the changelog: date at the left, heading, links and the list of changes. */
export default function ChangelogEntry({ version, date, items, latest = false, note }: ChangelogEntryProps) {
  return (
    <li>
      <div className="timeline__when">
        <time dateTime={date}>{date}</time>
        <span className={latest ? 'badge-v5' : 'badge-legacy'}>{latest ? 'Current' : 'Archived'}</span>
      </div>
      <div className="timeline__what">
        <h3>{version}</h3>
        {note && <div className="release__links">{note}</div>}
        <ul className="release__items">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
