import type { CSSProperties, ReactNode } from 'react';
import { formatCount } from '../lib/results';

export interface BarSeries {
  /** Name shown in the legend and in the table view. */
  name: string;
  /** `a` is the mint series (QECTOR Mega), `b` the violet one (the reference). */
  tone: 'a' | 'b';
}

export interface BarRow {
  label: string;
  /** One value per series, in the order of `series`. */
  values: number[];
  /** Each value as published, when its formatting matters (e.g. "4.0 %"). */
  text?: string[];
  /** Short text at the right of the row: a ratio or a z-score. */
  note?: string;
}

interface BarChartProps {
  /** The takeaway, as a sentence. */
  title: string;
  /** What is plotted and under which conditions. */
  subtitle: string;
  series: BarSeries[];
  rows: BarRow[];
  /** Heading of the row-label column in the table view. */
  rowHeader: string;
  /** Heading of the note column in the table view. */
  noteHeader?: string;
  /** Suffix of every value, e.g. " %" or "×". */
  unit?: string;
  /** Where the numbers come from. */
  source: ReactNode;
  /** French labels for the fixed strings of the chart. */
  fr?: boolean;
  className?: string;
}

/** Keep "5 %" and "p = 5" on one line. */
const nb = (text: string) => text.replace(/ %/g, '\u00a0%').replace(/\b([dp]) = /g, '$1\u00a0=\u00a0');

/**
 * A horizontal bar chart drawn with plain HTML: one or two thin bars per row,
 * the value at the tip of each bar, and the same data as a table underneath.
 * Colours passed the colour-vision checks against the card surface.
 */
export default function BarChart({
  title,
  subtitle,
  series,
  rows,
  rowHeader,
  noteHeader,
  unit = '',
  source,
  fr = false,
  className = '',
}: BarChartProps) {
  const max = Math.max(...rows.flatMap((row) => row.values));
  const local = (text: string) => (fr ? text.replace(/,/g, '\u202f').replace('.', ',').replace(' %', '\u00a0%') : text);
  const show = (row: BarRow, index: number) => local(row.text?.[index] ?? `${formatCount(row.values[index])}${unit}`);

  return (
    <figure className={`chart ${className}`}>
      <figcaption>
        <strong>{nb(title)}</strong>
        <span>{nb(subtitle)}</span>
      </figcaption>

      {series.length > 1 && (
        <ul className="chart__legend" aria-hidden="true">
          {series.map((item) => (
            <li key={item.name}>
              <i className={`chart__swatch chart__swatch--${item.tone}`} />
              {item.name}
            </li>
          ))}
        </ul>
      )}

      <ul className="chart__rows">
        {rows.map((row) => (
          <li key={row.label}>
            <span className="chart__label">{row.label}</span>
            <span className="chart__bars">
              {row.values.map((value, index) => (
                <span
                  key={series[index].name}
                  className="chart__bar"
                  style={{ '--v': max ? value / max : 0 } as CSSProperties}
                  title={`${row.label} · ${series[index].name}: ${show(row, index)}`}
                >
                  <i className={`chart__fill chart__fill--${series[index].tone}`} />
                  <span className="chart__value">
                    <span className="sr-only">{series[index].name}: </span>
                    {show(row, index)}
                  </span>
                </span>
              ))}
            </span>
            {row.note && <span className="chart__note">{row.note}</span>}
          </li>
        ))}
      </ul>

      <details className="chart__table">
        <summary>{fr ? 'Voir le tableau' : 'View as a table'}</summary>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${title} (${fr ? 'tableau' : 'table'})`}>
          <table>
            <thead>
              <tr>
                <th scope="col">{rowHeader}</th>
                {series.map((item) => (
                  <th key={item.name} scope="col">
                    {item.name}
                  </th>
                ))}
                {noteHeader && <th scope="col">{noteHeader}</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((_, index) => (
                    <td key={series[index].name}>{show(row, index)}</td>
                  ))}
                  {noteHeader && <td>{row.note}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <p className="chart__source">{source}</p>
    </figure>
  );
}
