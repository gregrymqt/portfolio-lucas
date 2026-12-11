import type { PortfolioAsset, PortfolioAssetKey } from '../types/portfolio';

export const PORTFOLIO_ASSETS: Record<PortfolioAssetKey, PortfolioAsset> = {
  heroWorkstation: {
    key: 'heroWorkstation',
    src: '/images/portfolio/hero-workstation.webp',
    width: 1000,
    height: 800,
    alt: 'Estação de trabalho de engenharia de software exibindo arquitetura full stack e modelagem de dados',
    fallbackLabel: 'Arquitetura Full Stack & Dados',
    fallbackSublabel: '.NET 9 · React 19 · PostgreSQL RLS · SQL Server',
  },
  caseSincroshop: {
    key: 'caseSincroshop',
    src: '/images/portfolio/case-sincroshop.webp',
    width: 1200,
    height: 750,
    alt: 'Interface do SincroShop para extração de catálogo por URL e enriquecimento SEO com IA para Nuvemshop',
    fallbackLabel: 'SincroShop — SaaS Multi-Tenant',
    fallbackSublabel: 'Nuvemshop OAuth · PostgreSQL RLS · Redis · Stripe',
  },
  caseGastropdv: {
    key: 'caseGastropdv',
    src: '/images/portfolio/case-gastropdv.webp',
    width: 1200,
    height: 750,
    alt: 'Painel do GastroPDV com ponto de venda, KDS em tempo real e previsão de demanda',
    fallbackLabel: 'GastroPDV — PDV & KDS',
    fallbackSublabel: '.NET 9 · RabbitMQ · Redis SSE · Python ML',
  },
  caseBueiroIot: {
    key: 'caseBueiroIot',
    src: '/images/portfolio/case-bueiro-iot.webp',
    width: 1200,
    height: 750,
    alt: 'Monitoramento urbano IoT do projeto Bueiro Inteligente com telemetria em tempo real',
    fallbackLabel: 'Bueiro Inteligente — IoT',
    fallbackSublabel: 'ESP32 MQTT · ASP.NET Core 8 · SignalR · Kotlin',
  },
};
