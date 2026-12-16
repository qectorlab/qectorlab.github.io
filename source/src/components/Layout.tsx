import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Breadcrumbs from './Breadcrumbs';
import DocsSidebar from './DocsSidebar';
import { isFrenchPath } from '../lib/i18n';
import { isDocsPath } from '../lib/siteNav';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const hasNavigated = useRef(false);
  const isFrench = isFrenchPath(location.pathname);
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const docs = isDocsPath(path);

  useEffect(() => {
    // Keep <html lang> in sync with the route: French routes under /fr/*
    // must announce lang="fr" to screen readers during SPA navigation
    // (the prerendered shells carry the right lang from the build).
    document.documentElement.lang = isFrench ? 'fr' : 'en';
    // Move focus to main content on route change so screen reader users
    // land on the new page instead of staying on the old nav position.
    // Not on the first render: a fresh page load must start at the top of the
    // document so the first Tab reaches the skip link and the navigation.
    if (hasNavigated.current) document.getElementById('main-content')?.focus({ preventScroll: true });
    hasNavigated.current = true;
  }, [location.pathname, isFrench]);

  const previousPath = useRef<string | null>(null);
  useEffect(() => {
    // A link inside the page (a table of contents): the browser scrolls there
    // itself. A collapsed entry it points at is opened.
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    if (samePage) {
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (target instanceof HTMLDetailsElement) target.open = true;
      return;
    }
    // A new page starts at the top, at once: the smooth scrolling of in-page
    // links would otherwise glide up through the page that is being replaced.
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    // A link to a section of another page (/installer#troubleshooting) goes to
    // that section. A lazy route may still be loading, so the target is looked
    // for over the next frames.
    const id = decodeURIComponent(location.hash.slice(1));
    let frame = 0;
    let tries = 0;
    const seek = () => {
      const target = document.getElementById(id);
      if (target) {
        if (target instanceof HTMLDetailsElement) target.open = true;
        target.scrollIntoView({ behavior: 'instant' });
      } else if (++tries < 120) {
        frame = requestAnimationFrame(seek);
      }
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-void text-foreground quantum-grid-bg relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-cyan-300 focus:text-void focus:font-semibold focus:rounded-lg focus:shadow-lg"
      >
        {isFrench ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1} className="pt-[var(--q-header-h)] outline-none">
        {docs ? (
          <div className="docs-shell">
            <DocsSidebar path={path} />
            <div className="docs-shell__main">
              <Breadcrumbs path={path} />
              {children}
            </div>
          </div>
        ) : (
          <>
            <Breadcrumbs path={path} />
            {children}
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

