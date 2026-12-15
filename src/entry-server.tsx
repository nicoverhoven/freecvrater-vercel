import { renderToString } from 'react-dom/server';
import App from './App';

export { getAllPublicPaths } from './shared/seoMeta';
export {
  buildRobotsTxt,
  buildSitemapXml,
  injectRouteSEOIntoHtml,
} from './server/seoServer';

/** Render one public route to static HTML at build time (SSG prerender). */
export function render(url: string): string {
  return renderToString(<App initialPath={url} />);
}
