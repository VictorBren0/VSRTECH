// Textos do site em português (padrão), inglês e espanhol.
// Para mudar uma frase, edite aqui nos três idiomas.
// Nos títulos, o trecho entre *asteriscos* sai em verde.

export const languages = { pt: 'Português', en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';
export const langs = Object.keys(languages) as Lang[];

/** Código para <html lang> e hreflang. */
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es' };
/** Código para og:locale. */
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };

export function getLang(locale?: string): Lang {
  return (langs as string[]).includes(locale ?? '') ? (locale as Lang) : defaultLang;
}

/** Caminho da página inicial de cada idioma: '/', '/en/', '/es/'. */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}

const pt = {
  meta: {
    shareTitle: 'VSRTech · Apps web e mobile sob medida',
    description:
      'VSRTech desenvolve aplicações web e aplicativos iOS e Android sob medida: design de interface, desenvolvimento, publicação nas lojas e suporte.',
    ogAlt: 'Site da VSRTech: apps web e mobile, do primeiro rascunho à loja.',
    ogImage: '/og.png',
    knowsAbout: ['Desenvolvimento web', 'Desenvolvimento de aplicativos', 'Design de interface'],
  },
  a11y: {
    skip: 'Pular para o conteúdo',
    home: 'VSRTech — início',
    mainNav: 'Principal',
    footerNav: 'Rodapé',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    language: 'Idioma',
  },
  nav: {
    services: 'Serviços',
    projects: 'Projetos',
    process: 'Processo',
    faq: 'Dúvidas',
    contact: 'Contato',
    cta: 'Pedir orçamento',
  },
  hero: {
    title: 'Apps web e mobile, *do primeiro rascunho à loja.*',
    lede: 'Desenvolvimento sob medida de aplicações web e aplicativos para iPhone e Android, do design à publicação nas lojas.',
    primary: 'Pedir orçamento',
    secondary: 'Conhecer os serviços',
    trust: ['Orçamento sem compromisso', 'Atendimento direto com quem desenvolve', 'Entregas por etapas'],
  },
  services: {
    title: 'Do navegador *ao bolso do seu cliente.*',
    lede: 'Web e mobile com o mesmo cuidado, do desenho das telas ao suporte depois do lançamento.',
    breakpoints: ['Desktop', 'Tablet', 'Celular'],
    web: {
      title: 'Aplicações web',
      text: 'Sistemas e plataformas que rodam em qualquer navegador e se ajustam a qualquer tela, do monitor ao celular.',
      ticks: [
        'Sistemas internos e painéis administrativos',
        'Plataformas e portais com área de login',
        'Layout responsivo para desktop, tablet e celular',
        'Desenvolvido com React e Next.js',
      ],
    },
    mobile: {
      title: 'Apps para iPhone e Android',
      text: 'Aplicativos que se comportam como app de verdade em cada sistema, seguindo os padrões da Apple no iOS e do Material Design no Android.',
      ticks: [
        'Um projeto para os dois sistemas com React Native, Expo ou Flutter',
        'Nativo com Swift e Kotlin quando o projeto pede',
        'Publicação na App Store e no Google Play',
      ],
    },
    extras: [
      {
        title: 'Design de interface',
        text: 'As telas são desenhadas e aprovadas antes da primeira linha de código.',
        items: ['Fluxos e protótipo das telas', 'Visual alinhado à sua marca', 'Pensado para quem vai usar'],
      },
      {
        title: 'Publicação nas lojas',
        text: 'Do arquivo final ao app disponível para download.',
        items: ['Ícone, capturas e textos da loja', 'Envio para App Store e Google Play', 'Acompanhamento da revisão'],
      },
      {
        title: 'Manutenção e suporte',
        text: 'O lançamento é o começo: o produto continua evoluindo.',
        items: ['Correções e atualizações', 'Ajustes para novas versões de sistema', 'Novas funcionalidades'],
      },
    ],
    /** Serviços descritos nos dados estruturados para o Google. */
    schema: [
      { name: 'Desenvolvimento de aplicações web', description: 'Sistemas internos, painéis administrativos e plataformas com área de login, com React e Next.js.' },
      { name: 'Desenvolvimento de aplicativos iOS e Android', description: 'Apps para iPhone e Android com React Native, Expo, Flutter, Swift e Kotlin.' },
      { name: 'Design de interface (UI/UX)', description: 'Fluxos, protótipos e telas alinhadas à marca, aprovados antes do desenvolvimento.' },
      { name: 'Publicação na App Store e no Google Play', description: 'Preparação, envio e acompanhamento da revisão nas lojas.' },
      { name: 'Manutenção e suporte', description: 'Correções, atualizações e novas funcionalidades depois do lançamento.' },
    ],
  },
  audience: {
    title: 'Para *quem é*',
    lede: 'Negócios de todos os tamanhos que precisam de software feito sob medida, e não de um modelo pronto.',
    items: [
      { title: 'Pequenas empresas', text: 'Um app ou sistema para organizar o atendimento, vender pela internet ou tirar tarefas do papel.' },
      { title: 'Startups', text: 'Do MVP ao produto publicado, com base técnica para evoluir conforme o negócio cresce.' },
      { title: 'Médias e grandes empresas', text: 'Projetos sob medida com acompanhamento próximo e entregas por etapas.' },
    ],
  },
  projects: {
    title: 'Projetos *entregues*',
    lede: 'Apps e sites que desenvolvemos, do primeiro rascunho à publicação.',
    placeholder: 'Print do projeto',
    alt: (name: string) => `Telas do projeto ${name}`,
    platforms: 'Plataformas',
    view: 'Ver site',
    newTab: 'abre em nova aba',
    retired: 'Fora do ar',
  },
  tech: {
    title: 'Tecnologias que usamos no dia a dia',
    lede: 'Ferramentas maduras, escolhidas conforme o que cada projeto precisa.',
  },
  process: {
    title: 'Como um projeto *acontece*',
    lede: 'Cinco etapas, sempre com você por perto. Nada vai para o código sem a sua aprovação.',
    steps: [
      { t: 'Conversa', d: 'Entendemos o negócio, o público e o problema que o app precisa resolver.' },
      { t: 'Proposta', d: 'Escopo, etapas e orçamento sem compromisso, antes de qualquer contrato.' },
      { t: 'Design', d: 'Fluxos e telas desenhados e aprovados por você antes do código.' },
      { t: 'Desenvolvimento', d: 'Entregas por etapas, com versões de teste para acompanhar a evolução.' },
      { t: 'Lançamento', d: 'Publicação na web, na App Store e no Google Play, com suporte depois.' },
    ],
  },
  faq: {
    title: 'Perguntas *frequentes*',
    lede: 'Não achou sua dúvida? Mande no formulário de orçamento.',
    items: [
      { q: 'Quanto custa desenvolver um app ou sistema?', a: 'Depende do escopo: quantidade de telas, funcionalidades e plataformas. Depois de uma conversa sobre o projeto, você recebe um orçamento sem compromisso.' },
      { q: 'Quanto tempo leva?', a: 'Varia conforme o tamanho do projeto. O prazo é definido no planejamento, e as entregas acontecem por etapas para você acompanhar a evolução de perto.' },
      { q: 'O app funciona no iPhone e no Android?', a: 'Sim. Com React Native, Expo ou Flutter um mesmo projeto atende iOS e Android. Quando o projeto pede, o desenvolvimento é nativo com Swift e Kotlin.' },
      { q: 'Preciso ter o design das telas pronto?', a: 'Não. O design de interface faz parte do serviço: fluxos, protótipo das telas e visual alinhado à sua marca, aprovados antes do desenvolvimento.' },
      { q: 'Vocês publicam o app nas lojas?', a: 'Sim. A preparação e o envio para a App Store e o Google Play fazem parte do serviço, com acompanhamento da revisão até o app ficar disponível.' },
      { q: 'E depois do lançamento?', a: 'Há manutenção e suporte: correções, atualizações para novas versões do sistema e novas funcionalidades conforme o negócio cresce.' },
      { q: 'Com quem eu falo durante o projeto?', a: 'Direto com quem desenvolve, sem intermediários. Isso deixa as decisões mais rápidas e as dúvidas resolvidas por quem conhece o código.' },
    ],
  },
  quote: {
    title: 'Conte sobre *o seu projeto*',
    lede: 'Preencha em poucos minutos. Quem lê o seu pedido é quem vai desenvolver, e a resposta chega por e-mail com os próximos passos.',
    nextTitle: 'Depois de enviar',
    next: [
      'Seu pedido é lido por quem vai desenvolver.',
      'A resposta chega por e-mail, com perguntas ou um convite para conversar.',
      'Você recebe a proposta com escopo, etapas e orçamento.',
    ],
    direct: 'Prefere escrever direto?',
    optional: '(opcional)',
    name: { label: 'Nome', placeholder: 'Seu nome', error: 'Informe o seu nome.' },
    email: { label: 'E-mail', placeholder: 'voce@empresa.com.br', error: 'Informe um e-mail válido, por exemplo nome@empresa.com.br.' },
    phone: { label: 'WhatsApp', placeholder: '(11) 90000-0000' },
    company: { label: 'Empresa', placeholder: 'Nome da empresa' },
    type: {
      label: 'Tipo de projeto',
      options: ['Aplicação web', 'App mobile', 'Web e mobile', 'Ainda não sei'],
      error: 'Escolha uma opção. Se ainda não sabe, marque “Ainda não sei”.',
    },
    about: {
      label: 'Sobre o projeto',
      placeholder: 'O que você quer construir, para quem e qual problema precisa resolver.',
      error: 'Conte um pouco mais (pelo menos 20 caracteres).',
    },
    submit: 'Enviar pedido de orçamento',
    /** Mensagens usadas pelo script do formulário. */
    script: {
      review: 'Revise os campos destacados.',
      notConfigured: 'O envio do formulário ainda não foi configurado.',
      mailOpened: 'Abrimos o seu app de e-mail com a mensagem pronta. É só enviar.',
      sending: 'Enviando…',
      sent: 'Pedido enviado! Você vai receber a resposta no e-mail informado.',
      failed: 'Não foi possível enviar agora. Tente de novo em alguns minutos.',
      orWrite: 'Ou escreva para',
      subject: 'Pedido de orçamento',
      fields: { nome: 'Nome', email: 'E-mail', whatsapp: 'WhatsApp', empresa: 'Empresa', tipo: 'Tipo de projeto' },
    },
  },
  footer: {
    tagline: 'Apps web e mobile sob medida.',
    rights: 'Todos os direitos reservados.',
  },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    shareTitle: 'VSRTech · Custom web and mobile apps',
    description:
      'VSRTech builds custom web applications and iOS and Android apps: interface design, development, App Store and Google Play publishing, and support.',
    ogAlt: 'VSRTech website: web and mobile apps, from first sketch to the app store.',
    ogImage: '/og-en.png',
    knowsAbout: ['Web development', 'Mobile app development', 'Interface design'],
  },
  a11y: {
    skip: 'Skip to content',
    home: 'VSRTech — home',
    mainNav: 'Main',
    footerNav: 'Footer',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  nav: {
    services: 'Services',
    projects: 'Projects',
    process: 'Process',
    faq: 'FAQ',
    contact: 'Contact',
    cta: 'Get a quote',
  },
  hero: {
    title: 'Web and mobile apps, *from first sketch to the app store.*',
    lede: 'Custom web applications and iPhone and Android apps, from design to release on the App Store and Google Play.',
    primary: 'Get a quote',
    secondary: 'See our services',
    trust: ['No-obligation quote', 'Talk directly to the developer', 'Delivered in stages'],
  },
  services: {
    title: "From the browser *to your customer's pocket.*",
    lede: 'Web and mobile with the same care, from screen design to support after launch.',
    breakpoints: ['Desktop', 'Tablet', 'Phone'],
    web: {
      title: 'Web applications',
      text: 'Systems and platforms that run in any browser and adapt to any screen, from desktop monitor to phone.',
      ticks: [
        'Internal tools and admin dashboards',
        'Platforms and portals with user login',
        'Responsive layout for desktop, tablet and phone',
        'Built with React and Next.js',
      ],
    },
    mobile: {
      title: 'Apps for iPhone and Android',
      text: "Apps that feel truly native on each platform, following Apple's guidelines on iOS and Material Design on Android.",
      ticks: [
        'One codebase for both platforms with React Native, Expo or Flutter',
        'Native with Swift and Kotlin when the project calls for it',
        'Publishing on the App Store and Google Play',
      ],
    },
    extras: [
      {
        title: 'Interface design',
        text: 'Screens are designed and approved before the first line of code.',
        items: ['User flows and screen prototypes', 'Visuals aligned with your brand', 'Designed for the people who will use it'],
      },
      {
        title: 'App store publishing',
        text: 'From the final build to an app ready to download.',
        items: ['Icon, screenshots and store listing copy', 'Submission to the App Store and Google Play', 'Follow-up through app review'],
      },
      {
        title: 'Maintenance and support',
        text: 'Launch is just the beginning: the product keeps evolving.',
        items: ['Fixes and updates', 'Updates for new OS versions', 'New features'],
      },
    ],
    schema: [
      { name: 'Web application development', description: 'Internal tools, admin dashboards and platforms with user login, built with React and Next.js.' },
      { name: 'iOS and Android app development', description: 'iPhone and Android apps with React Native, Expo, Flutter, Swift and Kotlin.' },
      { name: 'Interface design (UI/UX)', description: 'Flows, prototypes and on-brand screens, approved before development.' },
      { name: 'App Store and Google Play publishing', description: 'Preparation, submission and follow-up through store review.' },
      { name: 'Maintenance and support', description: 'Fixes, updates and new features after launch.' },
    ],
  },
  audience: {
    title: "Who *it's for*",
    lede: 'Businesses of every size that need software built for them, not an off-the-shelf template.',
    items: [
      { title: 'Small businesses', text: 'An app or system to organize customer service, sell online or move tasks off paper.' },
      { title: 'Startups', text: 'From MVP to a published product, on a technical foundation that grows with the business.' },
      { title: 'Mid-size and large companies', text: 'Custom projects with close follow-up and delivery in stages.' },
    ],
  },
  projects: {
    title: 'Delivered *projects*',
    lede: 'Apps and websites we built, from first sketch to release.',
    placeholder: 'Project screenshot',
    alt: (name: string) => `Screenshots of ${name}`,
    platforms: 'Platforms',
    view: 'Visit website',
    newTab: 'opens in a new tab',
    retired: 'No longer available',
  },
  tech: {
    title: 'Technologies we use every day',
    lede: 'Mature tools, chosen for what each project needs.',
  },
  process: {
    title: 'How a project *works*',
    lede: 'Five stages, with you close by the whole way. Nothing goes into code without your approval.',
    steps: [
      { t: 'Conversation', d: 'We get to know the business, the audience and the problem the app needs to solve.' },
      { t: 'Proposal', d: 'Scope, stages and a no-obligation quote, before any contract.' },
      { t: 'Design', d: 'Flows and screens designed and approved by you before any code.' },
      { t: 'Development', d: 'Delivered in stages, with test builds so you can follow progress.' },
      { t: 'Launch', d: 'Release on the web, the App Store and Google Play, with support afterwards.' },
    ],
  },
  faq: {
    title: 'Frequently asked *questions*',
    lede: "Didn't find your question? Send it through the quote form.",
    items: [
      { q: 'How much does it cost to build an app or system?', a: 'It depends on the scope: number of screens, features and platforms. After a conversation about the project, you get a no-obligation quote.' },
      { q: 'How long does it take?', a: 'It depends on the size of the project. The timeline is set during planning, and work is delivered in stages so you can follow progress closely.' },
      { q: 'Does the app work on iPhone and Android?', a: 'Yes. With React Native, Expo or Flutter, one project covers both iOS and Android. When the project calls for it, development is native with Swift and Kotlin.' },
      { q: 'Do I need the screen designs ready?', a: 'No. Interface design is part of the service: flows, screen prototypes and visuals aligned with your brand, approved before development.' },
      { q: 'Do you publish the app to the stores?', a: 'Yes. Preparing and submitting to the App Store and Google Play is part of the service, with follow-up through review until the app is live.' },
      { q: 'What happens after launch?', a: 'There is maintenance and support: fixes, updates for new OS versions and new features as the business grows.' },
      { q: 'Who do I talk to during the project?', a: 'Directly with the developer, no middlemen. Decisions move faster and questions are answered by someone who knows the code.' },
    ],
  },
  quote: {
    title: 'Tell us about *your project*',
    lede: 'It takes a few minutes. Your request is read by the person who will build it, and the reply arrives by email with next steps.',
    nextTitle: 'After you send it',
    next: [
      'Your request is read by the person who will build it.',
      'The reply arrives by email, with questions or an invitation to talk.',
      'You receive a proposal with scope, stages and a quote.',
    ],
    direct: 'Prefer to write directly?',
    optional: '(optional)',
    name: { label: 'Name', placeholder: 'Your name', error: 'Please enter your name.' },
    email: { label: 'Email', placeholder: 'you@company.com', error: 'Enter a valid email, for example name@company.com.' },
    phone: { label: 'WhatsApp', placeholder: '+1 555 123 4567' },
    company: { label: 'Company', placeholder: 'Company name' },
    type: {
      label: 'Project type',
      options: ['Web application', 'Mobile app', 'Web and mobile', 'Not sure yet'],
      error: 'Choose an option. If you are not sure, pick “Not sure yet”.',
    },
    about: {
      label: 'About the project',
      placeholder: 'What you want to build, who it is for and what problem it needs to solve.',
      error: 'Tell us a bit more (at least 20 characters).',
    },
    submit: 'Send quote request',
    script: {
      review: 'Please check the highlighted fields.',
      notConfigured: 'The form has not been set up yet.',
      mailOpened: 'We opened your email app with the message ready. Just hit send.',
      sending: 'Sending…',
      sent: 'Request sent! You will get a reply at the email you provided.',
      failed: 'Could not send right now. Please try again in a few minutes.',
      orWrite: 'Or write to',
      subject: 'Quote request',
      fields: { nome: 'Name', email: 'Email', whatsapp: 'WhatsApp', empresa: 'Company', tipo: 'Project type' },
    },
  },
  footer: {
    tagline: 'Custom web and mobile apps.',
    rights: 'All rights reserved.',
  },
};

const es: Dict = {
  meta: {
    shareTitle: 'VSRTech · Apps web y móviles a medida',
    description:
      'VSRTech desarrolla aplicaciones web y apps iOS y Android a medida: diseño de interfaz, desarrollo, publicación en App Store y Google Play, y soporte.',
    ogAlt: 'Sitio de VSRTech: apps web y móviles, del primer boceto a la tienda.',
    ogImage: '/og-es.png',
    knowsAbout: ['Desarrollo web', 'Desarrollo de apps móviles', 'Diseño de interfaz'],
  },
  a11y: {
    skip: 'Saltar al contenido',
    home: 'VSRTech — inicio',
    mainNav: 'Principal',
    footerNav: 'Pie de página',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
  },
  nav: {
    services: 'Servicios',
    projects: 'Proyectos',
    process: 'Proceso',
    faq: 'Preguntas',
    contact: 'Contacto',
    cta: 'Pedir presupuesto',
  },
  hero: {
    title: 'Apps web y móviles, *del primer boceto a la tienda.*',
    lede: 'Desarrollo a medida de aplicaciones web y apps para iPhone y Android, del diseño a la publicación en las tiendas.',
    primary: 'Pedir presupuesto',
    secondary: 'Ver los servicios',
    trust: ['Presupuesto sin compromiso', 'Trato directo con quien desarrolla', 'Entregas por etapas'],
  },
  services: {
    title: 'Del navegador *al bolsillo de tu cliente.*',
    lede: 'Web y móvil con el mismo cuidado, del diseño de las pantallas al soporte después del lanzamiento.',
    breakpoints: ['Escritorio', 'Tableta', 'Celular'],
    web: {
      title: 'Aplicaciones web',
      text: 'Sistemas y plataformas que funcionan en cualquier navegador y se adaptan a cualquier pantalla, del monitor al celular.',
      ticks: [
        'Sistemas internos y paneles administrativos',
        'Plataformas y portales con inicio de sesión',
        'Diseño responsivo para escritorio, tableta y celular',
        'Desarrollado con React y Next.js',
      ],
    },
    mobile: {
      title: 'Apps para iPhone y Android',
      text: 'Aplicaciones que se comportan como apps de verdad en cada sistema, siguiendo los estándares de Apple en iOS y de Material Design en Android.',
      ticks: [
        'Un proyecto para ambos sistemas con React Native, Expo o Flutter',
        'Nativo con Swift y Kotlin cuando el proyecto lo requiere',
        'Publicación en App Store y Google Play',
      ],
    },
    extras: [
      {
        title: 'Diseño de interfaz',
        text: 'Las pantallas se diseñan y aprueban antes de la primera línea de código.',
        items: ['Flujos y prototipo de las pantallas', 'Visual alineado con tu marca', 'Pensado para quien lo va a usar'],
      },
      {
        title: 'Publicación en las tiendas',
        text: 'Del archivo final a la app disponible para descargar.',
        items: ['Ícono, capturas y textos de la tienda', 'Envío a App Store y Google Play', 'Seguimiento de la revisión'],
      },
      {
        title: 'Mantenimiento y soporte',
        text: 'El lanzamiento es solo el comienzo: el producto sigue evolucionando.',
        items: ['Correcciones y actualizaciones', 'Ajustes para nuevas versiones del sistema', 'Nuevas funcionalidades'],
      },
    ],
    schema: [
      { name: 'Desarrollo de aplicaciones web', description: 'Sistemas internos, paneles administrativos y plataformas con inicio de sesión, con React y Next.js.' },
      { name: 'Desarrollo de apps iOS y Android', description: 'Apps para iPhone y Android con React Native, Expo, Flutter, Swift y Kotlin.' },
      { name: 'Diseño de interfaz (UI/UX)', description: 'Flujos, prototipos y pantallas alineadas con la marca, aprobados antes del desarrollo.' },
      { name: 'Publicación en App Store y Google Play', description: 'Preparación, envío y seguimiento de la revisión en las tiendas.' },
      { name: 'Mantenimiento y soporte', description: 'Correcciones, actualizaciones y nuevas funcionalidades después del lanzamiento.' },
    ],
  },
  audience: {
    title: 'Para *quién es*',
    lede: 'Negocios de todos los tamaños que necesitan software hecho a medida, y no una plantilla genérica.',
    items: [
      { title: 'Pequeñas empresas', text: 'Una app o sistema para organizar la atención, vender por internet o dejar atrás el papel.' },
      { title: 'Startups', text: 'Del MVP al producto publicado, con una base técnica que evoluciona a medida que crece el negocio.' },
      { title: 'Medianas y grandes empresas', text: 'Proyectos a medida con acompañamiento cercano y entregas por etapas.' },
    ],
  },
  projects: {
    title: 'Proyectos *entregados*',
    lede: 'Apps y sitios que desarrollamos, del primer boceto a la publicación.',
    placeholder: 'Captura del proyecto',
    alt: (name: string) => `Pantallas del proyecto ${name}`,
    platforms: 'Plataformas',
    view: 'Ver sitio',
    newTab: 'se abre en una pestaña nueva',
    retired: 'Fuera de línea',
  },
  tech: {
    title: 'Tecnologías que usamos a diario',
    lede: 'Herramientas maduras, elegidas según lo que necesita cada proyecto.',
  },
  process: {
    title: 'Cómo funciona *un proyecto*',
    lede: 'Cinco etapas, siempre contigo cerca. Nada pasa al código sin tu aprobación.',
    steps: [
      { t: 'Conversación', d: 'Entendemos el negocio, el público y el problema que la app debe resolver.' },
      { t: 'Propuesta', d: 'Alcance, etapas y presupuesto sin compromiso, antes de cualquier contrato.' },
      { t: 'Diseño', d: 'Flujos y pantallas diseñados y aprobados por ti antes del código.' },
      { t: 'Desarrollo', d: 'Entregas por etapas, con versiones de prueba para seguir la evolución.' },
      { t: 'Lanzamiento', d: 'Publicación en la web, en App Store y en Google Play, con soporte después.' },
    ],
  },
  faq: {
    title: 'Preguntas *frecuentes*',
    lede: '¿No encontraste tu pregunta? Envíala en el formulario de presupuesto.',
    items: [
      { q: '¿Cuánto cuesta desarrollar una app o sistema?', a: 'Depende del alcance: cantidad de pantallas, funcionalidades y plataformas. Después de una conversación sobre el proyecto, recibes un presupuesto sin compromiso.' },
      { q: '¿Cuánto tiempo toma?', a: 'Varía según el tamaño del proyecto. El plazo se define en la planificación, y las entregas se hacen por etapas para que sigas la evolución de cerca.' },
      { q: '¿La app funciona en iPhone y Android?', a: 'Sí. Con React Native, Expo o Flutter un mismo proyecto cubre iOS y Android. Cuando el proyecto lo requiere, el desarrollo es nativo con Swift y Kotlin.' },
      { q: '¿Necesito tener listo el diseño de las pantallas?', a: 'No. El diseño de interfaz es parte del servicio: flujos, prototipo de las pantallas y un visual alineado con tu marca, aprobados antes del desarrollo.' },
      { q: '¿Publican la app en las tiendas?', a: 'Sí. La preparación y el envío a App Store y Google Play son parte del servicio, con seguimiento de la revisión hasta que la app esté disponible.' },
      { q: '¿Y después del lanzamiento?', a: 'Hay mantenimiento y soporte: correcciones, actualizaciones para nuevas versiones del sistema y nuevas funcionalidades a medida que el negocio crece.' },
      { q: '¿Con quién hablo durante el proyecto?', a: 'Directamente con quien desarrolla, sin intermediarios. Así las decisiones son más rápidas y las dudas las resuelve quien conoce el código.' },
    ],
  },
  quote: {
    title: 'Cuéntanos sobre *tu proyecto*',
    lede: 'Completarlo toma pocos minutos. Tu solicitud la lee quien va a desarrollar, y la respuesta llega por correo con los próximos pasos.',
    nextTitle: 'Después de enviar',
    next: [
      'Tu solicitud la lee quien va a desarrollar.',
      'La respuesta llega por correo, con preguntas o una invitación a conversar.',
      'Recibes la propuesta con alcance, etapas y presupuesto.',
    ],
    direct: '¿Prefieres escribir directamente?',
    optional: '(opcional)',
    name: { label: 'Nombre', placeholder: 'Tu nombre', error: 'Ingresa tu nombre.' },
    email: { label: 'Correo electrónico', placeholder: 'tu@empresa.com', error: 'Ingresa un correo válido, por ejemplo nombre@empresa.com.' },
    phone: { label: 'WhatsApp', placeholder: '+34 600 000 000' },
    company: { label: 'Empresa', placeholder: 'Nombre de la empresa' },
    type: {
      label: 'Tipo de proyecto',
      options: ['Aplicación web', 'App móvil', 'Web y móvil', 'Aún no lo sé'],
      error: 'Elige una opción. Si aún no lo sabes, marca “Aún no lo sé”.',
    },
    about: {
      label: 'Sobre el proyecto',
      placeholder: 'Qué quieres construir, para quién y qué problema necesita resolver.',
      error: 'Cuéntanos un poco más (al menos 20 caracteres).',
    },
    submit: 'Enviar solicitud de presupuesto',
    script: {
      review: 'Revisa los campos marcados.',
      notConfigured: 'El envío del formulario aún no está configurado.',
      mailOpened: 'Abrimos tu app de correo con el mensaje listo. Solo tienes que enviarlo.',
      sending: 'Enviando…',
      sent: '¡Solicitud enviada! Recibirás la respuesta en el correo indicado.',
      failed: 'No fue posible enviar ahora. Inténtalo de nuevo en unos minutos.',
      orWrite: 'O escribe a',
      subject: 'Solicitud de presupuesto',
      fields: { nome: 'Nombre', email: 'Correo', whatsapp: 'WhatsApp', empresa: 'Empresa', tipo: 'Tipo de proyecto' },
    },
  },
  footer: {
    tagline: 'Apps web y móviles a medida.',
    rights: 'Todos los derechos reservados.',
  },
};

export const ui: Record<Lang, Dict> = { pt, en, es };

/** Uso nos componentes: `const { t, lang } = useT(Astro);` */
export function useT(astro: { currentLocale?: string }) {
  const lang = getLang(astro.currentLocale);
  return { t: ui[lang], lang };
}

/** Título com destaque: troca *trecho* por <em>trecho</em>. */
export function rich(text: string): string {
  const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return safe.replace(/\*(.+?)\*/g, '<em>$1</em>');
}
