export type ThemeMode = 'light' | 'dark';

export interface NavLinkItem {
  label: string;
  href: string;
}

export type PortfolioAssetKey =
  | 'heroWorkstation'
  | 'caseSincroshop'
  | 'caseGastropdv'
  | 'caseBueiroIot';

export interface PortfolioAsset {
  key: PortfolioAssetKey;
  src: string;
  width: number;
  height: number;
  alt: string;
  fallbackLabel: string;
  fallbackSublabel: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  badge: string;
  problem: string;
  architecture: string;
  tags: string[];
  assetKey?: PortfolioAssetKey;
  href?: string;
  ctaLabel?: string;
  featured?: boolean;
}

export interface SpecialtyItem {
  id: string;
  icon: 'layers' | 'database' | 'credit-card' | 'cpu';
  title: string;
  description: string;
}

export interface ContactChannel {
  key: 'email' | 'whatsapp';
  label: string;
  value: string;
  copyValue: string;
}

export interface PortfolioProfile {
  name: string;
  handle: string;
  headline: string;
  education: string[];
  summary: string;
  githubUrl: string;
  linkedinUrl: string;
  whatsappUrl: string;
}
