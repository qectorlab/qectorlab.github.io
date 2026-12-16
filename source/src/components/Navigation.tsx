import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Mail,
  Cpu,
  Download,
  ShieldCheck,
  Scale,
  Users,
  Plug,
  MonitorCog,
  Bot,
  BookOpen,
  Terminal,
  FileText,
  Code2,
  History,
  Lock,
  Activity,
  Building2,
  UserRound,
  Briefcase,
  ScrollText,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';
import { EN_PAIRS, FR_PAIRS, isFrenchPath, localized } from '../lib/i18n';

interface NavItem {
  /** English route; French navigation uses its French twin when one exists. */
  to: string;
  icon: LucideIcon;
  en: { label: string; desc: string };
  fr: { label: string; desc: string };
  badge?: 'v5' | 'v3';
}

const PLATFORM: NavItem[] = [
  {
    to: '/decoder', icon: Cpu, badge: 'v5',
    en: { label: `QECTOR Mega v${MEGA_VERSION}`, desc: '65 classes, 83 functions, Rust/PyO3 + CUDA f64' },
    fr: { label: `QECTOR Mega v${MEGA_VERSION}`, desc: '65 classes, 83 fonctions, Rust/PyO3 + CUDA f64' },
  },
  {
    to: '/installer', icon: Download, badge: 'v5',
    en: { label: 'Installation & SHA256SUMS', desc: '7 prebuilt wheels for Linux, Windows & macOS' },
    fr: { label: 'Installation et SHA256SUMS', desc: '7 roues précompilées pour Linux, Windows et macOS' },
  },
  {
    to: '/evidence', icon: ShieldCheck, badge: 'v5',
    en: { label: 'Evidence & Reports', desc: '5-record Zenodo suite & 78-page r6 test report' },
    fr: { label: 'Preuves et rapports', desc: '5 dépôts Zenodo et rapport d’essais r6 de 78 pages' },
  },
  {
    to: '/compare', icon: Scale,
    en: { label: 'Compare Decoders', desc: 'Measured r6 parity vs PyMatching 2.4.0 & ldpc 2.4.1' },
    fr: { label: 'Comparatif des décodeurs', desc: 'Mesures r6 face à PyMatching 2.4.0 et ldpc 2.4.1' },
  },
  {
    to: '/use-cases', icon: Users,
    en: { label: 'Use Cases', desc: 'Hardware teams, qLDPC research, streaming & OEM' },
    fr: { label: 'Cas d’usage', desc: 'Équipes matérielles, recherche qLDPC, flux continu et OEM' },
  },
  {
    to: '/mcp-server', icon: Plug,
    en: { label: 'MCP Server', desc: '13 built-in native MCP tools + legacy v3 adapter' },
    fr: { label: 'Serveur MCP', desc: '13 outils MCP natifs intégrés + adaptateur v3 historique' },
  },
  {
    to: '/workbench', icon: MonitorCog, badge: 'v3',
    en: { label: 'Workbench GUI', desc: 'Desktop GUI & 85-tool MCP server' },
    fr: { label: 'Interface Workbench', desc: 'Application de bureau et serveur MCP de 85 outils' },
  },
  {
    to: '/claude-plugin', icon: Bot, badge: 'v3',
    en: { label: 'Claude Plugin', desc: '28 skills, 5 agents, air-gapped MCP' },
    fr: { label: 'Extension Claude', desc: '28 compétences, 5 agents, MCP hors ligne' },
  },
];

const DOCS: NavItem[] = [
  {
    to: '/docs', icon: BookOpen,
    en: { label: 'Documentation Hub', desc: 'v5.0.0 manuals, Zenodo DOIs & guides' },
    fr: { label: 'Centre de documentation', desc: 'Manuels v5.0.0, DOI Zenodo et guides' },
  },
  {
    to: '/how-it-works', icon: Workflow,
    en: { label: 'How It Works', desc: 'The decode path, choosing a decoder, limits & glossary' },
    fr: { label: 'Fonctionnement', desc: 'Chemin de décodage, choix du décodeur, limites et glossaire' },
  },
  {
    to: '/getting-started', icon: Terminal,
    en: { label: 'Getting Started', desc: '15-minute hands-on walkthrough in qector_mega' },
    fr: { label: 'Démarrage rapide', desc: 'Prise en main de qector_mega en 15 minutes' },
  },
  {
    to: '/manual', icon: FileText,
    en: { label: 'User Manual', desc: 'Decoders, typed errors, QM4 offline licensing' },
    fr: { label: 'Manuel d’utilisation', desc: 'Décodeurs, erreurs typées, licences QM4 hors ligne' },
  },
  {
    to: '/technical-reference', icon: Code2,
    en: { label: 'Technical Reference & API', desc: 'Full 159-entry API index extracted from v5.0.0' },
    fr: { label: 'Référence technique et API', desc: 'Index API complet de 159 entrées, extrait de la v5.0.0' },
  },
  {
    to: '/changelog', icon: History,
    en: { label: 'Changelog', desc: 'Mega v5.0.0 release & legacy v3 history' },
    fr: { label: 'Journal des versions', desc: 'Version Mega v5.0.0 et historique v3' },
  },
  {
    to: '/security', icon: Lock,
    en: { label: 'Security & Provenance', desc: 'Zero telemetry, SBOMs, SHA256SUMS & disclosure' },
    fr: { label: 'Sécurité et provenance', desc: 'Aucune télémétrie, SBOM, SHA256SUMS et divulgation' },
  },
  {
    to: '/status', icon: Activity,
    en: { label: 'Status', desc: 'Live PyPI v5.0.0 & endpoint status' },
    fr: { label: 'État des services', desc: 'État en direct de PyPI v5.0.0 et des points d’accès' },
  },
];

const COMPANY: NavItem[] = [
  {
    to: '/about', icon: Building2,
    en: { label: 'About QECTOR', desc: 'Architecture philosophy, milestones & transparency' },
    fr: { label: 'À propos de QECTOR', desc: 'Philosophie d’architecture, jalons et transparence' },
  },
  {
    to: '/guillaume-lessard', icon: UserRound,
    en: { label: 'Guillaume Lessard', desc: 'Founder & Lead Engineer · ORCID 0009-0000-3465-3753' },
    fr: { label: 'Guillaume Lessard', desc: 'Fondateur et ingénieur principal · ORCID 0009-0000-3465-3753' },
  },
  {
    to: '/commercial', icon: Briefcase,
    en: { label: 'Enterprise & OEM', desc: 'Custom scopes, C ABI OEM & hosted deployments' },
    fr: { label: 'Entreprise et OEM', desc: 'Périmètres sur mesure, OEM ABI C et déploiements hébergés' },
  },
  {
    to: '/license', icon: ScrollText,
    en: { label: 'License Overview', desc: 'Proprietary wheels-only model & legacy v3 archive' },
    fr: { label: 'Aperçu des licences', desc: 'Modèle propriétaire en roues binaires et archives v3' },
  },
  {
    to: '/contact', icon: Mail,
    en: { label: 'Contact Engineering', desc: 'Direct inquiry via admin@qector.store' },
    fr: { label: 'Contacter l’ingénierie', desc: 'Demande directe à admin@qector.store' },
  },
];

const GROUPS = [
  { name: 'platform', en: 'Platform', fr: 'Plateforme', items: PLATFORM },
  { name: 'docs', en: 'Docs', fr: 'Docs', items: DOCS },
  { name: 'company', en: 'Company', fr: 'Projet', items: COMPANY },
] as const;

const FRENCH_NOTE = 'Les pages sans version française s’ouvrent en anglais.';

export default function Navigation() {
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isFrench = isFrenchPath(normalizedPath);
  const langSwitchTarget = isFrench ? (EN_PAIRS[normalizedPath] ?? '/') : (FR_PAIRS[normalizedPath] ?? '/fr');
  const pricingPath = localized('/pricing', isFrench);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        navRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // The phone menu covers the page: keep the page behind it from scrolling.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  /** A page is current under its English route and under its French twin. */
  const isActive = (to: string) => normalizedPath === to || normalizedPath === FR_PAIRS[to];
  // Evidence has its own entry in the bar: its page lights that one, not the Platform menu too.
  const groupIsActive = (items: readonly NavItem[]) => items.some((i) => i.to !== '/evidence' && isActive(i.to));
  const blogActive = normalizedPath.startsWith('/blog');

  const renderDropdown = (name: string, label: string, items: readonly NavItem[]) => {
    const isOpen = openDropdown === name;
    return (
      <div
        key={name}
        onBlur={(e) => {
          if (isOpen && !e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
        }}
      >
        <button
          aria-controls={isOpen ? 'menu-' + name : undefined}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setOpenDropdown(name);
              requestAnimationFrame(() => document.querySelector<HTMLElement>('#menu-' + name + ' a')?.focus());
            }
          }}
          type="button"
          onClick={() => toggleDropdown(name)}
          aria-expanded={isOpen}
          aria-haspopup="true"
          data-active={groupIsActive(items)}
          className="nav-link"
        >
          <span>{label}</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isOpen && (
          <div
            id={'menu-' + name}
            className="desktop-panel"
            onKeyDown={(e) => {
              if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
              e.preventDefault();
              const links = Array.from(e.currentTarget.querySelectorAll('a'));
              const index = links.findIndex((link) => link === document.activeElement);
              links[(index + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus();
            }}
          >
            <ul>
              {items.map((item) => {
                const text = isFrench ? item.fr : item.en;
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Link
                      to={localized(item.to, isFrench)}
                      onClick={closeAll}
                      aria-current={isActive(item.to) ? 'page' : undefined}
                    >
                      <span className="desktop-panel__icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="desktop-panel__label">
                        <span>{text.label}</span>
                        {item.badge && (
                          <span className={`nav-badge ${item.badge === 'v3' ? 'nav-badge--legacy' : ''}`}>
                            {item.badge === 'v3' ? 'v3' : `v${MEGA_VERSION}`}
                          </span>
                        )}
                      </span>
                      <span className="desktop-panel__desc">{text.desc}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {isFrench && <p className="mt-3 px-1 text-xs text-slate-400">{FRENCH_NOTE}</p>}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="site-header fixed top-0 left-0 right-0 z-50" data-scrolled={scrolled}>
      <nav ref={navRef} aria-label={isFrench ? 'Principale' : 'Main'} className="mx-auto relative">
        <div className="site-header__bar flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to={isFrench ? '/fr' : '/'} onClick={closeAll} className="flex items-center gap-2.5 group shrink-0">
            <picture>
              <source srcSet="/images/logo-80.webp 1x, /images/logo-160.webp 2x" type="image/webp" />
              <img
                src="/images/logo.png"
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg object-contain ring-1 ring-cyan-300/20 group-hover:ring-cyan-300/50 transition-shadow"
              />
            </picture>
            <span className="text-xl font-bold tracking-tight text-slate-50">QECTOR</span>
            <span className="sr-only">Mega v{MEGA_VERSION}</span>
          </Link>

          {/* Desktop links */}
          <div className="desktop-links hidden lg:flex items-center gap-0.5">
            {renderDropdown('platform', isFrench ? 'Plateforme' : 'Platform', PLATFORM)}
            <Link
              to="/evidence"
              onClick={closeAll}
              aria-current={isActive('/evidence') ? 'page' : undefined}
              className="nav-link"
            >
              {isFrench ? 'Preuves' : 'Evidence'}
            </Link>
            {renderDropdown('docs', 'Docs', DOCS)}
            <Link to="/blog" onClick={closeAll} data-active={blogActive} className="nav-link">
              Blog
            </Link>
            {renderDropdown('company', isFrench ? 'Projet' : 'Company', COMPANY)}
            <Link
              to={pricingPath}
              onClick={closeAll}
              aria-current={isActive('/pricing') ? 'page' : undefined}
              className="nav-link"
            >
              {isFrench ? 'Licences et contact' : 'Licensing & Contact'}
            </Link>
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link to={langSwitchTarget} hrefLang={isFrench ? 'en' : 'fr'} onClick={closeAll} className="nav-lang">
              <span aria-hidden="true">{isFrench ? 'EN' : 'FR'}</span>
              <span className="sr-only">{isFrench ? 'Switch to English' : 'Passer en français'}</span>
            </Link>
            <a href={MEGA_LINKS.licensingMailto} className="nav-cta">
              <Mail size={14} aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link to={langSwitchTarget} hrefLang={isFrench ? 'en' : 'fr'} onClick={closeAll} className="nav-lang">
              <span aria-hidden="true">{isFrench ? 'EN' : 'FR'}</span>
              <span className="sr-only">{isFrench ? 'Switch to English' : 'Passer en français'}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={
                isFrench
                  ? mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'
                  : mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="grid place-items-center w-11 h-11 rounded-lg text-slate-100 hover:text-cyan-200 hover:bg-white/5 border border-slate-700"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-menu" className="lg:hidden">
            {GROUPS.map((group, index) => {
              const anyActive = GROUPS.some((g) => groupIsActive(g.items));
              return (
                <details
                  key={group.name}
                  className="mobile-group"
                  open={groupIsActive(group.items) || (!anyActive && index === 0)}
                >
                  <summary>
                    <span>{isFrench ? group.fr : group.en}</span>
                    <ChevronDown size={18} aria-hidden="true" className="transition-transform duration-200" />
                  </summary>
                  <ul className="pb-2">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={localized(item.to, isFrench)}
                          onClick={closeAll}
                          aria-current={isActive(item.to) ? 'page' : undefined}
                          className="mobile-link"
                        >
                          <span>{(isFrench ? item.fr : item.en).label}</span>
                          {item.badge === 'v3' && <span className="nav-badge nav-badge--legacy">v3</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}

            <ul className="mt-1.5 pt-1.5 border-t border-[#1c2736]">
              <li>
                <Link to="/blog/" onClick={closeAll} aria-current={blogActive ? 'page' : undefined} className="mobile-link font-semibold">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to={pricingPath}
                  onClick={closeAll}
                  aria-current={isActive('/pricing') ? 'page' : undefined}
                  className="mobile-link font-semibold"
                >
                  {isFrench ? 'Licences et contact' : 'Licensing & Contact'}
                </Link>
              </li>
            </ul>

            {isFrench && <p className="mt-3 px-2.5 text-xs text-slate-400">{FRENCH_NOTE}</p>}

            <div className="flex flex-wrap gap-3 mt-4">
              <a href={MEGA_LINKS.githubRelease} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm py-2.5 whitespace-nowrap">
                <Download size={15} aria-hidden="true" />
                {isFrench ? `Roues v${MEGA_VERSION}` : `v${MEGA_VERSION} Wheels`}
              </a>
              <a href={MEGA_LINKS.licensingMailto} className="btn-cyan text-sm py-2.5 flex-1">
                <Mail size={15} aria-hidden="true" />
                {MEGA_LINKS.email}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
