export type RoutePath =
  | '/'
  | '/about'
  | '/ecosystem'
  | '/academy'
  | '/goinjob'
  | '/easytoshop'
  | '/innovation'
  | '/projects'
  | '/vision'
  | '/careers'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/design-system';

export interface RouteDefinition {
  path: RoutePath;
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  section: 'core' | 'vertical' | 'exploration' | 'company' | 'legal' | 'internal';
  plannedPhase: string;
  summary: string;
}

export type ColorTokenGroup = 'backgrounds' | 'accents' | 'typography' | 'surfaces';

export interface ColorToken {
  name: string;
  variable: string;
  value: string;
  usage: string;
  group: ColorTokenGroup;
  textSample?: 'light' | 'dark';
}

export interface TypographySpec {
  id: string;
  role: string;
  className: string;
  rangeLabel: string;
  clampValue: string;
  weightLabel: string;
  lineHeight: string;
  sample: string;
}

export interface BusinessVertical {
  id: 'academy' | 'goinjob' | 'easytoshop';
  name: string;
  domain: string;
  shortDescription: string;
  highlights: string[];
  route: RoutePath;
  accent: 'cyan' | 'gold' | 'amber';
  description: string;
  audience: string;
  model: string;
}

export interface VisualAssetDirection {
  id: string;
  title: string;
  category: string;
  aspectRatio: '16/9' | '4/3';
  src?: string;
  alt: string;
  caption: string;
  note?: string;
}

export interface MotionSpec {
  id: string;
  name: string;
  durationRange: string;
  durationMs: number;
  easing: string;
  easingCss: string;
  usage: string;
}

export interface SpacingToken {
  token: string;
  cssVar: string;
  px: number;
  usage: string;
}

export interface NavItem {
  label: string;
  path: RoutePath;
  hasDropdown?: boolean;
  matchPrefixes?: RoutePath[];
}

export interface InquiryCategory {
  id: string;
  label: string;
  description: string;
  relatedRoute?: RoutePath;
}
