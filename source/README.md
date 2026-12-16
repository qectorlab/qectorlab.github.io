# QECTOR Mega v5.0.0 website

The [project guide](../README.md) describes deployment, evidence and test conventions. Update release URLs and platform metadata in `src/lib/releases.ts`. Keep `public/release-links.csv` and the Atom feed synchronized with published content. The v3 agreements in `public/docs` are historical copies. Licensing inquiries go to admin@qector.store.

## Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript, built with Vite 7 |
| Routing | `react-router` v7, route-based code splitting per page |
| Styling | Tailwind CSS 3, `tailwindcss-animate`, `@tailwindcss/typography` |
| Icons | `lucide-react` |
| Fonts | Inter and JetBrains Mono, bundled (`@fontsource-variable/*`); no third-party font host |
| Motion | CSS with reduced motion support |
| Charts | Inline SVG |
| Blog | Markdown rendered with `react-markdown`, GFM, KaTeX |
| Static generation | Every route is rendered to HTML by React at build time (`react-dom/static`) and hydrated in the browser |
| SEO | Custom `SEO` / `JsonLd` helpers in `src/lib/seo.tsx`; per-route metadata in `src/lib/prerenderData.ts` |

## Design system

- **Colour.** One accent, the mint of the logo, defined as Tailwind's `cyan-*` scale in `tailwind.config.js`; gold marks commercial and legacy notes. On this site the accent on text means "this is a link".
- **Shared styles.** `src/index.css` holds the page frame, buttons (`btn-cyan`, `btn-outline`, `btn-gold`), surfaces (`card-surface`, `card-featured`, `tile`), labels (`eyebrow-pill`, `kicker`, `badge-v5`, `badge-legacy`), form fields (`field`), the header, the footer and code blocks. They live in Tailwind's components layer, so a utility class on an element always overrides them. Class names built at run time (the `tok-*` syntax colours) sit outside the layers, where Tailwind does not prune them.
- **Shared components.** `MetricsBand` (the four headline measurements), `CodeBlock` (file name, language, copy button, highlighting from `src/lib/highlight.ts`), `SectionHeader`, `AlgorithmCard`, `CopyEmailButton`, `BackToTop`.
- **French.** `src/lib/i18n.ts` lists the pages that have a French twin. Header, footer and code blocks follow the route's language; French navigation links to the French page when there is one and to the English page otherwise.
- **Examples.** The snippets in `src/content/tutorial/` are the ones shown on the site. Run them against the released wheel after editing them; the Getting Started page prints their output.

## Getting started

```bash
npm ci
npm run dev         # local dev server with HMR
npm run typecheck   # tsc -b
npm run lint        # eslint
npm run build       # tsc -b, production bundle, then every route rendered to static HTML in dist/
npm run preview     # preview the production build locally
npm run check       # static, browser and accessibility checks of dist/ (needs `npx playwright install chromium` once)
npm run verify      # lint, build, check and both Workers' unit tests: what CI runs, without CI
npm run check:blog  # run the Python examples of the blog articles and compare what they print (needs python3.13 with qector-mega, stim, sinter, pymatching)
npm run deploy      # commit dist/ to the gh-pages branch (add `-- --push` to publish)
npm run ship        # verify, then deploy and push
npm run audit:live  # check the live headers, redirects and licence service
```

Node 22 is what the audit workflow uses. The build type-checks first: a failing `tsc -b` fails the build. It needs no browser: Playwright is only used by the checks (`npm run check`) and by `npm run og`.

### How a page is built and loaded

1. `vite build` bundles the site and writes one HTML file per route (`dist/<route>/index.html`, plus `404.html`). Each has the route's `<head>` (title, description, canonical, Open Graph, JSON-LD, hreflang, and the `<link>` tags for the route's own chunk and stylesheet) and a short summary in `#root`. Routes come from `src/App.tsx` and the blog posts; a route without an entry in `src/lib/prerenderData.ts` is a build error. `npm run build:spa` stops here.
2. `scripts/prerender.mjs` bundles `src/entry-server.tsx` for Node (a Vite SSR build) and renders every route with React itself (`prerender` from `react-dom/static`, which waits for lazy routes) at the URL the browser will have (`/pricing/`). The result replaces the summary in `#root`, marked with that URL (`data-prerendered`). It prints how many routes it rendered, and fails if a page is left with a loading state, hidden content or a script.
3. In the browser, `src/main.tsx` attaches to that HTML with `hydrateRoot`. Nothing is rendered twice, and a lazy route's static HTML stays on screen while its chunk loads.

Three pages differ. Blog posts carry their Markdown as a JSON data block (`<script type="application/json" id="qector-post">`, never executed, so the Content-Security-Policy is not involved): the browser starts from it instead of fetching the article, and still fetches when a post is opened by navigating inside the site. `/success` depends on its query string, so nothing is generated for it and the browser renders it (`CLIENT_RENDERED_ROUTES` in `vite.config.ts`). `404.html` contains the NotFound page, but it is served for every unknown URL, so the browser renders it again instead of attaching to it.

Hydration only works when the browser's first render produces exactly what the build produced. Code that runs during render must therefore give the same result in Node and in every browser: `window`, `document`, the clock, random numbers and locale-dependent formatting (`toLocaleDateString`) belong in effects and event handlers. `npm run check:browser` opens every route and fails on any hydration error and on static HTML that React had to render again.

## Release checks

Generate social previews with `npm run og` before the final production build (it runs `vite build` only, so follow it with the full `npm run build`). Check the desktop menus at short laptop heights and the mobile menu at narrow widths. Verify every wheel against the release manifest. The installer uses Web Crypto on the local device.

## Deployment

The site is a static Vite build published to GitHub Pages from the `gh-pages` branch of `qectorlab/qectorlab.github.io`: `npm run build` writes `dist/`, and `npm run deploy` commits that folder to the branch (hashed files of the previous build are kept for one more deploy, so open tabs keep working). SEO and crawler files (`robots.txt`, `llms.txt`, `llms-full.txt`) and `.well-known` metadata live in `public/` and are copied as-is; `sitemap.xml` is generated from the routes at build time. Response headers come from the `qector-headers` Worker, which mirrors `public/_headers`.

## License

Site content and code are © Guillaume Lessard / iD01t Productions. QECTOR Mega ships as proprietary wheels. See the [license overview](https://qector.store/license/) and [contact page](https://qector.store/pricing/).
