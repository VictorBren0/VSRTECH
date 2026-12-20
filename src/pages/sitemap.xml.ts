import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { langs, htmlLang, homePath, defaultLang } from '../i18n/ui';

// Gera /sitemap.xml com as três versões da página inicial (pt, en, es),
// cada uma apontando para as outras (hreflang), como o Google recomenda.
export const GET: APIRoute = () => {
  const hoje = new Date().toISOString().slice(0, 10);
  const abs = (p: string) => new URL(p, SITE.url).href;
  const alternates = [
    ...langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${htmlLang[l]}" href="${abs(homePath(l))}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(homePath(defaultLang))}"/>`,
  ].join('\n');
  const urls = langs
    .map(
      (l) =>
        `  <url>\n    <loc>${abs(homePath(l))}</loc>\n    <lastmod>${hoje}</lastmod>\n${alternates}\n  </url>`
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
