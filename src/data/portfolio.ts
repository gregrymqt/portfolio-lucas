export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SincroShopStep {
  step: string;
  title: string;
  description: string;
}

export interface SincroShopPlan {
  id: string;
  name: string;
  credits: number;
  price: string;
  unitPrice: string;
  popular?: boolean;
  features: string[];
  ctaUrl: string;
}

export interface ServiceItem {
  id: string;
  icon: 'code' | 'bot' | 'shopping-bag' | 'cloud';
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href: string;
  ctaLabel: string;
  featured?: boolean;
}

export interface ContactInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  whatsappDisplay: string;
  whatsappBase: string;
  githubUrl: string;
  linkedinUrl: string;
  languages: string;
}

const WHATSAPP_NUMBER = '5513997867752';
export const SINCROSHOP_APP_URL = 'https://app.sincroshop.com.br';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CONTACT_INFO: ContactInfo = {
  name: 'Lucas Souza',
  role: 'Full Stack Developer & Fundador do SincroShop',
  location: 'Brasil • Atendimento Remoto',
  email: 'gregrymqtprogramador@gmail.com',
  whatsappDisplay: '+55 13 99786-7752',
  whatsappBase: buildWhatsAppUrl('Olá Lucas! Vim pelo seu portfólio e gostaria de conversar.'),
  githubUrl: 'https://github.com/gregrymqt',
  linkedinUrl: 'https://www.linkedin.com/in/lucas-vicente-dev/',
  languages: 'Português • Inglês Técnico',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'SincroShop', href: '#sincroshop' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
];

export const TECH_STACK: string[] = [
  'Nuvemshop',
  '.NET 9',
  'React 19',
  'PostgreSQL 16',
  'Redis 7',
  'Cloudflare',
];

export const SINCROSHOP_STEPS: SincroShopStep[] = [
  {
    step: '01',
    title: 'Cole a URL do fornecedor',
    description:
      'Informe o link do produto no site do fornecedor. O motor de extração coleta fotos, variações, preços e atributos automaticamente.',
  },
  {
    step: '02',
    title: 'IA reescreve com foco em SEO',
    description:
      'Títulos e descrições são reestruturados com copy persuasiva e palavras-chave prontas para rankear e converter.',
  },
  {
    step: '03',
    title: 'Publique na Nuvemshop',
    description:
      'Envie direto para o catálogo da sua loja Nuvemshop ou exporte em CSV. Você só consome crédito quando dá certo.',
  },
];

export const SINCROSHOP_PLANS: SincroShopPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 50,
    price: 'R$ 39,90',
    unitPrice: '~R$ 0,80 / produto',
    features: [
      '50 produtos processados com IA',
      'Publicação direta na Nuvemshop',
      'Exportação CSV com retenção de 30 dias',
      'Consumo apenas em sucesso',
    ],
    ctaUrl: buildWhatsAppUrl(
      'Olá Lucas! Quero participar do Piloto do SincroShop com o pacote Starter (50 créditos).'
    ),
  },
  {
    id: 'pro',
    name: 'Pro',
    credits: 160,
    price: 'R$ 99,90',
    unitPrice: '~R$ 0,62 / produto',
    popular: true,
    features: [
      '160 produtos processados com IA',
      'Publicação direta na Nuvemshop',
      'Exportação CSV com downloads ilimitados',
      'Prioridade no suporte do Piloto Fechado',
    ],
    ctaUrl: buildWhatsAppUrl(
      'Olá Lucas! Quero participar do Piloto do SincroShop com o pacote Pro (160 créditos).'
    ),
  },
  {
    id: 'vip',
    name: 'VIP',
    credits: 450,
    price: 'R$ 219,90',
    unitPrice: '~R$ 0,49 / produto',
    features: [
      '450 produtos processados com IA',
      'Ideal para catálogos grandes e dropshipping',
      'Exportação CSV + integração Nuvemshop',
      'Acompanhamento direto na ativação',
    ],
    ctaUrl: buildWhatsAppUrl(
      'Olá Lucas! Quero participar do Piloto do SincroShop com o pacote VIP (450 créditos).'
    ),
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Arquitetura limpa em .NET 9, React 19 e TypeScript',
  'Bancos multi-tenant seguros com PostgreSQL (RLS) e Redis',
  'Integrações reais com APIs de e-commerce e gateways de pagamento',
  'Disponível para projetos sob medida e vagas Full Stack',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    icon: 'code',
    title: 'Desenvolvimento Full Stack',
    description:
      'Aplicações web completas de ponta a ponta com React, TypeScript, .NET 9 e APIs escaláveis com foco em manutenibilidade.',
  },
  {
    id: 'ai-automation',
    icon: 'bot',
    title: 'Automação & IA Aplicada',
    description:
      'Pipelines inteligentes com LLMs, web scraping resiliente e filas assíncronas para eliminar trabalho manual repetitivo.',
  },
  {
    id: 'ecommerce',
    icon: 'shopping-bag',
    title: 'Integrações E-commerce',
    description:
      'Conexões diretas com Nuvemshop, webhooks, Stripe Checkout e sincronização automatizada de catálogos e pedidos.',
  },
  {
    id: 'cloud-vps',
    icon: 'cloud',
    title: 'Cloud, VPS & Performance',
    description:
      'Deploy enxuto com Docker Compose, Nginx, Cloudflare Pages/R2 e otimização de latência e Core Web Vitals.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sincroshop',
    title: 'SincroShop — Copiloto Nuvemshop',
    subtitle: 'SaaS em Piloto Fechado',
    description:
      'Plataforma multi-tenant que extrai produtos via URL, enriquece títulos/descrições com IA para SEO e publica direto na Nuvemshop.',
    tags: ['.NET 9', 'React 19', 'PostgreSQL RLS', 'Redis 7', 'Stripe'],
    href: SINCROSHOP_APP_URL,
    ctaLabel: 'Acessar SincroShop',
    featured: true,
  },
  {
    id: 'github-repos',
    title: 'Repositórios & Engenharia Aberta',
    subtitle: 'GitHub (@gregrymqt)',
    description:
      'Explore meus projetos públicos, experimentos com arquitetura limpa, automações e código-fonte no GitHub.',
    tags: ['TypeScript', 'C# / .NET', 'Docker', 'Cloudflare'],
    href: 'https://github.com/gregrymqt',
    ctaLabel: 'Acessar GitHub',
  },
];
