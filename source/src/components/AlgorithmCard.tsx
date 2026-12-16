import { CheckCircle2 } from 'lucide-react';

type BadgeColor = 'cyan' | 'green' | 'purple' | 'gold';

interface AlgorithmCardProps {
  /** e.g. "Exact MWPM - Validated" */
  title: string;
  /** Short technical tag shown as small mono text above the title, e.g. "Blossom + Belief-Matching" */
  tag?: string;
  /** Colored pill shown next to the title instead of `tag`, e.g. { label: 'Best LER', color: 'cyan' } */
  badge?: { label: string; color: BadgeColor };
  /** What it is and why it matters, plain language first */
  desc: string;
  /** Optional single concrete fact/number to anchor the claim, e.g. "SHA-256 sealed manifest" */
  proof?: string;
  /** Sets research-stage / experimental entries apart with a dashed outline */
  muted?: boolean;
  className?: string;
}

const BADGE_STYLES: Record<BadgeColor, string> = {
  cyan: 'bg-cyan-300/10 text-cyan-200 border border-cyan-300/25',
  green: 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/25',
  purple: 'bg-purple-400/10 text-purple-300 border border-purple-400/25',
  gold: 'bg-gold-400/10 text-gold-300 border border-gold-400/25',
};

/**
 * AlgorithmCard
 * Standardized card for describing one decoding algorithm: what it is,
 * a technical tag or status badge, and (optionally) the concrete evidence
 * backing it. Keeping `proof` separate from `desc` stops the copy from
 * reading as a wall of undifferentiated claims. Use `muted` for
 * research-stage entries that shouldn't compete visually with production ones.
 * The title is plain text, not accent-coloured: on this site the accent means
 * "this is a link".
 */
export default function AlgorithmCard({ title, tag, badge, desc, proof, muted = false, className = '' }: AlgorithmCardProps) {
  return (
    <div className={`card-surface flex flex-col ${muted ? 'border-dashed' : ''} ${className}`}>
      {tag && <div className="kicker mb-2.5 !text-[11px] !text-slate-400">{tag}</div>}

      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 mb-3">
        <h3 className="font-semibold text-lg leading-snug text-slate-50 [overflow-wrap:anywhere]">{title}</h3>
        {badge && (
          <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${BADGE_STYLES[badge.color]}`}>
            {badge.label}
          </span>
        )}
      </div>

      <p className={`leading-relaxed text-[15px] ${muted ? 'text-slate-400' : 'text-slate-300'}`}>{desc}</p>

      {proof && (
        <div className="mt-auto pt-5">
          <div className="pt-3.5 border-t border-slate-800/80 flex items-start gap-2 text-xs font-mono text-emerald-300">
            <CheckCircle2 size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
            <span>{proof}</span>
          </div>
        </div>
      )}
    </div>
  );
}
