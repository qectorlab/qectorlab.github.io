# QECTOR Website

Live site: [qector.store](https://qector.store)

QECTOR Mega v5.0.0 ships as seven proprietary Python wheels. The [release](https://github.com/GuillaumeLessard/qector-mega/releases/tag/v5.0.0) includes the manifest. The [research archive](https://zenodo.org/communities/id01t/) includes the test report, manual, white paper, Linux provenance and cross-platform wheel deposit. The [link export](source/public/release-links.csv) lists current and legacy resources.

## Repository Layout

- `source/`: React, TypeScript, content, public assets, and build configuration.
- `workers/qector-fulfilment/`: Legacy v3 Stripe webhook that signs and e-mails licence tokens (`qector.store/stripe/*`).
- `workers/qector-headers/`: adds the security headers and cache policy to every response.
- `scripts/security-audit.mjs`: checks the live headers, redirects and licence service (run it with `npm run audit:live`; `.github/workflows/security-audit.yml` runs the same audit on request).
- `gh-pages` branch: the built site, written by `npm run deploy`. Nothing is built or edited there by hand.

## Local Development

```text
cd source
npm ci
npx playwright install chromium   # once, for `npm run check`
npm run dev
npm run lint
npm run build                     # type-check, bundle, render every route to static HTML in dist/
npm run check                     # static, browser and accessibility checks of dist/
```

## Deployment

```text
cd source
npm run verify             # everything CI runs, locally: lint, build, page checks, Worker tests
npm run deploy             # commits dist/ to the local gh-pages branch
npm run deploy -- --push   # pushes it; GitHub Pages publishes within minutes
npm run ship               # verify, then deploy and push in one step
npm run audit:live         # afterwards: headers, redirects and licence service on qector.store
```

Nothing here needs GitHub Actions: the build, the checks and the publication all run on your machine. Both workflows in `.github/workflows` are manual (`workflow_dispatch`): CI repeats `verify`, and the audit repeats `audit:live`.

GitHub Pages serves the `gh-pages` branch, so only the built site is public on qector.store. The Workers are deployed separately with `npx wrangler deploy` from their own folders (see each folder's notes); deploy the site before `qector-headers` when both change, because the Worker's Content-Security-Policy is written for the current build.

## Content and Evidence Policy

Keep measurements tied to the hardware and workload described in the [release report](https://doi.org/10.5281/zenodo.25176184). Score logical outcomes using observables. Residual checks alone cannot establish logical success. Distinguish the five Linux r6 wheels from later portable builds. Keep v3 material clearly marked as historical.

## Branding

The supplied QECTOR logo is `source/public/images/logo.png`. It is used by the footer, favicon, manifest, structured data, and Open Graph/Twitter metadata. No personal connection or audience export is included in the public site.

## License

Website content and code are copyright Guillaume Lessard / iD01t Productions. QECTOR Mega licensing is described at [qector.store/license](https://qector.store/license) and [qector.store/commercial](https://qector.store/commercial).
