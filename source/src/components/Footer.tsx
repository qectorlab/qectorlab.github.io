import { Link, useLocation } from 'react-router-dom';
import { MEGA_VERSION as version } from '../lib/releases';
import { MEGA_LINKS, MEGA_ZENODO_RECORDS } from '../lib/releases';
import { ExternalLink, Mail } from 'lucide-react';

export default function Footer() {

  const location = useLocation();
  const isFrench = location.pathname === '/fr' || location.pathname.startsWith('/fr/');
  const year = typeof __BUILD_YEAR__ !== 'undefined' ? __BUILD_YEAR__ : '2026';

  return (
    <footer className="relative border-t border-slate-800/90 bg-[#030816]/95 mt-16">
      <div className="max-w-7xl mx-auto section-padding py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to={isFrench ? '/fr' : '/'} className="inline-flex items-center gap-3">
              <picture>
                <source srcSet="/images/logo-80.webp 1x, /images/logo-160.webp 2x" type="image/webp" />
                <img
                  src="/images/logo.png"
                  alt=""
                  aria-hidden="true"
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-lg object-cover ring-1 ring-cyan-300/25"
                />
              </picture>
              <div>
                <div className="font-extrabold text-slate-100 text-lg tracking-tight">QECTOR Mega</div>
                <div className="text-xs font-mono text-cyan-300">qector-mega v{version} · Proprietary Wheels</div>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {isFrench
                ? 'Moteur de décodage QEC en Rust et Python avec fidélité algébrique vérifiée (0/6,5 M), parité GPU f64 et licences Ed25519 QM4 hors ligne.'
                : 'Rust-core Python quantum error correction engine with type-enforced residual faithfulness (0 unfaithful in 6.5M shots), GPU f64 parity, and offline Ed25519 QM4 licensing.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={MEGA_LINKS.licensingMailto}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-300/12 border border-cyan-300/30 text-cyan-200 hover:bg-cyan-300/20 text-xs font-semibold transition-colors"
              >
                <Mail size={13} aria-hidden="true" />
                admin@qector.store
              </a>
              <a
                href={MEGA_LINKS.githubRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-cyan-200 text-xs font-mono transition-colors"
              >
                v{version} Wheels
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              {isFrench ? 'Plateforme' : 'Platform'}
            </h2>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to={isFrench ? '/fr/decoder' : '/decoder'} className="hover:text-cyan-200 transition-colors">QECTOR Mega v5.0.0</Link></li>
              <li><Link to="/installer" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Installation & SHA256' : 'Installation & SHA256'}</Link></li>
              <li><Link to="/evidence" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Preuves & Zenodo' : 'Evidence & Zenodo'}</Link></li>
              <li><Link to="/compare" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Comparatif' : 'Compare Decoders'}</Link></li>
              <li><Link to="/use-cases" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Cas d’usage' : 'Use Cases'}</Link></li>
              <li><Link to="/mcp-server" className="hover:text-cyan-200 transition-colors">MCP & gRPC Servers</Link></li>
            </ul>
          </div>

          {/* Docs & Community */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              {isFrench ? 'Documentation & Distribution' : 'Docs & Distribution'}
            </h2>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/docs" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Centre de documentation' : 'Documentation Hub'}</Link></li>
              <li><Link to="/getting-started" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Démarrage rapide' : 'Getting Started'}</Link></li>
              <li><Link to="/technical-reference" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Référence API (159)' : 'API Reference (159)'}</Link></li>
              <li><Link to="/blog" className="hover:text-cyan-200 transition-colors">QEC Field Notes (Blog)</Link></li>
              <li>
                <a href={MEGA_LINKS.githubRepo} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-200 transition-colors">
                  GitHub · qector-mega
                </a>
              </li>
              <li>
                <a href={MEGA_LINKS.pypiRelease} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-200 transition-colors">
                  PyPI · qector-mega {version}
                </a>
              </li>
              <li>
                <a href={MEGA_LINKS.githubDiscussion} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-200 transition-colors">
                  Launch Discussion #1
                </a>
              </li>
              <li>
                <a href={MEGA_LINKS.bluesky} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-200 transition-colors">
                  Bluesky · @id01t.bsky.social
                </a>
              </li>
            </ul>
          </div>

          {/* Licensing & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
              {isFrench ? 'Licences, Sécurité & Légal' : 'Licensing, Security & Legal'}
            </h2>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to={isFrench ? '/fr/pricing' : '/pricing'} className="hover:text-cyan-200 transition-colors">{isFrench ? 'Licences & Contact' : 'Licensing & Contact'}</Link></li>
              <li><Link to="/commercial" className="hover:text-cyan-200 transition-colors">Enterprise & C ABI OEM</Link></li>
              <li><Link to={isFrench ? '/fr/license' : '/license'} className="hover:text-cyan-200 transition-colors">{isFrench ? 'Aperçu des licences' : 'License Overview'}</Link></li>
              <li><Link to={isFrench ? '/fr/license-agreement' : '/license-agreement'} className="hover:text-cyan-200 transition-colors">{isFrench ? 'Contrat de licence' : 'Commercial Agreement'}</Link></li>
              <li><Link to="/security" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Sécurité & Provenance' : 'Security & Provenance'}</Link></li>
              <li><Link to={isFrench ? '/fr/privacy' : '/privacy'} className="hover:text-cyan-200 transition-colors">{isFrench ? 'Confidentialité (Loi 25)' : 'Privacy Policy (Law 25)'}</Link></li>
              <li><Link to={isFrench ? '/fr/terms' : '/terms'} className="hover:text-cyan-200 transition-colors">{isFrench ? 'Conditions d’utilisation' : 'Terms of Use'}</Link></li>
              <li><Link to="/status" className="hover:text-cyan-200 transition-colors">{isFrench ? 'Statut des services' : 'Live Status'}</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1">
            <p>
              © {year} Guillaume Lessard · iD01t Productions · Longueuil, Québec, Canada ·{' '}
              <a href={MEGA_LINKS.orcid} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
                ORCID 0009-0000-3465-3753
              </a>
            </p>
            <p className="text-slate-500">
              White Paper{' '}
              <a href={MEGA_ZENODO_RECORDS[0].url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 font-mono">
                {MEGA_ZENODO_RECORDS[0].doi}
              </a>{' '}
              · Test Results{' '}
              <a href={MEGA_ZENODO_RECORDS[1].url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 font-mono">
                {MEGA_ZENODO_RECORDS[1].doi}
              </a>{' '}
              · Provenance{' '}
              <a href={MEGA_ZENODO_RECORDS[3].url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 font-mono">
                {MEGA_ZENODO_RECORDS[3].doi}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link to="/changelog" className="hover:text-cyan-300">Changelog</Link>
            <Link to="/about" className="hover:text-cyan-300">{isFrench ? 'À propos' : 'About'}</Link>
            <Link to="/guillaume-lessard" className="hover:text-cyan-300">{isFrench ? 'Fondateur' : 'Founder'}</Link>
            <Link to="/contact" className="hover:text-cyan-300">Contact</Link>
            <a href={MEGA_LINKS.zenodoCommunity} className="hover:text-cyan-300">Zenodo</a>
            <a href="/llms.txt" className="hover:text-cyan-300 font-mono">llms.txt</a>
            <a href="/feed.xml" className="hover:text-cyan-300 font-mono">Atom</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
