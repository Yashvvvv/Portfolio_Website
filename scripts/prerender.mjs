// Prerenders every route to static HTML after `vite build`, so crawlers and link
// previews get real content and per-page meta. Run via `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'dist/public');
const server = await import(pathToFileURL(path.join(root, 'dist/server/entry-server.js')).href);
const { render, PAGES, NOT_FOUND_META, headTags } = server;

const template = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
if (!template.includes('<!--head:start-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html is missing the <!--head:start--> or <!--app--> marker');
}

const page = (url, meta, opts) =>
  template
    .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, headTags(meta, opts))
    .replace('<!--app-->', render(url));

const outFile = (p) => (p === '/' ? 'index.html' : `${p.slice(1)}.html`);

for (const meta of PAGES) {
  const file = path.join(pub, outFile(meta.path));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(meta.path, meta));
  console.log('prerendered', meta.path, '->', path.relative(root, file));
}
fs.writeFileSync(path.join(pub, '404.html'), page('/404', NOT_FOUND_META, { noindex: true }));
console.log('prerendered 404 -> dist/public/404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(
  (m) => `  <url>
    <loc>https://yashsharma054.dev${m.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${m.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`,
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(pub, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml with', PAGES.length, 'urls');
