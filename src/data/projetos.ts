// Projetos mostrados no site, na ordem em que aparecem.
// As capas ficam em /public/projetos/ (proporção 16:10, .webp) e usam só telas reais.

import type { Lang } from '../i18n/ui';

export type Plataforma = 'Web' | 'iOS' | 'Android';

export interface Projeto {
  nome: string;
  /** Tipo de produto, em uma expressão curta. */
  categoria: Record<Lang, string>;
  /** Descrição em português, inglês e espanhol. */
  descricao: Record<Lang, string>;
  plataformas: Plataforma[];
  /** Sem imagem, o card mostra molduras genéricas das plataformas. */
  imagem?: string;
  /** Só links que funcionam. `site` mostra o texto "Ver site" traduzido. */
  links?: { tipo: 'App Store' | 'Google Play' | 'site'; url: string }[];
  /** Produto que já saiu do ar. */
  encerrado?: boolean;
}

export const projetos: Projeto[] = [
  {
    nome: 'Atos Bank',
    categoria: {
      pt: 'Gestão de despesas corporativas',
      en: 'Corporate expense management',
      es: 'Gestión de gastos corporativos',
    },
    descricao: {
      pt: 'App da Atos Capital para pedir reembolsos e adiantamentos, aprovar despesas e compras com um deslizar e escanear cheques pela câmera.',
      en: 'Atos Capital’s app for requesting reimbursements and advances, approving expenses and purchases with a swipe, and scanning checks with the camera.',
      es: 'App de Atos Capital para pedir reembolsos y anticipos, aprobar gastos y compras con un deslizamiento y escanear cheques con la cámara.',
    },
    plataformas: ['iOS', 'Android'],
    imagem: '/projetos/atos-bank.webp',
    links: [
      { tipo: 'App Store', url: 'https://apps.apple.com/br/app/id6842094197' },
      { tipo: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.atosbank' },
    ],
  },
  {
    nome: 'ShinoKai',
    categoria: {
      pt: 'Animes e recompensas',
      en: 'Anime and rewards',
      es: 'Anime y recompensas',
    },
    descricao: {
      pt: 'App de animes com comentários por episódio, baús de recompensas e conquistas por temporada. Também tem versão para TV.',
      en: 'Anime app with comments on each episode, reward chests and seasonal achievements. It also has a TV version.',
      es: 'App de anime con comentarios por episodio, cofres de recompensas y logros por temporada. También tiene versión para TV.',
    },
    plataformas: ['Android'],
    imagem: '/projetos/shinokai.webp',
    links: [
      { tipo: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.shinokai.app' },
    ],
  },
  {
    nome: 'EletroMais',
    categoria: {
      pt: 'Assistência técnica em Aracaju',
      en: 'Appliance repair in Aracaju, Brazil',
      es: 'Servicio técnico en Aracaju, Brasil',
    },
    descricao: {
      pt: 'Site da assistência técnica de eletrodomésticos, com serviços, marcas atendidas, localização, pedido de orçamento e acesso à loja de peças.',
      en: 'Website for an appliance repair shop, with services, supported brands, location, quote requests and a link to its parts store.',
      es: 'Sitio de un servicio técnico de electrodomésticos, con servicios, marcas atendidas, ubicación, pedido de presupuesto y acceso a la tienda de repuestos.',
    },
    plataformas: ['Web'],
    imagem: '/projetos/eletromais.webp',
    links: [{ tipo: 'site', url: 'https://www.eletromaisaju.com.br/' }],
  },
  {
    nome: 'Spoth',
    categoria: {
      pt: 'Rede social por localização',
      en: 'Location-based social network',
      es: 'Red social por ubicación',
    },
    descricao: {
      pt: 'Rede social em que cada foto fica presa a um ponto do mapa, aparece para quem está por perto e expira em 24 horas, uma semana ou um mês.',
      en: 'Social network where each photo is pinned to a spot on the map, shows up for people nearby and expires in 24 hours, a week or a month.',
      es: 'Red social en la que cada foto queda fijada a un punto del mapa, aparece para quien está cerca y expira en 24 horas, una semana o un mes.',
    },
    plataformas: ['iOS', 'Android'],
    imagem: '/projetos/spoth.webp',
    encerrado: true,
  },
];
