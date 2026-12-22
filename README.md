# VSRTech — site institucional

Site estático em [Astro](https://astro.build). Página única: topo com o logo em 3D, serviços, para quem é, projetos, tecnologias, processo, perguntas frequentes e formulário de orçamento.

O React só entra na cena 3D do topo (`src/components/hero3d/`, com Three.js), carregada depois da página. O resto é HTML estático, com as animações em `src/scripts/motion.ts`.

Idiomas: português em `/`, inglês em `/en/` e espanhol em `/es/`. Todos os textos ficam em `src/i18n/ui.ts`; para mudar uma frase, edite nos três idiomas. Nos títulos, o trecho entre `*asteriscos*` sai em itálico colorido. O seletor PT / EN / ES fica no menu.

Dica: abra `http://localhost:4321/?estatico` para ver a página sem as animações de entrada (útil para tirar prints).

## Comandos

```bash
npm install       # instala dependências
npm run dev       # servidor local em http://localhost:4321
npm run build     # gera o site em dist/
npm run preview   # serve o dist/ localmente
```

## Antes de publicar (pendências)

1. **Domínio**: depois de registrar o `.com.br`, troque `https://vsrtech.com.br` em `astro.config.mjs` e `src/config.ts`.
2. **E-mail de contato**: `contato@vsrtech.com.br` (em `src/config.ts`). Crie a caixa de e-mail assim que o domínio estiver registrado.
3. **Formulário**: crie um formulário em [formspree.io](https://formspree.io) (plano grátis) e cole a URL em `FORM_ENDPOINT` (`src/config.ts`). Enquanto estiver vazio, o envio abre o app de e-mail do visitante com a mensagem preenchida.
4. **Projetos**: edite `src/data/projetos.ts` com nome, cliente, descrição, plataformas e link. Coloque os prints (proporção 16:10, `.webp` ou `.png`) em `public/projetos/` e remova `placeholder: true`.
5. **Imagem de compartilhamento**: `public/og.png`, `og-en.png` e `og-es.png` são prints do topo de cada idioma; gere de novo se mudar o topo do site.

## Indexação no Google (SEO)

Já configurado no site:

- `/robots.txt` libera todos os buscadores e aponta para o sitemap (gerado em `src/pages/robots.txt.ts`).
- `/sitemap.xml` lista as três versões da página (pt, en, es) com `hreflang`, para o Google mostrar o idioma certo a cada visitante (gerado em `src/pages/sitemap.xml.ts`).
- Metadados: título, descrição, URL canônica, `robots` com prévia de imagem grande, Open Graph e Twitter (prévia ao compartilhar no WhatsApp/LinkedIn).
- Dados estruturados schema.org (JSON-LD, em `src/layouts/Base.astro`): empresa (`Organization`) com serviços e e-mail, `WebSite`, `WebPage` e as perguntas frequentes (`FAQPage`), em cada idioma.
- Manifesto e ícones (`public/site.webmanifest`, `icon-192.png`, `icon-512.png`).

Depois de publicar com o domínio:

1. Entre em [Google Search Console](https://search.google.com/search-console) e adicione a propriedade `https://vsrtech.com.br`.
2. Verifique a posse: pelo registro DNS (recomendado) ou pela "Tag HTML", copiando o valor de `content="..."` para `googleVerificacao` em `src/config.ts` e publicando de novo.
3. Em **Sitemaps**, envie `sitemap.xml`.
4. Em **Inspeção de URL**, cole a página inicial e clique em **Solicitar indexação**.
5. Opcional: valide os dados estruturados em [search.google.com/test/rich-results](https://search.google.com/test/rich-results) e crie o Perfil da Empresa no Google.

## Publicação

Qualquer hospedagem estática serve. Na Vercel ou Netlify: importe o repositório, comando de build `npm run build`, pasta `dist`. Depois aponte o domínio `.com.br` (registro.br) para a hospedagem.

## Marca

Arquivos do logo em `marca/`:

| Arquivo | Uso |
|---|---|
| `vsrtech-monograma.svg` | Monograma colorido (vetor) |
| `vsrtech-monograma-branco.svg` / `-contorno.svg` | Versões de uma cor |
| `vsrtech-logo-fundo-escuro.png` / `-fundo-claro.png` | Versão horizontal antiga (monograma + "Tech"); o site usa só o monograma |
| `vsrtech-icone-1024.png` / `-512.png` | Ícone de app e redes sociais |

Cores: esmeralda `#10D98A`, turquesa `#22D3EE`, fundo `#060A09`. Fontes: Geist (títulos e textos) e Instrument Serif itálico (destaques).

As propostas de design e logo geradas durante a criação ficam em `.impeccable/`.
