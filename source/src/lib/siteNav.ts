// Where each page sits on the site: used by the breadcrumb trail and by the
// documentation sidebar. Routes are the English ones; French twins are listed
// separately because only a few pages have one.

export interface Crumb {
  label: string;
  to?: string;
}

interface PageInfo {
  label: string;
  /** Route of the section page this page belongs to. */
  parent?: string;
}

const PAGES: Record<string, PageInfo> = {
  '/decoder': { label: 'QECTOR Mega' },
  '/how-it-works': { label: 'How it works', parent: '/docs' },
  '/evidence': { label: 'Evidence & reports', parent: '/decoder' },
  '/compare': { label: 'Compare decoders', parent: '/decoder' },
  '/use-cases': { label: 'Use cases', parent: '/decoder' },
  '/workbench': { label: 'Workbench GUI', parent: '/decoder' },
  '/claude-plugin': { label: 'Claude plugin', parent: '/decoder' },
  '/pricing': { label: 'Licensing' },
  '/commercial': { label: 'Enterprise & OEM', parent: '/pricing' },
  '/license': { label: 'Licence overview', parent: '/pricing' },
  '/license-agreement': { label: 'Commercial licence agreement', parent: '/pricing' },
  '/refund': { label: 'Refund policy', parent: '/pricing' },
  '/docs': { label: 'Docs' },
  '/getting-started': { label: 'Getting started', parent: '/docs' },
  '/installer': { label: 'Installation', parent: '/docs' },
  '/manual': { label: 'User manual', parent: '/docs' },
  '/technical-reference': { label: 'Technical reference & API', parent: '/docs' },
  '/mcp-server': { label: 'MCP server', parent: '/docs' },
  '/changelog': { label: 'Changelog', parent: '/docs' },
  '/security': { label: 'Security & provenance', parent: '/docs' },
  '/status': { label: 'Status', parent: '/docs' },
  '/blog': { label: 'Blog' },
  '/about': { label: 'About' },
  '/guillaume-lessard': { label: 'Guillaume Lessard', parent: '/about' },
  '/contact': { label: 'Contact', parent: '/about' },
  '/privacy': { label: 'Privacy policy', parent: '/about' },
  '/terms': { label: 'Terms of use', parent: '/about' },
};

const PAGES_FR: Record<string, PageInfo> = {
  '/fr/decoder': { label: 'QECTOR Mega' },
  '/fr/pricing': { label: 'Licences' },
  '/fr/license': { label: 'Aperçu des licences', parent: '/fr/pricing' },
  '/fr/license-agreement': { label: 'Contrat de licence commerciale', parent: '/fr/pricing' },
  '/fr/refund': { label: 'Politique de remboursement', parent: '/fr/pricing' },
  '/fr/privacy': { label: 'Politique de confidentialité' },
  '/fr/terms': { label: 'Conditions d’utilisation' },
};

/** The trail from the home page to `path`. Empty for the home pages and unknown routes. */
export function crumbsFor(path: string): Crumb[] {
  const fr = path === '/fr' || path.startsWith('/fr/');
  const pages = fr ? PAGES_FR : PAGES;
  const home: Crumb = fr ? { label: 'Accueil', to: '/fr' } : { label: 'Home', to: '/' };

  if (path.startsWith('/blog/')) {
    return [home, { label: 'Blog', to: '/blog' }, { label: 'Article' }];
  }
  const page = pages[path];
  if (!page) return [];
  const trail: Crumb[] = [{ label: page.label }];
  let parent = page.parent;
  while (parent && pages[parent]) {
    trail.unshift({ label: pages[parent].label, to: parent });
    parent = pages[parent].parent;
  }
  return [home, ...trail];
}

export interface DocsLink {
  to: string;
  label: string;
}

export interface DocsGroup {
  title: string;
  links: DocsLink[];
}

/** The documentation sidebar. Every route listed here is shown with the sidebar. */
export const DOCS_GROUPS: DocsGroup[] = [
  {
    title: 'Start',
    links: [
      { to: '/docs', label: 'Documentation hub' },
      { to: '/getting-started', label: 'Getting started' },
      { to: '/installer', label: 'Installation' },
    ],
  },
  {
    title: 'Understand',
    links: [
      { to: '/how-it-works', label: 'How it works' },
      { to: '/how-it-works#decoders', label: 'Choosing a decoder' },
      { to: '/how-it-works#glossary', label: 'Glossary' },
    ],
  },
  {
    title: 'Reference',
    links: [
      { to: '/manual', label: 'User manual' },
      { to: '/technical-reference', label: 'Technical reference & API' },
      { to: '/mcp-server', label: 'MCP server' },
    ],
  },
  {
    title: 'Release',
    links: [
      { to: '/changelog', label: 'Changelog' },
      { to: '/security', label: 'Security & provenance' },
      { to: '/status', label: 'Status' },
    ],
  },
];

const DOCS_PATHS = new Set(DOCS_GROUPS.flatMap((group) => group.links.map((link) => link.to.split('#')[0])));

export function isDocsPath(path: string): boolean {
  return DOCS_PATHS.has(path);
}
