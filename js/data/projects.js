/**
 * Portfolio projects.
 *
 *  - category: 'personal' or 'course' (used by the filter)
 *  - tag:      short badge on the card (optional)
 *  - details:  URL of the project's own page (optional; shown as the main link)
 *  - live:     URL of the live site (optional)
 */
export const projects = [
  {
    category: 'personal',
    name: '.ei',
    desc: {
      pt: 'Acompanha os pontos de programas de fidelidade e avisa quando eles atrasam.',
      en: 'Tracks loyalty-program points and warns you when they are late.',
    },
    items: {
      pt: [
        'API em ASP.NET Core e app Android em .NET MAUI',
        'JWT com refresh token, login com Google e push via Firebase',
        'Docker Compose, Caddy, Serilog/Seq e deploy com GitHub Actions',
      ],
      en: [
        'ASP.NET Core API and Android app in .NET MAUI',
        'JWT with refresh tokens, Google sign-in and Firebase push',
        'Docker Compose, Caddy, Serilog/Seq and GitHub Actions deployment',
      ],
    },
    stack: ['ASP.NET Core', '.NET MAUI', 'PostgreSQL', 'Firebase'],
    code: 'https://github.com/JoaoLubaw/.ei',
    details: '/projetos/pontuei/',
  },
  {
    category: 'personal',
    name: 'PromoFilterBot',
    desc: {
      pt: 'Bot de Telegram: você cadastra o produto e o preço máximo, e recebe no privado as ofertas que combinam.',
      en: 'Telegram bot: set a product and a max price, and get the matching deals in private.',
    },
    items: {
      pt: [
        'Worker Service em .NET 10 que lê canais de promoção e extrai preço, loja e cupom',
        'Índice invertido em memória, fila interna e limite de envio do Telegram',
        'Testes com xUnit e deploy em VM via GitHub Actions',
      ],
      en: [
        '.NET 10 Worker Service that reads deal channels and extracts price, store and coupon',
        'In-memory inverted index, internal queue and Telegram rate limiting',
        'xUnit tests and VM deployment through GitHub Actions',
      ],
    },
    stack: ['.NET 10', 'EF Core', 'PostgreSQL', 'xUnit', 'Docker'],
    code: 'https://github.com/JoaoLubaw/promoFilterBot',
  },
  {
    category: 'personal',
    name: 'Poupatempo DB',
    desc: {
      pt: 'Modelagem do banco de dados de um sistema de agendamento de serviços públicos.',
      en: 'Database design for a public-services scheduling system.',
    },
    items: {
      pt: [
        '23 tabelas em PostgreSQL, com diagrama entidade-relacionamento',
        'Funções, triggers e views em PL/pgSQL para as regras de agendamento',
        'Ambiente com Docker Compose e resumo expandido acadêmico',
      ],
      en: [
        '23 PostgreSQL tables with an entity-relationship diagram',
        'PL/pgSQL functions, triggers and views for scheduling rules',
        'Docker Compose environment and an academic extended abstract',
      ],
    },
    stack: ['PostgreSQL', 'PL/pgSQL', 'Docker'],
    code: 'https://github.com/JoaoLubaw/Poupatempo',
  },
  {
    category: 'course',
    tag: { pt: 'Curso EBAC', en: 'EBAC course' },
    name: 'Buuret',
    desc: {
      pt: 'Rede social no estilo do Twitter, com timeline, mídia e mensagens anônimas.',
      en: 'Twitter-like social network with timeline, media and anonymous messages.',
    },
    items: {
      pt: [
        'Back-end em Django REST Framework',
        'Front-end em React e TypeScript',
        'Cadastro, login, curtidas e comentários',
      ],
      en: [
        'Django REST Framework back end',
        'React and TypeScript front end',
        'Sign-up, login, likes and comments',
      ],
    },
    stack: ['Django REST', 'React', 'TypeScript'],
    code: 'https://github.com/JoaoLubaw/Buuret',
    live: 'https://buuret.vercel.app/login',
  },
  {
    category: 'course',
    tag: { pt: 'Curso EBAC', en: 'EBAC course' },
    name: 'BookStore',
    desc: {
      pt: 'API de livraria com produtos, categorias e pedidos.',
      en: 'Bookstore API with products, categories and orders.',
    },
    items: {
      pt: [
        'ViewSets, serializers, paginação e autenticação por token',
        'Ambiente com Docker Compose e CI com GitHub Actions',
        'Configuração de deploy em nuvem',
      ],
      en: [
        'ViewSets, serializers, pagination and token authentication',
        'Docker Compose environment and CI with GitHub Actions',
        'Cloud deployment setup',
      ],
    },
    stack: ['Python', 'Django REST', 'Docker', 'GitHub Actions'],
    code: 'https://github.com/JoaoLubaw/BookStore',
  },
  {
    category: 'course',
    tag: { pt: 'Curso EBAC', en: 'EBAC course' },
    name: 'Efood',
    desc: {
      pt: 'Site de delivery de restaurantes, com cardápio, carrinho e checkout.',
      en: 'Restaurant delivery site with menu, cart and checkout.',
    },
    items: {
      pt: [
        'React com TypeScript e styled-components',
        'Carrinho com Redux Toolkit',
        'Checkout com formulários validados (Formik e Yup)',
      ],
      en: [
        'React with TypeScript and styled-components',
        'Cart with Redux Toolkit',
        'Checkout with validated forms (Formik and Yup)',
      ],
    },
    stack: ['React', 'TypeScript', 'Redux Toolkit'],
    code: 'https://github.com/JoaoLubaw/efood',
  },
];
