// Runs after `vite build`: renders the app into dist/index.html, inlines the CSS,
// preloads the fonts and adds structured data, so first paint needs one request.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const SITE = 'https://sukritsaha.in/';

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' });
const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
const { TOOLKIT } = await vite.ssrLoadModule('/src/data/projects.js');
const body = renderToString(createElement(App));
await vite.close();

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: 'Sukrit Saha', inLanguage: 'en' },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}#page`,
      url: SITE,
      name: 'Sukrit Saha, Software Engineer',
      isPartOf: { '@id': `${SITE}#website` },
      mainEntity: { '@id': `${SITE}#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}#person`,
      name: 'Sukrit Saha',
      url: SITE,
      jobTitle: ['Software Engineer', 'Frontend Developer', 'Full Stack Developer'],
      worksFor: { '@type': 'Organization', name: 'Sumeru Inc' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Christ University, Bengaluru' },
      address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
      knowsAbout: Object.values(TOOLKIT).flat(),
      sameAs: [
        'https://github.com/Sukrittt',
        'https://www.linkedin.com/in/sukrit-saha-b6117a242/',
        'https://x.com/SukritSaha11',
      ],
    },
  ],
};

let html = readFileSync('dist/index.html', 'utf8');
// Function replacements, so `$` in the content is never treated as a pattern.
const swap = (pattern, fn) => {
  assert.match(html, pattern);
  html = html.replace(pattern, fn);
};

const cssLink = /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/;
swap(cssLink, (_, href) => {
  const css = readFileSync(`dist${href}`, 'utf8').trim();
  const fonts = [...css.matchAll(/url\(([^)]+\.woff2)\)/g)].map((m) => m[1]);
  assert.equal(fonts.length, 2);
  return [
    ...fonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`),
    `<style>${css}</style>`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n  ');
});
swap(/<script type="module"/, (tag) => `${tag} fetchpriority="low"`);
swap(/<div id="root"><\/div>/, () => `<div id="root">${body}</div>`);

assert.equal(html.match(/<h1/g)?.length, 1);
assert.doesNotMatch(html, cssLink);
writeFileSync('dist/index.html', html);
console.log(`prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);
