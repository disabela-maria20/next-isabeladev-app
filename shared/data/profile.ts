// Dados do currículo usados em todo o portfólio.

export const profile = {
  email: 'dev@isabelamribeiro.com.br',
  github: 'https://github.com/disabela-maria20',
  linkedin: 'https://linkedin.com/in/isabela-maria-ribeiro',
  location: 'São Paulo, SP — Brasil',
  name: 'Isabela M. Ribeiro',
  phone: '(11) 95590-5953',
  phoneHref: 'tel:+5511955905953',
  role: 'Desenvolvedora Front-End Pleno',
  summary:
    'Desenvolvedora Front-End Pleno com 5 anos de experiência em React.js, Next.js e TypeScript, unindo arquitetura de micro frontends a foco em qualidade e performance, com conhecimentos em Node.js (BFF) e AWS. Já contribuí para projetos de grande alcance, de sites para redes como Cinemark e IMAX a uma plataforma de marketing de influenciadores.',
};

export type ExperienceItem = {
  company: string;
  highlights: string[];
  period: string;
  role: string;
  summary: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: 'Vibezz',
    highlights: [
      'Desenvolvimento full stack de sites e aplicações com Next.js, TypeScript, Vue.js e Node.js.',
      'Back-end em Node.js com fluxos de autenticação, envio de e-mails e rotas de API.',
      'Arquiteturas Front-End e componentes reutilizáveis para diferentes projetos.',
      'Integração com APIs REST e melhorias contínuas acompanhando publicações.',
    ],
    period: 'Jun 2023 — Atual',
    role: 'Desenvolvedora Full Stack Pleno',
    summary:
      'Sites para grandes redes de cinema, como Cinemark e IMAX, e campanhas do entretenimento com distribuidoras como a Diamond Films.',
  },
  {
    company: 'Adventures.inc',
    highlights: [
      'Sites institucionais e sistemas CRM com React.js, Next.js e TypeScript.',
      'Desenvolvimento e manutenção de componentes e funcionalidades de interface.',
      'Colaboração com times multidisciplinares em cerimônias Scrum.',
    ],
    period: 'Abr 2021 — Abr 2023',
    role: 'Desenvolvedora Front-End',
    summary:
      'Primeiro ano da BrandLovrs (hoje Creator Ads), plataforma que conecta marcas e criadores — hoje com mais de 200 mil criadores e 300 marcas.',
  },
];

export const education = [
  {
    course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    institution: 'Faculdade de Tecnologia Carlos Drummond de Andrade',
    period: 'Conclusão: 2021',
  },
  {
    course: 'Técnico em Informática',
    institution: 'ETEC Professor Aprígio Gonzaga',
    period: 'Conclusão: 2019',
  },
];

export type SkillGroup = {
  description: string;
  items: string[];
  title: string;
};

export const skills: SkillGroup[] = [
  {
    description:
      'Interfaces rápidas, acessíveis e bem tipadas, com SSR, SSG e App Router no Next.js e estilização com Tailwind CSS e Styled Components.',
    items: [
      'React.js',
      'Next.js',
      'SSR e SSG',
      'App Router',
      'TypeScript',
      'JavaScript (ES6+)',
      'Vue.js',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Styled Components',
    ],
    title: 'Front-End',
  },
  {
    description:
      'Aplicações que escalam com o time: micro frontends, componentização e estado bem organizado.',
    items: [
      'Micro Frontends',
      'Single-SPA',
      'Componentização',
      'Componentes Reutilizáveis',
      'Arquitetura Front-End',
      'Gerenciamento de Estado',
    ],
    title: 'Arquitetura',
  },
  {
    description:
      'Performance, responsividade, compatibilidade entre navegadores e SEO técnico, com boas práticas de UI/UX.',
    items: [
      'Otimização de Performance',
      'Responsividade',
      'Cross-browser',
      'SEO Técnico',
      'UI/UX',
    ],
    title: 'Performance e experiência',
  },
  {
    description:
      'Node.js e BFF, serviços e rotas de API, autenticação e fundamentos de back-end.',
    items: [
      'Node.js',
      'npm / yarn',
      'BFF (Backend for Frontend)',
      'Rotas de API',
      'APIs REST',
      'Fluxos de Autenticação',
      'Envio de E-mails',
      'Status Codes',
      'Cliente-Servidor',
      'Bancos de Dados',
    ],
    title: 'Back-end e integrações',
  },
  {
    description:
      'Deploy e hospedagem de aplicações em nuvem com serviços da AWS e pipelines de CI/CD.',
    items: [
      'AWS S3',
      'CloudFront',
      'Amplify',
      'EC2',
      'CI/CD',
      'Deploy',
      'Hospedagem em Nuvem',
    ],
    title: 'Cloud e CI/CD',
  },
  {
    description:
      'Testes automatizados, fluxo de trabalho colaborativo e revisão de código com boas práticas.',
    items: [
      'Jest',
      'React Testing Library',
      'Cypress',
      'Playwright',
      'Git',
      'GitFlow',
      'Code Review',
      'Manutenção e Correção de Bugs',
      'Boas Práticas',
    ],
    title: 'Qualidade e testes',
  },
  {
    description:
      'Ferramentas de IA aplicadas ao dia a dia do desenvolvimento e desenvolvimento orientado a especificações.',
    items: [
      'GitHub Copilot',
      'Cursor',
      'Claude Code',
      'SDD (Spec-Driven Development)',
    ],
    title: 'IA no desenvolvimento',
  },
  {
    description:
      'Times ágeis com Scrum e Kanban, do refinamento no Jira ao design de interfaces no Figma e Adobe XD.',
    items: [
      'UI Design',
      'Figma',
      'Adobe XD',
      'Scrum',
      'Kanban',
      'Agile',
      'Jira',
      'WordPress',
      'PHP',
    ],
    title: 'Ferramentas e metodologias',
  },
];

export type CaseStudy = {
  company: string;
  description: string;
  stack: string[];
  title: string;
};

export const caseStudies: CaseStudy[] = [
  {
    company: 'Vibezz',
    description:
      'Sites para grandes redes de cinema, ampliando o acesso a filmes em todo o Brasil.',
    stack: ['Next.js', 'TypeScript', 'Vue.js'],
    title: 'Cinemark e IMAX',
  },
  {
    company: 'Vibezz',
    description:
      'Campanhas do setor de entretenimento em parceria com a distribuidora Diamond Films.',
    stack: ['Next.js', 'TypeScript'],
    title: 'Diamond Films',
  },
  {
    company: 'Adventures.inc',
    description:
      'Primeiro ano da plataforma que conecta marcas e criadores de conteúdo — hoje Creator Ads.',
    stack: ['React.js', 'Next.js', 'TypeScript'],
    title: 'BrandLovrs',
  },
];
