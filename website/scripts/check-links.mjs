import { readdirSync, readFileSync } from 'node:fs';
import { sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const base = '/json-linq/';
const read = (file) => readFileSync(new URL(file, dist), 'utf8');

const files = new Set(readdirSync(dist, { recursive: true }).map((file) => file.split(sep).join('/')));
const pages = [...files].filter((file) => file.endsWith('.html'));
const ids = new Map(pages.map((page) => [page, new Set([...read(page).matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]))]));
const broken = [];

for (const page of pages) {
  const pageUrl = new URL(base + page.replace(/index\.html$/, ''), 'https://site.invalid');
  for (const [, link] of read(page).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const target = new URL(link.replaceAll('&amp;', '&'), pageUrl);
    if (target.origin !== pageUrl.origin) continue;

    let file = decodeURIComponent(target.pathname.slice(base.length));
    if (file === '' || file.endsWith('/')) file += 'index.html';
    const anchor = decodeURIComponent(target.hash.slice(1));

    if (!target.pathname.startsWith(base) || !files.has(file) || (anchor && !ids.get(file)?.has(anchor))) {
      broken.push(`${page}: ${link}`);
    }
  }
}

if (pages.length === 0 || broken.length > 0) {
  console.error(broken.join('\n') || 'No pages found in dist.');
  process.exit(1);
}
console.log(`Checked internal links in ${pages.length} pages.`);
