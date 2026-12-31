const { readFileSync, statSync } = require('node:fs');
const { resolve } = require('node:path');

const dist = resolve(__dirname, '../dist');
const origin = 'https://build.invalid';
const pages = ['index', 'shop', 'collections', 'about', 'style-guide', 'contact'];
const checked = new Set();
const errors = new Set();

function verify(reference, from) {
  const url = new URL(reference, new URL(from, origin));
  if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) return;
  const pathname = decodeURIComponent(url.pathname);
  const file = resolve(dist, '.' + pathname);
  if (checked.has(file)) return;

  try {
    if (!statSync(file).isFile()) throw new Error('Not a file');
  } catch {
    errors.add(`${from}: missing ${pathname}`);
    return;
  }

  checked.add(file);
  if (pathname.endsWith('.html') || pathname.endsWith('.css')) {
    const contents = readFileSync(file, 'utf8');
    // Scan static HTML references and CSS url() values used by this storefront.
    if (pathname.endsWith('.html')) {
      for (const tag of contents.matchAll(/<(?:img|script|link)\b[^>]*>/gi)) {
        const asset = tag[0].match(/\s(?:src|href)\s*=\s*["']([^"']+)["']/i);
        if (asset) verify(asset[1], pathname);
      }
    }
    for (const match of contents.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^\s)]+))\s*\)/gi)) {
      const reference = match[1] || match[2] || match[3];
      if (!reference.startsWith('#')) verify(reference, pathname);
    }
  }
}

for (const page of pages) verify(`/${page}.html`, '/');
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${pages.length} HTML pages and ${checked.size - pages.length} referenced local assets.`);
}
