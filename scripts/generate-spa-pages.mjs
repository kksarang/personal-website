import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalUrl, enitexaSeo, pageUrl, structuredData } from '../src/data/enitexaSeo.js';

/**
 * GitHub Pages returns HTTP 404 for client-side routes (even with 404.html fallback).
 * Google refuses to index those URLs. Copy index.html into each route folder so
 * crawlers get HTTP 200. Enitexa.Ai pages also get their own title and description
 * in the HTML, so they do not depend on JavaScript running.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const indexHtml = join(dist, 'index.html');

const routes = [
  ...Object.keys(enitexaSeo).map((path) => path.slice(1)),
  'work',
  'learning',
  'learning/materials',
];

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replace the value of one existing tag; leaves the page alone if the tag is absent. */
const setTag = (html, pattern, value) => html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`);

function pageHtml(html, route) {
  const seo = enitexaSeo[`/${route}`];
  if (!seo) return html;
  const url = canonicalUrl(`/${route}`);
  let out = setTag(html, /(<title>)[\s\S]*?(<\/title>)/, seo.title);
  for (const [name, value] of [
    ['name="description"', seo.description],
    ['property="og:title"', seo.title],
    ['property="og:description"', seo.description],
    ['property="og:url"', url],
    ['name="twitter:title"', seo.title],
    ['name="twitter:description"', seo.description],
  ]) {
    out = setTag(out, new RegExp(`(<meta\\s+${name}\\s+content=")[^"]*(")`), value);
  }
  out = setTag(out, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);
  out = setTag(out, /(<meta\s+property="og:site_name"\s+content=")[^"]*(")/, 'Enitexa.Ai');
  out = setTag(out, /(<meta\s+property="og:image"\s+content=")[^"]*(")/, 'https://sarangrajan.in/assets/enitexa-logo-dark-bg.jpg');

  const data = structuredData(`/${route}`);
  const head = [
    `<meta name="robots" content="${seo.noindex ? 'noindex' : 'index'}, follow" />`,
    data ? `<script id="page-structured-data" type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : '',
  ].join('\n    ');
  return out.replace('</head>', () => `${head}\n  </head>`);
}

if (!existsSync(indexHtml)) {
  console.error('dist/index.html missing — run vite build first');
  process.exit(1);
}

const index = readFileSync(indexHtml, 'utf8');

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), pageHtml(index, route));
  console.log(`spa page: /${route}/`);
}

/** The sitemap lists the same pages, so the two can never disagree. */
const listed = Object.entries(enitexaSeo).filter(([, page]) => !page.noindex && !page.canonical).map(([path]) => pageUrl(path));
const urls = ['https://sarangrajan.in/', ...listed].map((loc) => `  <url>\n    <loc>${loc}</loc>\n  </url>`);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`sitemap.xml: ${urls.length} pages`);

console.log(`Created ${routes.length} SPA route pages for GitHub Pages (HTTP 200).`);
