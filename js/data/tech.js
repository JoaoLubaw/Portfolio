/** Tech groups. extra: true hides a group until "see all" is clicked. */
export const techGroups = [
  {
    title: { pt: 'Back-end', en: 'Back end' },
    items: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'APIs REST', 'JWT', 'OAuth2 / Keycloak'],
  },
  {
    title: { pt: 'Dados e infraestrutura', en: 'Data & infrastructure' },
    items: ['PostgreSQL', 'MongoDB', 'Kafka', 'Docker', 'GitHub Actions', 'SonarQube'],
  },
  {
    title: { pt: 'Front-end e mobile', en: 'Front end & mobile' },
    items: ['Angular', 'Ionic', 'React', 'TypeScript', '.NET MAUI'],
  },
  {
    extra: true,
    title: { pt: 'Mais do back-end', en: 'More back end' },
    items: ['SignalR', 'Worker Services', 'xUnit', 'Serilog', 'Seq', 'Swagger / OpenAPI'],
  },
  {
    extra: true,
    title: { pt: 'Mais dados e serviços', en: 'More data & services' },
    items: ['Redis', 'MinIO', 'Firebase', 'PL/pgSQL', 'Docker Compose', 'Caddy'],
  },
  {
    extra: true,
    title: { pt: 'Mais do front-end', en: 'More front end' },
    items: ['Redux Toolkit', 'styled-components', 'Formik / Yup', 'JavaScript', 'HTML e CSS'],
  },
  {
    extra: true,
    title: { pt: 'Outras linguagens', en: 'Other languages' },
    items: ['Python', 'Django REST Framework', 'Java'],
  },
  {
    extra: true,
    title: { pt: 'Ferramentas e documentação', en: 'Tools & documentation' },
    items: ['Git', 'Jira', 'Confluence', 'Docusaurus', 'Apidog', 'Claude Code'],
  },
];
