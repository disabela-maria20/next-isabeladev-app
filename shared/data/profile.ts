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
    'Desenvolvedora Front-End Pleno com 5 anos de experiência em React.js, Next.js e TypeScript, unindo arquitetura de micro frontends a foco em qualidade e performance. Já contribuí para projetos de grande alcance, de uma iniciativa de crédito do governo de São Paulo a redes como Cinemark e IMAX e uma plataforma de marketing de influenciadores.',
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
    company: 'Topaz',
    highlights: [
      'Design de UI do projeto: criação das interfaces da plataforma, do layout no Figma à implementação.',
      'Desenvolvimento e evolução de aplicações Front-End para o setor bancário com React.js, TypeScript e micro frontends (Single-SPA).',
      'Componentes reutilizáveis para a componentização das interfaces da plataforma.',
      'Integração com APIs REST, manutenção e modernização de aplicações existentes.',
    ],
    period: 'Mar 2025 — Atual',
    role: 'Desenvolvedora Front-End Pleno',
    summary:
      'Iniciativa de crédito do Banco do Povo Paulista, programa do governo de SP presente em mais de 80% dos municípios paulistas.',
  },
  {
    company: 'Vibezz',
    highlights: [
      'Sites, aplicações e interfaces com Next.js, TypeScript e Vue.js.',
      'Arquiteturas Front-End e componentes reutilizáveis para diferentes projetos.',
      'Integração com APIs REST e melhorias contínuas acompanhando publicações.',
    ],
    period: 'Jun 2023 — Mar 2025',
    role: 'Desenvolvedora Front-End Pleno',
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
      'Interfaces rápidas, acessíveis e bem tipadas, do layout à integração com dados.',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'HTML5',
      'CSS3',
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
      'Conexão de interfaces com back-ends e serviços externos por meio de APIs REST.',
    items: ['APIs REST'],
    title: 'Integrações',
  },
  {
    description:
      'Fluxo de trabalho previsível, revisão de código e correção de bugs com boas práticas.',
    items: [
      'Git',
      'GitFlow',
      'Code Review',
      'Manutenção e Correção de Bugs',
      'Boas Práticas',
    ],
    title: 'Qualidade',
  },
  {
    description:
      'Times ágeis, do refinamento no Jira à leitura de protótipos no Figma e Adobe XD.',
    items: [
      'UI Design',
      'Figma',
      'Adobe XD',
      'Scrum',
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
    company: 'Topaz',
    description:
      'Plataforma de crédito do programa do governo de SP, presente em mais de 80% dos municípios paulistas. Atuo no design de UI e no desenvolvimento Front-End.',
    stack: ['UI Design', 'React.js', 'TypeScript', 'Single-SPA'],
    title: 'Banco do Povo Paulista',
  },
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
