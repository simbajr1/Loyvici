export type PageRoute =
  | 'home'
  | 'studio'
  | 'products'
  | 'impact'
  | 'community'
  | 'contact';

export type WorkCategory =
  | 'All'
  | 'Identities & Experiences'
  | 'Digital Products & Tools'
  | 'Research & Storytelling'
  | 'Community Innovation';

export type InquiryTrack =
  | 'quote'
  | 'rate-card'
  | 'collaboration'
  | 'community'
  | 'custom-resource';

export type ResourceCatalogKey =
  | 'reports'
  | 'research-tools'
  | 'visual-assets'
  | 'presentations';

export interface DimensionSummary {
  id: Exclude<PageRoute, 'home' | 'contact'>;
  number: string;
  verb: string;
  name: string;
  tagline: string;
  description: string;
  ctaLabel: string;
  accentColor: 'purple' | 'turquoise';
}

export interface ServiceGroup {
  code: string;
  title: string;
  summary: string;
  items: string[];
}

export interface WorkProject {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  dimension: string;
  year: string;
  clientType: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  motif: 'identity' | 'product' | 'research' | 'community';
}

export interface ResourceCatalogItem {
  key: ResourceCatalogKey;
  index: string;
  title: string;
  description: string;
  ctaLabel?: string;
  formats: string[];
  includes: string[];
  samplePages: string;
}

export interface RateCardEntry {
  dimension: string;
  service: string;
  scope: string;
  timeline: string;
  startingTier: string;
}
