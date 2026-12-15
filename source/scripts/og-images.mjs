#!/usr/bin/env node
// Per-page Open Graph images (1200x630 JPEG) plus the master public/images/og-banner.png
// rendered from QECTOR Mega v5.0.0's hero artwork, authentic logo, and each built page's
// own title and description.

import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const out = join(root, 'public', 'og');
mkdirSync(out, { recursive: true });
const logo = `data:image/png;base64,${readFileSync(join(root, 'public/images/logo.png')).toString('base64')}`;
const heroBg = `data:image/webp;base64,${readFileSync(join(root, 'public/images/hero-bg.webp')).toString('base64')}`;
const inter = `data:font/woff2;base64,${readFileSync(join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64')}`;

export function slugFor(route) {
  return route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '--');
}

function routes(dir, base = '') {
  const res = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (name === 'assets' || name === 'og' || !statSync(full).isDirectory()) continue;
    if (existsSync(join(full, 'index.html'))) res.push(`${base}/${name}`);
    res.push(...routes(full, `${base}/${name}`));
  }
  return res;
}

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function section(route) {
  if (route.startsWith('/blog/')) return 'QECTOR Mega v5.0.0 · QEC Field Notes';
  if (route.startsWith('/fr/')) return 'QECTOR Mega v5.0.0 · Français';
  if (/license|terms|privacy|refund|security/.test(route)) return 'QECTOR Mega v5.0.0 · Security & Legal';
  return 'QECTOR Mega v5.0.0';
}

function card(title, description, label) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:"Inter Variable";font-weight:100 900;src:url(${inter}) format("woff2-variations")}
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;font-family:"Inter Variable",Inter,"Segoe UI",system-ui,sans-serif;color:#f1f5f9;
    background:linear-gradient(95deg,rgba(2,6,23,.97) 0%,rgba(2,6,23,.86) 58%,rgba(2,6,23,.42) 100%),url(${heroBg}) right center/cover no-repeat,#020617;
    padding:60px 72px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
  .top{display:flex;align-items:center;gap:18px;font-size:24px;font-weight:700;color:#67e8f9;letter-spacing:.02em}
  .top img{width:62px;height:62px;border-radius:14px;border:1px solid rgba(103,232,249,.35)}
  h1{font-size:${title.length > 56 ? 50 : 60}px;line-height:1.08;font-weight:800;letter-spacing:-.025em;max-width:960px;color:#f8fafc}
  p{margin-top:20px;font-size:25px;line-height:1.42;color:#cbd5e1;max-width:920px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .foot{display:flex;justify-content:space-between;align-items:center;font-size:22px;color:#94a3b8;border-top:1px solid rgba(148,163,184,.18);padding-top:22px}
  .foot strong{color:#67e8f9;font-weight:700}
  .bar{height:6px;width:190px;border-radius:3px;background:linear-gradient(90deg,#22d3ee,#34d399,#fbbf24)}
  </style></head><body>
  <div class="top"><img src="${logo}" alt="">${esc(label)}</div>
  <div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>
  <div class="foot"><span><strong>qector.store</strong> · Verified Rust/Python QEC Engine</span><span class="bar"></span></div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

// Master og-banner.png for QECTOR Mega v5.0.0
await page.setContent(
  card(
    'QECTOR Mega v5.0.0',
    'Rust-core Python QEC engine: 0 unfaithful in 6.5M shots, 98/98 PyMatching parity, 12/12 Gross-code wins, f64 GPU parity, offline QM4 licensing.',
    'QECTOR · Verified Quantum Error Correction',
  ),
  { waitUntil: 'load' },
);
await page.screenshot({ path: join(root, 'public/images/og-banner.png'), type: 'png' });

let n = 0;
for (const route of ['/', ...routes(dist)]) {
  const file = route === '/' ? join(dist, 'index.html') : join(dist, route, 'index.html');
  const html = readFileSync(file, 'utf8');
  if (/name="robots" content="noindex/.test(html)) continue;
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'QECTOR')
    .replace(/\s*·\s*QECTOR.*$/, '')
    .replace(/\s*·\s*Feature Comparison$/, '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  await page.setContent(card(title || 'QECTOR Mega v5.0.0', description, section(route)), { waitUntil: 'load' });
  await page.screenshot({ path: join(out, `${slugFor(route)}.jpg`), type: 'jpeg', quality: 86 });
  n += 1;
}
await browser.close();
console.log(`og-images: wrote og-banner.png + ${n} cards to public/og/`);
