// Configurações do site — revise antes de publicar.

export const SITE = {
  nome: 'VSRTech',
  // TODO: trocar pelo domínio definitivo quando o .com.br for registrado
  url: 'https://vsrtech.com.br',
  email: 'contato@vsrtech.com.br',
  // Textos (descrição, títulos de compartilhamento etc.) ficam em src/i18n/ui.ts, nos três idiomas.
  /**
   * Código de verificação do Google Search Console (opcional).
   * Em search.google.com/search-console → Adicionar propriedade → "Tag HTML",
   * copie só o valor de content="..." e cole aqui.
   */
  googleVerificacao: '',
};


/**
 * Endpoint que recebe o formulário de orçamento e encaminha por e-mail.
 * Sugestão: crie um formulário grátis em https://formspree.io e cole a URL aqui
 * (ex.: 'https://formspree.io/f/abcdwxyz').
 * Enquanto estiver vazio, o formulário abre o app de e-mail do visitante
 * com a mensagem já preenchida para SITE.email.
 */
export const FORM_ENDPOINT = '';
