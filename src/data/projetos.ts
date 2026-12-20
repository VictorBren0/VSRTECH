// TODO: substitua pelos seus projetos reais.
// Coloque os prints em /public/projetos/ e aponte o campo `imagem` para eles.
// Enquanto `placeholder` for true, o card mostra uma moldura genérica.

import type { Lang } from '../i18n/ui';

export type Plataforma = 'Web' | 'iOS' | 'Android';

export interface Projeto {
  nome: string;
  cliente: string;
  /** Descrição em português, inglês e espanhol. */
  descricao: Record<Lang, string>;
  plataformas: Plataforma[];
  imagem?: string; // ex.: '/projetos/app-agenda.webp' (proporção 16:10)
  link?: string;
  placeholder?: boolean;
}

export const projetos: Projeto[] = [
  {
    nome: '[Nome do projeto]',
    cliente: '[Cliente]',
    descricao: {
      pt: '[Uma ou duas frases: o problema do cliente e o que o app resolveu.]',
      en: '[One or two sentences: the client’s problem and what the app solved.]',
      es: '[Una o dos frases: el problema del cliente y lo que resolvió la app.]',
    },
    plataformas: ['iOS', 'Android'],
    placeholder: true,
  },
  {
    nome: '[Nome do projeto]',
    cliente: '[Cliente]',
    descricao: {
      pt: '[Uma ou duas frases: o problema do cliente e o que o sistema resolveu.]',
      en: '[One or two sentences: the client’s problem and what the system solved.]',
      es: '[Una o dos frases: el problema del cliente y lo que resolvió el sistema.]',
    },
    plataformas: ['Web'],
    placeholder: true,
  },
  {
    nome: '[Nome do projeto]',
    cliente: '[Cliente]',
    descricao: {
      pt: '[Uma ou duas frases: o problema do cliente e o que foi entregue.]',
      en: '[One or two sentences: the client’s problem and what was delivered.]',
      es: '[Una o dos frases: el problema del cliente y lo que se entregó.]',
    },
    plataformas: ['Web', 'iOS', 'Android'],
    placeholder: true,
  },
];
