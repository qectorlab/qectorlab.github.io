export interface Metric {
  label: string;
  value: string;
  /** What the number counts. */
  sublabel?: string;
  /** Scope or caveat, shown only when `detailed`. */
  detail?: string;
}

interface MetricsBandProps {
  metrics: readonly Metric[];
  /** Heading of the band for assistive technology, e.g. "Verified r6 release test results". */
  heading: string;
  /** Also show each metric's scope note. */
  detailed?: boolean;
  /** Match the 72rem column of the inner pages instead of the home-page width. */
  narrow?: boolean;
  className?: string;
}

/**
 * The four headline measurements of the release, set as one ruled band.
 * Home, the decoder pages and the evidence page all show the same figures
 * from lib/releases.ts in the same form.
 */
export default function MetricsBand({ metrics, heading, detailed = false, narrow = false, className = '' }: MetricsBandProps) {
  return (
    <section className={`section-padding ${className}`}>
      <h2 className="sr-only">{heading}</h2>
      <dl className={`metrics-band ${narrow ? 'metrics-band--narrow' : ''}`}>
        {metrics.map((m) => (
          <div key={m.label}>
            <dt className="metrics-band__label">{m.label}</dt>
            <dd>
              <div className="metrics-band__value">{m.value}</div>
              {m.sublabel && <div className="metrics-band__sub">{m.sublabel}</div>}
              {detailed && m.detail && <p className="metrics-band__detail">{m.detail}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
