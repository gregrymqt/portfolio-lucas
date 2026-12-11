import type {
  ContactChannel,
  NavLinkItem,
  PortfolioProfile,
  ProjectCase,
  SpecialtyItem,
} from '../types/portfolio';

const WHATSAPP_NUMBER = '5513997867752';
export const SINCROSHOP_APP_URL = 'https://app.sincroshop.com.br';
export const GITHUB_URL = 'https://github.com/gregrymqt';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/lucas-vicente-dev/';
export const EMAIL_ADDRESS = 'gregrymqtprogramador@gmail.com';
export const WHATSAPP_DISPLAY = '+55 13 99786-7752';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export const HERO_CONTENT = {
  badge: 'Disponível para projetos sob medida & posições Full Stack',
  title: 'Engenharia Full Stack e Dados para produtos que escalam.',
  subtitle:
    'Desenvolvimento ponta a ponta com .NET 9, React 19, TypeScript, PostgreSQL (RLS) e SQL Server — da arquitetura do banco ao deploy em produção.',
  primaryCta: 'Ver projetos em produção',
  secondaryCta: 'Chamar no WhatsApp',
  whatsappUrl: buildWhatsAppUrl(
    'Olá Lucas! Vim pelo seu portfólio e gostaria de conversar sobre um projeto ou vaga.'
  ),
  credentials: 'Criador do SincroShop · Monitoramento SQL Server · FATEC & ETEC',
} as const;

export const STACK_PILLARS: string[] = [
  '.NET 8/9 & C#',
  'React 19 & TypeScript',
  'PostgreSQL (RLS) & SQL Server',
  'Redis & RabbitMQ',
  'Docker & Linux VPS',
  'Stripe & Nuvemshop API',
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'sincroshop',
    title: 'SincroShop — SaaS Multi-Tenant para Nuvemshop',
    badge: 'SaaS em Produção',
    problem:
      'Lojistas gastavam horas cadastrando produtos manualmente a partir de catálogos de fornecedores sem padronização de SEO.',
    architecture:
      'Extração de catálogo por URL, enriquecimento SEO com IA, isolamento por tenant com PostgreSQL RLS, Redis e Stripe Checkout.',
    tags: ['.NET 9', 'React 19', 'PostgreSQL RLS', 'Redis', 'Stripe', 'Nuvemshop API'],
    assetKey: 'caseSincroshop',
    href: SINCROSHOP_APP_URL,
    ctaLabel: 'Acessar SincroShop',
    featured: true,
  },
  {
    id: 'gastropdv',
    title: 'GastroPDV — PDV, KDS e Previsão de Demanda',
    badge: 'Multi-Tenant & Tempo Real',
    problem:
      'Operações de restaurantes sofrem com gargalos entre salão, cozinha (KDS) e planejamento de estoque em horários de pico.',
    architecture:
      'Sistema multi-tenant para restaurantes com .NET 9, PostgreSQL RLS, RabbitMQ, Redis Pub/Sub (SSE), Python ML e React Native.',
    tags: ['.NET 9', 'PostgreSQL RLS', 'RabbitMQ', 'Redis SSE', 'Python ML', 'React Native'],
    assetKey: 'caseGastropdv',
  },
  {
    id: 'bueiro-iot',
    title: 'Bueiro Inteligente — Monitoramento Urbano IoT',
    badge: 'IoT & Telemetria',
    problem:
      'Alagamentos urbanos ocorrem sem visibilidade prévia do nível de obstrução e escoamento em pontos críticos.',
    architecture:
      'Telemetria de nível em tempo real integrando firmware ESP32 (C++/MQTT), backend ASP.NET Core 8, SignalR, painel React 19 e app nativo Kotlin.',
    tags: ['ESP32 C++/MQTT', 'ASP.NET Core 8', 'SignalR', 'React 19', 'Kotlin'],
    assetKey: 'caseBueiroIot',
  },
  {
    id: 'infra-dba-core',
    title: 'Engenharia de Dados, DBA & Infraestrutura',
    badge: 'Open Source (@gregrymqt)',
    problem:
      'Ambientes críticos de banco e VPS exigem diagnóstico rápido de queries lentas, rotinas de backup confiáveis e hardening padronizado.',
    architecture:
      'Repositório aberto com scripts de diagnóstico e tuning em T-SQL e PL/pgSQL, automação de backup, hardening Ubuntu VPS e gateways Nginx/Docker.',
    tags: ['T-SQL', 'PL/pgSQL', 'SQL Server', 'Ubuntu VPS', 'Nginx', 'Docker'],
    href: GITHUB_URL,
    ctaLabel: 'Explorar no GitHub (@gregrymqt)',
  },
];

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'fullstack',
    icon: 'layers',
    title: 'Engenharia Full Stack',
    description:
      'Aplicações web modernas em .NET 9, React 19 e TypeScript com Clean Architecture e Vertical Slices.',
  },
  {
    id: 'database',
    icon: 'database',
    title: 'Banco de Dados & Performance',
    description:
      'Modelagem multi-tenant (RLS), tuning de queries em SQL Server e PostgreSQL, índices e filas SKIP LOCKED.',
  },
  {
    id: 'ecommerce-payments',
    icon: 'credit-card',
    title: 'Integrações E-commerce & Pagamentos',
    description:
      'APIs oficiais (Nuvemshop OAuth 2.0), webhooks idempotentes e checkout Stripe.',
  },
  {
    id: 'ai-cloud',
    icon: 'cpu',
    title: 'Automação, IA Aplicada & Cloud',
    description:
      'Pipelines assíncronos com LLMs (OpenRouter), containers Docker, Nginx/Caddy e Cloudflare.',
  },
];

export const ABOUT_PROFILE: PortfolioProfile = {
  name: 'Lucas Souza',
  handle: '@gregrymqt',
  headline: 'Da modelagem relacional ao deploy em produção',
  education: [
    'Técnico em Informática para Internet — ETEC',
    'Graduando em Desenvolvimento de Software Multiplataforma — FATEC Praia Grande',
  ],
  summary:
    'Atuo com monitoramento e tuning de bancos SQL Server em produção, além de projetar e operar produtos SaaS multi-tenant ponta a ponta. Foco em código limpo, previsibilidade transacional e interfaces rápidas.',
  githubUrl: GITHUB_URL,
  linkedinUrl: LINKEDIN_URL,
  whatsappUrl: buildWhatsAppUrl('Olá Lucas! Vi seu portfólio e gostaria de falar diretamente com você.'),
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    key: 'email',
    label: 'E-mail direto',
    value: EMAIL_ADDRESS,
    copyValue: EMAIL_ADDRESS,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp / Telefone',
    value: WHATSAPP_DISPLAY,
    copyValue: WHATSAPP_DISPLAY,
  },
];
