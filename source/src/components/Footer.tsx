import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { MEGA_LINKS, MEGA_VERSION, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { localized, useIsFrench } from '../lib/i18n';

interface FooterLink {
  /** Internal route (English path) or absolute URL. */
  to: string;
  en: string;
  fr: string;
}

const COLUMNS: { en: string; fr: string; links: FooterLink[] }[] = [
  {
    en: 'Platform',
    fr: 'Plateforme',
    links: [
      { to: '/decoder', en: `QECTOR Mega v${MEGA_VERSION}`, fr: `QECTOR Mega v${MEGA_VERSION}` },
      { to: '/installer', en: 'Installation & SHA256', fr: 'Installation et SHA256' },
      { to: '/evidence', en: 'Evidence & Zenodo', fr: 'Preuves et Zenodo' },
      { to: '/compare', en: 'Compare Decoders', fr: 'Comparatif' },
      { to: '/use-cases', en: 'Use Cases', fr: 'Cas d’usage' },
      { to: '/mcp-server', en: 'MCP & gRPC Servers', fr: 'Serveurs MCP et gRPC' },
    ],
  },
  {
    en: 'Documentation',
    fr: 'Documentation',
    links: [
      { to: '/docs', en: 'Documentation Hub', fr: 'Centre de documentation' },
      { to: '/how-it-works', en: 'How It Works', fr: 'Fonctionnement' },
      { to: '/getting-started', en: 'Getting Started', fr: 'Démarrage rapide' },
      { to: '/manual', en: 'User Manual', fr: 'Manuel d’utilisation' },
      { to: '/technical-reference', en: 'API Reference (159)', fr: 'Référence API (159)' },
      { to: '/blog', en: 'QEC Field Notes (Blog)', fr: 'Notes de terrain QEC (blog)' },
      { to: '/changelog', en: 'Changelog', fr: 'Journal des versions' },
      { to: '/status', en: 'Live Status', fr: 'État des services' },
    ],
  },
  {
    en: 'Licensing & Legal',
    fr: 'Licences et mentions',
    links: [
      { to: '/pricing', en: 'Licensing & Contact', fr: 'Licences et contact' },
      { to: '/commercial', en: 'Enterprise & C ABI OEM', fr: 'Entreprise et OEM ABI C' },
      { to: '/license', en: 'License Overview', fr: 'Aperçu des licences' },
      { to: '/license-agreement', en: 'Commercial Agreement', fr: 'Contrat de licence' },
      { to: '/security', en: 'Security & Provenance', fr: 'Sécurité et provenance' },
      { to: '/privacy', en: 'Privacy Policy (Law 25)', fr: 'Confidentialité (Loi 25)' },
      { to: '/terms', en: 'Terms of Use', fr: 'Conditions d’utilisation' },
      { to: '/refund', en: 'Refund Policy', fr: 'Politique de remboursement' },
    ],
  },
  {
    en: 'Project',
    fr: 'Projet',
    links: [
      { to: '/about', en: 'About QECTOR', fr: 'À propos de QECTOR' },
      { to: '/guillaume-lessard', en: 'Founder', fr: 'Fondateur' },
      { to: '/contact', en: 'Contact', fr: 'Contact' },
      { to: MEGA_LINKS.githubRepo, en: 'GitHub · qector-mega', fr: 'GitHub · qector-mega' },
      { to: MEGA_LINKS.pypiRelease, en: `PyPI · qector-mega ${MEGA_VERSION}`, fr: `PyPI · qector-mega ${MEGA_VERSION}` },
      { to: MEGA_LINKS.zenodoCommunity, en: 'Zenodo Research Archive', fr: 'Archives de recherche Zenodo' },
      { to: MEGA_LINKS.githubDiscussion, en: 'Launch Discussion #1', fr: 'Discussion de lancement nº 1' },
      { to: MEGA_LINKS.bluesky, en: 'Bluesky · @id01t.bsky.social', fr: 'Bluesky · @id01t.bsky.social' },
    ],
  },
];

const DOI_LINKS = [
  { en: 'White Paper', fr: 'Livre blanc', record: MEGA_ZENODO_RECORDS[0] },
  { en: 'Test Results', fr: 'Résultats d’essais', record: MEGA_ZENODO_RECORDS[1] },
  { en: 'Provenance', fr: 'Provenance', record: MEGA_ZENODO_RECORDS[3] },
];

export default function Footer() {
  const fr = useIsFrench();
  const year = typeof __BUILD_YEAR__ !== 'undefined' ? __BUILD_YEAR__ : '2026';

  return (
    <footer className="site-footer">
      <div className="max-w-7xl mx-auto section-padding pt-14 pb-10 md:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-x-8 gap-y-10 pb-12 border-b border-slate-800/80">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-4 lg:pr-6">
            <Link to={fr ? '/fr' : '/'} className="inline-flex items-center gap-3">
              <picture>
                <source srcSet="/images/logo-80.webp 1x, /images/logo-160.webp 2x" type="image/webp" />
                <img
                  src="/images/logo.png"
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-10 h-10 rounded-lg object-cover ring-1 ring-cyan-300/25"
                />
              </picture>
              <span>
                <span className="block font-bold text-slate-50 text-lg tracking-tight leading-tight">QECTOR Mega</span>
                <span className="block text-xs font-mono text-cyan-300 mt-0.5">
                  v{MEGA_VERSION} · {fr ? 'roues propriétaires' : 'proprietary wheels'}
                </span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {fr
                ? 'Moteur de décodage QEC en Rust et Python : fidélité au syndrome imposée par le système de types (0 correction infidèle sur 6,5 M de tirs), parité GPU f64 et licences Ed25519 QM4 vérifiées hors ligne.'
                : 'Rust-core Python quantum error correction engine with type-enforced residual faithfulness (0 unfaithful in 6.5M shots), GPU f64 parity, and offline Ed25519 QM4 licensing.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={MEGA_LINKS.licensingMailto}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-300/10 border border-cyan-300/30 text-cyan-200 hover:bg-cyan-300/20 text-xs font-semibold transition-colors"
              >
                <Mail size={13} aria-hidden="true" />
                {MEGA_LINKS.email}
              </a>
              <a
                href={MEGA_LINKS.githubRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-cyan-200 hover:border-cyan-300/40 text-xs font-mono transition-colors"
              >
                {fr ? `Roues v${MEGA_VERSION}` : `v${MEGA_VERSION} wheels`}
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((column) => (
            <nav key={column.en} aria-label={fr ? column.fr : column.en} className="lg:col-span-2 space-y-3.5">
              <h2>{fr ? column.fr : column.en}</h2>
              <ul className="space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.to}>
                    {link.to.startsWith('http') ? (
                      <a href={link.to} target="_blank" rel="noopener noreferrer">
                        {fr ? link.fr : link.en}
                      </a>
                    ) : (
                      <Link to={localized(link.to, fr)}>{fr ? link.fr : link.en}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="site-footer__meta pt-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end text-xs text-slate-400">
          <div className="space-y-2">
            <p>
              © {year} Guillaume Lessard · iD01t Productions · Longueuil, Québec, Canada ·{' '}
              <a href={MEGA_LINKS.orcid} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap">
                ORCID 0009-0000-3465-3753
              </a>
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-slate-500">
              {DOI_LINKS.map(({ en, fr: frLabel, record }) => (
                <li key={record.doi} className="whitespace-nowrap">
                  {fr ? frLabel : en}{' '}
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-mono underline underline-offset-2">
                    {record.doi}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link to={fr ? '/' : '/fr'} hrefLang={fr ? 'en' : 'fr'}>
                {fr ? 'English' : 'Français'}
              </Link>
            </li>
            <li>
              <a href="/llms.txt" className="font-mono">llms.txt</a>
            </li>
            <li>
              <a href="/feed.xml" className="font-mono">{fr ? 'Flux Atom' : 'Atom feed'}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
