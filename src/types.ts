export type AppRoute =
  | 'landing'
  | 'dashboard'
  | 'site-rag'
  | 'hub'
  | 'studio'
  | 'publishing'
  | 'services'
  | 'admin';

export type ProjectId = 'laptopmarket' | 'parscloud';

export interface ProjectInfo {
  id: ProjectId;
  name: string;
  domain: string;
  shortCode: string;
  siteType: string;
  pagesSynced: number;
  quotaUsed: number;
  quotaTotal: number;
  wpEndpoint: string;
}

export interface BrandBook {
  siteName: string;
  siteDescription: string;
  tone: string;
  audience: string;
  advantages: string;
  redLines: string;
}

export type KeywordIntent = 'اطلاعاتی' | 'تجاری' | 'تراکنشی';

export interface KeywordItem {
  id: string;
  keyword: string;
  volume: number;
  volumeDisplay: string;
  difficultyLabel: string;
  difficultyLevel: 'easy' | 'medium' | 'hard';
  intent: KeywordIntent;
  category: string;
  status: string;
  statusLevel: 'ready' | 'done' | 'pending' | 'warning';
  selected?: boolean;
  source: 'google' | 'manual' | 'gsc';
}

export interface GscOpportunity {
  id: string;
  query: string;
  impressions: string;
  clicks: string;
  avgPosition: string;
  suggestion: string;
  suggestionLevel: 'violet' | 'teal';
}

export interface CatalogProduct {
  id: string;
  name: string;
  sku: string;
  priceStock: string;
  competition: string;
  intent: KeywordIntent;
  category: string;
  geoStatus: string;
}

export interface TreeSubItem {
  id: string;
  type: 'pillar' | 'cluster';
  title: string;
  status: 'published' | 'needs-content' | 'draft';
}

export interface TreeSubFolder {
  id: string;
  title: string;
  status: 'completed' | 'needs-content';
  keywordsCount: number;
  summary: string;
  items: TreeSubItem[];
}

export interface TreeFolder {
  id: string;
  title: string;
  coverageLabel: string;
  coverageLevel: 'strong' | 'warning' | 'medium';
  pagesCount: number;
  subFolders: TreeSubFolder[];
}

export interface RagIdea {
  id: string;
  title: string;
  intent: KeywordIntent;
  reason: string;
  similarity: string;
  internalLinks: string[];
  coverImage: string;
  directAnswer: string;
  body: string;
  keywords: string[];
}

export interface StudioHeading {
  id: string;
  text: string;
  checked: boolean;
}

export interface StudioLink {
  id: string;
  title: string;
  path: string;
  score: string;
  checked: boolean;
}

export interface StudioDocument {
  id: string;
  title: string;
  intent: KeywordIntent;
  keywords: string[];
  folderPath: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  coverImage: string;
  coverFilename: string;
  directAnswer: string;
  bodyParagraph: string;
  markdownBody: string;
  headings: StudioHeading[];
  links: StudioLink[];
  hasSchema: boolean;
  lastSavedText: string;
}

export type QueueStatus = 'published' | 'sending' | 'ready' | 'failed';

export interface QueueItem {
  id: string;
  title: string;
  platform: string;
  scheduledAt: string;
  status: QueueStatus;
  attempts: string;
  targetUrl?: string;
  note?: string;
  errorMessage?: string;
}

export interface ServiceOrder {
  id: string;
  code: string;
  serviceName: string;
  basePrice: string;
  timeline: string;
  budget: string;
  brandName: string;
  siteUrl: string;
  phone: string;
  email: string;
  notes: string;
  fileName?: string;
  status: 'pending' | 'approved' | 'completed';
  statusLabel: string;
  deliveryLabel: string;
  createdAt: string;
}

export interface AdminCustomer {
  id: string;
  brand: string;
  domain: string;
  siteType: string;
  plan: 'سازمانی' | 'حرفه‌ای' | 'شروع' | 'رایگان';
  usage: string;
  status: string;
  statusLevel: 'teal' | 'warning';
  renewalDate: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  roleSummary: string;
  badge: string;
  badgeColor: 'primary' | 'teal' | 'violet' | 'warning';
}

export interface ActivityLog {
  id: string;
  text: string;
  timeAgo: string;
}

export interface AppState {
  activeProjectId: ProjectId;
  projects: Record<ProjectId, ProjectInfo>;
  siteType: string;
  brandBook: BrandBook;
  keywords: KeywordItem[];
  gscOpportunities: GscOpportunity[];
  catalogProducts: CatalogProduct[];
  folders: TreeFolder[];
  ragIdeas: RagIdea[];
  lastSyncTime: string;
  studioDoc: StudioDocument;
  queue: QueueItem[];
  dailyQuota: number;
  scheduleSlots: string[];
  autoPublishActive: boolean;
  orders: ServiceOrder[];
  customers: AdminCustomer[];
  team: TeamMember[];
  activities: ActivityLog[];
}
