import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// TODO: trocar pelo domínio definitivo quando o .com.br for registrado
export default defineConfig({
  site: 'https://vsrtech.com.br',
  // React só entra na cena 3D do topo; o resto do site é HTML estático.
  integrations: [react()],
  i18n: {
    // Português em /, inglês em /en/ e espanhol em /es/
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
