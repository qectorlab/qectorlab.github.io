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
const heroBg = `data:image/webp;base64,${readFileSync(join(root, 'public/images/lattice.webp')).toString('base64')}`;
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

function card(title, description, label, fr = false) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:"Inter Variable";font-weight:100 900;src:url(${inter}) format("woff2-variations")}
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;font-family:"Inter Variable",Inter,"Segoe UI",system-ui,sans-serif;color:#f1f5f9;
    background:url(${heroBg}) right 12px center/448px no-repeat,#050a12;background-blend-mode:screen;
    padding:60px 72px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
  .top{display:flex;align-items:center;gap:18px;font-size:24px;font-weight:700;color:#62f2d0;letter-spacing:.02em}
  .top img{width:62px;height:62px;border-radius:14px;border:1px solid rgba(105,236,208,.4)}
  h1{font-size:${title.length > 75 ? 38 : title.length > 48 ? 44 : 56}px;line-height:1.08;font-weight:800;letter-spacing:-.025em;max-width:675px;text-wrap:balance;color:#f8fafc}
  p{margin-top:20px;font-size:22px;line-height:1.42;color:#cbd5e1;max-width:660px;display:-webkit-box;-webkit-line-clamp:${title.length > 48 ? 2 : 3};-webkit-box-orient:vertical;overflow:hidden}
  .foot{display:flex;justify-content:space-between;align-items:center;font-size:22px;color:#94a3b8;border-top:1px solid rgba(148,163,184,.18);padding-top:22px}
  .foot strong{color:#62f2d0;font-weight:700}
  .bar{height:6px;width:190px;border-radius:3px;background:linear-gradient(90deg,#62f2d0,#2fcfae)}
  </style></head><body>
  <div class="top"><img src="${logo}" alt="">${esc(label)}</div>
  <div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>
  <div class="foot"><span><strong>qector.store</strong> · ${fr ? 'Moteur QEC Rust/Python vérifié' : 'Verified Rust/Python QEC Engine'}</span><span class="bar"></span></div>
  </body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

// Master og-banner.png for QECTOR Mega v5.0.0
await page.setContent(
  card(
    'QECTOR Mega v5.0.0',
    'Rust-core Python QEC engine: every correction is checked against the syndrome. Same failing shots as PyMatching at 98 of 98 points. Offline QM4 licensing.',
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
  // The card's label already names the product: a title or description that
  // starts with "QECTOR Mega v5.0.0 ·" would say it twice.
  const productPrefix = /^QECTOR Mega v[\d.]+\s*[·:]\s*/;
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'QECTOR')
    .replace(/\s*·\s*QECTOR.*$/, '')
    .replace(/\s*·\s*Feature Comparison$/, '')
    .replace(productPrefix, '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '').replace(productPrefix, '');
  const fr = route === '/fr' || route.startsWith('/fr/');
  await page.setContent(card(title || 'QECTOR Mega v5.0.0', description, section(route), fr), { waitUntil: 'load' });
  await page.screenshot({ path: join(out, `${slugFor(route)}.jpg`), type: 'jpeg', quality: 86 });
  n += 1;
}
await browser.close();
console.log(`og-images: wrote og-banner.png + ${n} cards to public/og/`);
