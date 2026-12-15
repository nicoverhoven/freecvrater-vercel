/**
 * Build-time prerender (SSG) for every public route.
 *
 * Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx
 * --outDir dist-server`. Writes one static HTML file per public route into
 * dist/ with real page content, unique title/description/self-canonical and
 * JSON-LD in the initial HTML, plus a static 404.html, sitemap.xml and
 * robots.txt. Vercel then serves these files directly; only /api/* hits the
 * Express function.
 *
 * Canonical origin: APP_URL env var if set, otherwise the current production
 * origin. Set APP_URL in Vercel when moving to a custom domain.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const serverEntry = path.join(rootDir, 'dist-server', 'entry-server.js');

if (!fs.existsSync(serverEntry)) {
  console.error('[prerender] dist-server/entry-server.js missing. Run the SSR build first.');
  process.exit(1);
}
const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html missing. Run `vite build` first.');
  process.exit(1);
}

const { render, getAllPublicPaths, injectRouteSEOIntoHtml, buildSitemapXml, buildRobotsTxt } =
  await import(pathToFileURL(serverEntry).href);

const origin = (process.env.APP_URL?.trim() || 'https://freecvrater.vercel.app').replace(/\/+$/, '');
const template = fs.readFileSync(templatePath, 'utf-8');

function outputFileFor(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, ...routePath.replace(/^\/+/, '').split('/'), 'index.html');
}

const routes = getAllPublicPaths();
for (const routePath of routes) {
  const appHtml = render(routePath);
  if (!appHtml.includes('<h1')) {
    console.error(`[prerender] Route ${routePath} rendered without an <h1>. Aborting.`);
    process.exit(1);
  }
  const { html, status } = injectRouteSEOIntoHtml(template, routePath, origin, appHtml);
  if (status !== 200) {
    console.error(`[prerender] Route ${routePath} produced status ${status}. Aborting.`);
    process.exit(1);
  }
  const outFile = outputFileFor(routePath);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');
}

// Static 404 page: Vercel serves dist/404.html with a real 404 status for
// unknown routes. Its SEO info is noindex,nofollow.
{
  const appHtml = render('/404');
  const { html } = injectRouteSEOIntoHtml(template, '/404', origin, appHtml);
  fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
}

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(origin), 'utf-8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(origin), 'utf-8');

console.log(`[prerender] Prerendered ${routes.length} routes + 404.html, sitemap.xml, robots.txt (origin: ${origin}).`);
