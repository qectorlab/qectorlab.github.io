import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Mail, Sparkles } from 'lucide-react';
import { MEGA_LINKS, MEGA_VERSION } from '../lib/releases';

interface DropdownItem {
  label: string;
  to: string;
  desc: string;
  badge?: string;
}

const FR_PAIRS: Record<string, string> = {
  '/': '/fr',
  '/decoder': '/fr/decoder',
  '/pricing': '/fr/pricing',
  '/license': '/fr/license',
  '/license-agreement': '/fr/license-agreement',
  '/privacy': '/fr/privacy',
  '/terms': '/fr/terms',
  '/refund': '/fr/refund',
};

const EN_PAIRS: Record<string, string> = Object.fromEntries(
  Object.entries(FR_PAIRS).map(([en, fr]) => [fr, en]),
);

const platformItemsEn: DropdownItem[] = [
  { label: 'QECTOR Mega v5.0.0', to: '/decoder', desc: '65 classes, 83 functions, Rust/PyO3 + CUDA f64', badge: 'v5.0.0' },
  { label: 'Installation & SHA256SUMS', to: '/installer', desc: '7 prebuilt wheels for Linux, Windows & macOS', badge: 'v5.0.0' },
  { label: 'Evidence & Reports', to: '/evidence', desc: '5-record Zenodo suite & 78-page r6 test report', badge: 'v5.0.0' },
  { label: 'Compare Decoders', to: '/compare', desc: 'Measured r6 parity vs PyMatching 2.4.0 & ldpc 2.4.1' },
  { label: 'Use Cases', to: '/use-cases', desc: 'Hardware teams, qLDPC research, streaming & OEM' },
  { label: 'MCP Server', to: '/mcp-server', desc: '13 built-in native MCP tools + legacy v3 adapter' },
  { label: 'Workbench GUI', to: '/workbench', desc: 'Desktop GUI & 85-tool MCP server', badge: 'v3' },
  { label: 'Claude Plugin', to: '/claude-plugin', desc: '28 skills, 5 agents, air-gapped MCP', badge: 'v3' },
];

const docsItemsEn: DropdownItem[] = [
  { label: 'Documentation Hub', to: '/docs', desc: 'v5.0.0 manuals, Zenodo DOIs & guides' },
  { label: 'Getting Started', to: '/getting-started', desc: '15-minute hands-on walkthrough in qector_mega' },
  { label: 'User Manual', to: '/manual', desc: 'Decoders, typed errors, QM4 offline licensing' },
  { label: 'Technical Reference & API', to: '/technical-reference', desc: 'Full 159-entry API index extracted from v5.0.0' },
  { label: 'Changelog', to: '/changelog', desc: 'Mega v5.0.0 release & legacy v3 history' },
  { label: 'Security & Provenance', to: '/security', desc: 'Zero telemetry, SBOMs, SHA256SUMS & disclosure' },
  { label: 'Status', to: '/status', desc: 'Live PyPI v5.0.0 & endpoint status' },
];

const companyItemsEn: DropdownItem[] = [
  { label: 'About QECTOR', to: '/about', desc: 'Architecture philosophy, milestones & transparency' },
  { label: 'Guillaume Lessard', to: '/guillaume-lessard', desc: 'Founder & Lead Engineer · ORCID 0009-0000-3465-3753' },
  { label: 'Enterprise & OEM', to: '/commercial', desc: 'Custom scopes, C ABI OEM & hosted deployments' },
  { label: 'License Overview', to: '/license', desc: 'Proprietary wheels-only model & legacy v3 archive' },
  { label: 'Contact Engineering', to: '/contact', desc: 'Direct inquiry via admin@qector.store' },
];

export default function Navigation() {
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const isFrench = normalizedPath === '/fr' || normalizedPath.startsWith('/fr/');
  const langSwitchTarget = isFrench ? (EN_PAIRS[normalizedPath] ?? '/') : (FR_PAIRS[normalizedPath] ?? '/fr');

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
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const isActive = (to: string) => normalizedPath === (to.replace(/\/+$/, '') || '/');

  const renderDropdown = (name: string, label: string, items: DropdownItem[]) => {
    const isOpen = openDropdown === name;
    const anyActive = items.some((i) => isActive(i.to));
    return (
      <div onBlur={e => {
        if (isOpen && !e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
      }}>
        <button
          aria-controls={isOpen ? 'menu-' + name : undefined}
          onKeyDown={e => {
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
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            anyActive || isOpen
              ? 'text-cyan-200 bg-cyan-300/10'
              : 'text-slate-300 hover:text-slate-100 hover:bg-white/5'
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-cyan-300' : ''}`}
          />
        </button>

        {isOpen && (
          <div id={'menu-' + name} className="desktop-panel"
            onKeyDown={e => {
              if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
              e.preventDefault();
              const links = Array.from(e.currentTarget.querySelectorAll('a'));
              const index = links.findIndex(link => link === document.activeElement);
              links[(index + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus();
            }}>
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={closeAll}
                    className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                      isActive(item.to)
                        ? 'bg-cyan-300/15 text-cyan-200'
                        : 'hover:bg-white/5 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full border ${
                            item.badge === 'v3'
                              ? 'text-gold-300 border-gold-400/30 bg-gold-400/10'
                              : 'text-cyan-200 border-cyan-300/30 bg-cyan-300/10'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">{item.desc}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="site-header fixed top-0 left-0 right-0 z-50 px-4 pt-3 transition-all duration-300">
      <nav
        ref={navRef}
        aria-label="Main"
        className="mx-auto relative"
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to={isFrench ? '/fr' : '/'}
            onClick={closeAll}
            className="flex items-center gap-2 group shrink-0"
          >
            <picture>
              <source srcSet="/images/logo-80.webp 1x, /images/logo-160.webp 2x" type="image/webp" />
              <img
                src="/images/logo.png"
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="w-12 h-12 rounded-lg object-contain ring-1 ring-cyan-300/20 group-hover:ring-cyan-300/50 transition-all"
              />
            </picture>
            <span className="text-xl font-bold tracking-tight">QECTOR</span>
            <span className="sr-only">Mega v{MEGA_VERSION}</span>
          </Link>

          {/* Desktop links */}
          <div className="desktop-links hidden lg:flex items-center gap-1">
            {renderDropdown('platform', isFrench ? 'Plateforme' : 'Platform', platformItemsEn)}
            <Link
              to="/evidence"
              onClick={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/evidence')
                  ? 'text-cyan-200 bg-cyan-300/10'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              {isFrench ? 'Preuves' : 'Evidence'}
            </Link>
            {renderDropdown('docs', 'Docs', docsItemsEn)}
            <Link
              to="/blog"
              onClick={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                normalizedPath.startsWith('/blog')
                  ? 'text-cyan-200 bg-cyan-300/10'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              Blog
            </Link>
            {renderDropdown('company', isFrench ? 'Projet' : 'Company', companyItemsEn)}
            <Link
              to={isFrench ? '/fr/pricing' : '/pricing'}
              onClick={closeAll}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/pricing') || isActive('/fr/pricing')
                  ? 'text-cyan-200 bg-cyan-300/10'
                  : 'text-slate-300 hover:text-slate-100 hover:bg-white/5'
              }`}
            >
              {isFrench ? 'Licences & Contact' : 'Licensing & Contact'}
            </Link>
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              to={langSwitchTarget}
              hrefLang={isFrench ? 'en' : 'fr'}
              onClick={closeAll}
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-slate-300 hover:text-cyan-200 border border-slate-700/80 hover:border-cyan-300/40 transition-colors"
            >
              {isFrench ? 'EN' : 'FR'}
              <span className="sr-only">{isFrench ? ' · Switch to English' : ' · Passer en français'}</span>
            </Link>
            <a
              href={MEGA_LINKS.licensingMailto}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-300 to-teal-300 text-void hover:brightness-105 shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-all"
            >
              <Mail size={14} aria-hidden="true" />
              <span>{isFrench ? 'Contact' : 'Contact'}</span>
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to={langSwitchTarget}
              hrefLang={isFrench ? 'en' : 'fr'}
              onClick={closeAll}
              className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-slate-300 border border-slate-700/80"
            >
              {isFrench ? 'EN' : 'FR'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={isFrench
                ? (mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu')
                : (mobileOpen ? 'Close navigation menu' : 'Open navigation menu')}
              className="p-2 rounded-xl text-slate-200 hover:text-cyan-200 hover:bg-white/5 border border-slate-800"
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden mt-0 pt-4 border-t border-slate-800/90 space-y-5 pb-3 max-h-[78vh] overflow-y-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-2 px-2">
                  QECTOR Mega v{MEGA_VERSION}
                </p>
                <ul className="space-y-1">
                  {platformItemsEn.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={closeAll}
                        className="flex items-center justify-between px-2 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                      >
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="text-[10px] font-mono text-slate-400">{item.badge}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-2 px-2">
                  {isFrench ? 'Documentation & Projet' : 'Docs & Company'}
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link to="/blog/" onClick={closeAll} className="block px-2 py-2 rounded-lg text-slate-200 hover:bg-white/5">Blog</Link>
                  </li>
                  {[...docsItemsEn, ...companyItemsEn].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={closeAll}
                        className="block px-2 py-2 rounded-lg text-sm text-slate-200 hover:bg-white/5"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-800/80 px-2">
              <Link
                to={isFrench ? '/fr/pricing' : '/pricing'}
                onClick={closeAll}
                className="btn-outline text-sm py-2.5 flex-1 text-center"
              >
                <Sparkles size={15} aria-hidden="true" />
                {isFrench ? 'Licences & Contact' : 'Licensing & Contact'}
              </Link>
              <a
                href={MEGA_LINKS.licensingMailto}
                className="btn-cyan text-sm py-2.5 flex-1 text-center"
              >
                <Mail size={15} aria-hidden="true" />
                admin@qector.store
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
