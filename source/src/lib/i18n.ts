import { useLocation } from 'react-router-dom';

/** True on the French routes (/fr and /fr/*). */
export function isFrenchPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path === '/fr' || path.startsWith('/fr/');
}

/** Language of the current route, for the shared chrome (header, footer, code blocks). */
export function useIsFrench(): boolean {
  return isFrenchPath(useLocation().pathname);
}

/**
 * English pages that have a French twin, and where it lives. Everything else
 * exists in English only; French navigation links to the English page.
 */
export const FR_PAIRS: Record<string, string> = {
  '/': '/fr',
  '/decoder': '/fr/decoder',
  '/pricing': '/fr/pricing',
  '/license': '/fr/license',
  '/license-agreement': '/fr/license-agreement',
  '/privacy': '/fr/privacy',
  '/terms': '/fr/terms',
  '/refund': '/fr/refund',
};

export const EN_PAIRS: Record<string, string> = Object.fromEntries(
  Object.entries(FR_PAIRS).map(([en, fr]) => [fr, en]),
);

/** The route to link to for `to` in the given language. */
export function localized(to: string, fr: boolean): string {
  return fr ? (FR_PAIRS[to] ?? to) : to;
}
