/** Work experience and education. Every visible string has a pt and an en version. */

/** Jobs, newest first. */
export const jobs = [
  {
    when: { pt: 'jan/2026 – hoje', en: 'Jan 2026 – now' },
    role: {
      pt: 'Pesquisador de Inovação Trainee – Desenvolvedor Back-end',
      en: 'Innovation Researcher Trainee – Back-end Developer',
    },
    org: {
      pt: 'Centro de Pesquisas Avançadas Wernher von Braun · Campinas',
      en: 'Wernher von Braun Center for Advanced Research · Campinas',
    },
    items: {
      pt: [
        'Projetei e implementei um microsserviço .NET que sincroniza duas plataformas via Kafka, com retry, DLQ, idempotência e reconciliação de dados',
        'Implementei login via SSO com OAuth2 + PKCE (Keycloak)',
        'Integrações por API e webhooks com serviços externos e melhorias no app de operação em Angular/Ionic',
        'Visitas técnicas, implantação de pilotos em clientes, revisão de código e documentação',
      ],
      en: [
        'Designed and built a .NET microservice that syncs two platforms through Kafka, with retries, DLQ, idempotency and data reconciliation',
        'Implemented SSO login with OAuth2 + PKCE (Keycloak)',
        'API and webhook integrations with external services, and improvements to the Angular/Ionic operations app',
        'Technical visits, client pilot deployments, code reviews and documentation',
      ],
    },
  },
  {
    when: { pt: 'jan/2025 – jan/2026', en: 'Jan 2025 – Jan 2026' },
    role: {
      pt: 'Estagiário de Inovação – Desenvolvedor Back-end',
      en: 'Innovation Intern – Back-end Developer',
    },
    org: {
      pt: 'Centro de Pesquisas Avançadas Wernher von Braun · Campinas',
      en: 'Wernher von Braun Center for Advanced Research · Campinas',
    },
    items: {
      pt: [
        'Construí a API central de uma plataforma em ASP.NET Core, das primeiras rotas às releases 1.0 e 1.1',
        'Consumo de eventos via Kafka com gravação em MongoDB e modelagem em PostgreSQL',
        'Portal público de documentação para desenvolvedores com Docusaurus',
      ],
      en: [
        'Built a platform’s core ASP.NET Core API, from the first endpoints to releases 1.0 and 1.1',
        'Kafka event consumption with MongoDB storage and PostgreSQL modeling',
        'Public developer documentation portal with Docusaurus',
      ],
    },
  },
  {
    when: { pt: '2021 – 2025', en: '2021 – 2025' },
    role: { pt: 'Auxiliar', en: 'Assistant' },
    org: {
      pt: 'Confecção Têxtil · Massaranduba, SC',
      en: 'Textile Manufacturing · Massaranduba, Brazil',
    },
    items: {
      pt: [
        'Notas fiscais, pagamentos e manutenção dos computadores da empresa. Foi onde a tecnologia começou.',
      ],
      en: ['Invoices, payments and the company’s computers. This is where tech started for me.'],
    },
  },
];

/** Degrees and courses. inProgress: true shows the "in progress" badge. */
export const education = [
  {
    when: { pt: '2024 – 2026', en: '2024 – 2026' },
    title: {
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      en: 'Associate Degree in Systems Analysis and Development',
    },
    institution: 'Uniasselvi',
    inProgress: false,
  },
  {
    when: { pt: '2026 – hoje', en: '2026 – now' },
    title: {
      pt: 'Trilhas de .NET, arquitetura de software e testes',
      en: '.NET, software architecture and testing tracks',
    },
    institution: 'desenvolvedor.io',
    inProgress: true,
  },
  {
    when: { pt: '2023 – 2024', en: '2023 – 2024' },
    title: { pt: 'Desenvolvimento Full Stack Python', en: 'Full Stack Python Development' },
    institution: 'EBAC',
    inProgress: false,
  },
  {
    when: { pt: '2024', en: '2024' },
    title: {
      pt: 'Bootcamp Santander – Back-end com Java',
      en: 'Santander Bootcamp – Back-end with Java',
    },
    institution: 'DIO',
    inProgress: false,
  },
];
