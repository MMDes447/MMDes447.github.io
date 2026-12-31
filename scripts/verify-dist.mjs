// Checks the built site in dist/: every internal link, asset, and #anchor must exist,
// every internal address must use the base path, and no draft may appear anywhere.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { draftFiles } from '../src/lib/drafts.mjs';

const DIST = 'dist';
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const problems = [];

if (!existsSync(DIST)) {
  console.error('No dist/ folder. Run "npm run build" first.');
  process.exit(1);
}

const files = readdirSync(DIST, { recursive: true }).map(String).filter((name) => statSync(join(DIST, name)).isFile());
const pages = files.filter((name) => name.endsWith('.html'));
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => decode(match[1])));
let links = 0;

for (const page of pages) {
  const html = readFileSync(join(DIST, page), 'utf8');
  const pagePath = `${base}/${page.replaceAll('\\', '/').replace(/index\.html$/, '')}`;

  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = decode(raw);
    if (/^(https?:|mailto:|data:|\/\/)/.test(url)) continue;
    links++;

    const { pathname, hash } = new URL(url, `http://site${pagePath}`);
    if (!`${pathname}`.startsWith(`${base}/`)) {
      problems.push(`${page}: "${url}" ignores the base path ${base}/`);
      continue;
    }
    const target = decodeURIComponent(pathname.slice(base.length + 1));
    const file = join(DIST, target === '' || target.endsWith('/') ? `${target}index.html` : target);
    if (!existsSync(file) || !statSync(file).isFile()) {
      problems.push(`${page}: "${url}" does not exist`);
    } else if (hash && extname(file) === '.html' && !idsOf(readFileSync(file, 'utf8')).has(decodeURIComponent(hash.slice(1)))) {
      problems.push(`${page}: "${url}" points to a missing section`);
    }
  }
}

const textFiles = files.filter((name) => /\.(html|xml|txt|js|json)$/.test(name));
const drafts = draftFiles();
for (const draft of drafts) {
  const path = `notes/${draft.replace(/\.md$/, '')}/`;
  if (files.some((name) => name.replaceAll('\\', '/').startsWith(path))) problems.push(`Draft "${draft}" was published`);
  for (const name of textFiles) {
    if (readFileSync(join(DIST, name), 'utf8').includes(path)) problems.push(`Draft "${draft}" is mentioned in ${name}`);
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages and ${links} internal links. ${drafts.length} draft(s) kept out.`);
