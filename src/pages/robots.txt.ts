import type { APIRoute } from 'astro';
import { SITE } from '../config';

// Gera /robots.txt com o endereço do sitemap a partir do domínio em src/config.ts.
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', SITE.url).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
