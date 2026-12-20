import { defineConfig } from 'astro/config';

// TODO: trocar pelo domínio definitivo quando o .com.br for registrado
export default defineConfig({
  site: 'https://vsrtech.com.br',
  i18n: {
    // Português em /, inglês em /en/ e espanhol em /es/
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
