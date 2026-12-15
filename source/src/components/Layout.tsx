import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const hasNavigated = useRef(false);
  const isFrench = location.pathname === '/fr' || location.pathname.startsWith('/fr/');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Keep <html lang> in sync with the route: French routes under /fr/*
    // must announce lang="fr" to screen readers during SPA navigation
    // (the prerendered shells carry the right lang from the build).
    document.documentElement.lang = isFrench ? 'fr' : 'en';
    // Move focus to main content on route change so screen reader users
    // land on the new page instead of staying on the old nav position.
    // Not on the first render: a fresh page load must start at the top of the
    // document so the first Tab reaches the skip link and the navigation.
    if (hasNavigated.current) document.getElementById('main-content')?.focus();
    hasNavigated.current = true;
    
  }, [location.pathname, isFrench]);

  return (
    <div className="min-h-screen bg-void text-foreground quantum-grid-bg relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cyan-300 focus:text-void focus:font-semibold focus:rounded-lg"
      >
        {isFrench ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1} className="pt-20 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}

