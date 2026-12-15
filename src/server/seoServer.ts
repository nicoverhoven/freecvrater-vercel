import { BLOG_ARTICLES } from '../shared/blogData';
import { getAllPublicPaths, getRouteSEO } from '../shared/seoMeta';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function resolveRequestOrigin(
  protocol: string,
  host: string | undefined
): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL' && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  if (host) {
    return `${protocol}://${host}`;
  }
  return 'http://localhost:3000';
}

export function injectRouteSEOIntoHtml(
  templateHtml: string,
  pathname: string,
  origin: string,
  appHtml?: string
): { html: string; status: 200 | 404; robots: string } {
  const seo = getRouteSEO(pathname, origin);

  let html = templateHtml;

  // Replace default title, description, robots, and OG/Twitter tags cleanly
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(seo.title)}</title>`
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/i,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
  );

  const replaceMeta = (selectorPattern: RegExp, tag: string) => {
    if (selectorPattern.test(html)) {
      html = html.replace(selectorPattern, tag);
    } else {
      html = html.replace('<!--SSR_HEAD_PLACEHOLDER-->', `${tag}\n    <!--SSR_HEAD_PLACEHOLDER-->`);
    }
  };
  replaceMeta(/<meta\s+property="og:image"[\s\S]*?\/>/i, `<meta property="og:image" content="${escapeHtmlAttr(seo.imageUrl)}" />`);
  replaceMeta(/<meta\s+property="og:image:alt"[\s\S]*?\/>/i, `<meta property="og:image:alt" content="FreeCVRater logo" />`);
  replaceMeta(/<meta\s+name="twitter:card"[\s\S]*?\/>/i, `<meta name="twitter:card" content="summary" />`);
  replaceMeta(/<meta\s+name="twitter:image"[\s\S]*?\/>/i, `<meta name="twitter:image" content="${escapeHtmlAttr(seo.imageUrl)}" />`);
  if (seo.matchedArticle) {
    replaceMeta(/<meta\s+property="article:published_time"[\s\S]*?\/>/i, `<meta property="article:published_time" content="${escapeHtmlAttr(seo.matchedArticle.publishedAt)}" />`);
    replaceMeta(/<meta\s+property="article:modified_time"[\s\S]*?\/>/i, `<meta property="article:modified_time" content="${escapeHtmlAttr(seo.matchedArticle.updatedAt)}" />`);
  }

  const jsonLdScripts = seo.jsonLd
    .map(
      (schema) =>
        `<script type="application/ld+json">${safeJsonLdStringify(schema)}</script>`
    )
    .join('\n    ');

  if (/<link\s+rel="canonical"[\s\S]*?\/>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`
    );
  }
  if (/<meta\s+property="og:url"[\s\S]*?\/>/i.test(html)) {
    html = html.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`
    );
  }
  const headExtra = `${/<link\s+rel="canonical"/i.test(html) ? '' : `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />\n    `}${/<meta\s+property="og:url"/i.test(html) ? '' : `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />\n    `}${jsonLdScripts}`;

  html = html.replace('<!--SSR_HEAD_PLACEHOLDER-->', headExtra);

  if (appHtml) {
    // Build-time prerender: real page content inside #root, indexable
    // without JavaScript and hydrated on the client.
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    html = html.replace('<!--SSR_SEO_CONTENT-->', '');
  } else {
    // Fallback for non-prerendered serving: semantic content for non-JS crawlers.
    const noscriptBlock = `<noscript><main><h1>${escapeHtmlAttr(seo.ssrHeading)}</h1><p>${escapeHtmlAttr(seo.ssrSummary)}</p></main></noscript>`;
    html = html.replace('<!--SSR_SEO_CONTENT-->', noscriptBlock);
  }

  return { html, status: seo.status, robots: seo.robots };
}

export function buildSitemapXml(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const paths = getAllPublicPaths();
  const lastModByPath = new Map(BLOG_ARTICLES.map((a) => [a.path, a.updatedAt]));

  const urls = paths
    .map((path) => {
      const loc = `${cleanOrigin}${path === '/' ? '/' : path}`;
      // Only emit <lastmod> when the content data has a real update date;
      // a generated "today" on every URL is a false freshness signal.
      const lastmod = lastModByPath.get(path);
      return `  <url>
    <loc>${escapeHtmlAttr(loc)}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `User-agent: *
Allow: /
Disallow: /api/
Disallow: /results
Disallow: /analysis

Sitemap: ${cleanOrigin}/sitemap.xml
`;
}
