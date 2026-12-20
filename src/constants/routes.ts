import type { RouteDefinition, RoutePath } from '@/src/types/brand';

export const APP_ROUTES: RouteDefinition[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Swarnim Inotecs',
    metaTitle: 'Swarnim Inotecs — Education, Engineering & Innovation',
    metaDescription:
      'Swarnim Inotecs connects technology education, engineering talent, and original product innovation across Swarnim Academy, Goinjob, and EasyToShop.',
    section: 'core',
    plannedPhase: 'Phase 3',
    summary:
      'Flagship corporate landing experience connecting technology education, engineering, talent, and product innovation.',
  },
  {
    path: '/about',
    label: 'About Us',
    title: 'About Swarnim Inotecs',
    metaTitle: 'About Us — Swarnim Inotecs',
    metaDescription:
      'Learn about Swarnim Inotecs, its parent-company ethos, and its long-term commitment to practical technology creators.',
    section: 'company',
    plannedPhase: 'Phase 5',
    summary:
      'Parent company philosophy, origins, operating ethos, and long-term commitment to technology builders.',
  },
  {
    path: '/ecosystem',
    label: 'Business Ecosystem',
    title: 'Business Ecosystem',
    metaTitle: 'Business Ecosystem — Swarnim Inotecs',
    metaDescription:
      'Explore how Swarnim Academy, Goinjob, and EasyToShop work together inside the Swarnim Inotecs ecosystem.',
    section: 'core',
    plannedPhase: 'Phase 6',
    summary:
      'Unified architecture showing how Swarnim Academy, Goinjob, and EasyToShop reinforce one another.',
  },
  {
    path: '/academy',
    label: 'Swarnim Academy',
    title: 'Swarnim Academy',
    metaTitle: 'Swarnim Academy — Swarnim Inotecs',
    metaDescription:
      'Practical technology education in coding, robotics, AI, and electronics for students, parents, and schools.',
    section: 'vertical',
    plannedPhase: 'Phase 7',
    summary:
      'Online and offline technology education pathways covering coding, robotics, AI, electronics, and practical learning.',
  },
  {
    path: '/goinjob',
    label: 'Goinjob',
    title: 'Goinjob',
    metaTitle: 'Goinjob — Swarnim Inotecs',
    metaDescription:
      'Employment and recruitment pathways connecting job seekers, skilled talent, and forward-looking employers.',
    section: 'vertical',
    plannedPhase: 'Phase 8',
    summary:
      'Employment and recruitment vertical connecting job seekers, employers, and career opportunities.',
  },
  {
    path: '/easytoshop',
    label: 'EasyToShop',
    title: 'EasyToShop',
    metaTitle: 'EasyToShop — Swarnim Inotecs',
    metaDescription:
      'An innovation marketplace concept for student-created projects, technology products, and hardware innovations.',
    section: 'vertical',
    plannedPhase: 'Phase 9',
    summary:
      'Innovation marketplace concept for student-created projects, original technology products, and hardware innovations.',
  },
  {
    path: '/innovation',
    label: 'Innovation & Technology',
    title: 'Innovation & Technology',
    metaTitle: 'Innovation & Technology — Swarnim Inotecs',
    metaDescription:
      'Exploring robotics, embedded electronics, applied AI, and future-facing engineering systems at Swarnim Inotecs.',
    section: 'exploration',
    plannedPhase: 'Phase 10',
    summary:
      'Robotics, embedded engineering, applied AI research, and interactive 3D exploration studies.',
  },
  {
    path: '/projects',
    label: 'Projects & Creations',
    title: 'Projects & Creations',
    metaTitle: 'Projects & Creations — Swarnim Inotecs',
    metaDescription:
      'A curated showcase destination for hardware prototypes, software builds, and student-created innovations.',
    section: 'exploration',
    plannedPhase: 'Phase 11',
    summary:
      'Curated showcase of hardware prototypes, software systems, and applied engineering creations.',
  },
  {
    path: '/vision',
    label: 'Vision & Mission',
    title: 'Vision & Mission',
    metaTitle: 'Vision & Mission — Swarnim Inotecs',
    metaDescription:
      'The long-horizon scientific mission and future-facing engineering perspective guiding Swarnim Inotecs.',
    section: 'company',
    plannedPhase: 'Phase 12',
    summary:
      'Long-horizon scientific perspective inspired by aerospace systems and human-centered innovation.',
  },
  {
    path: '/careers',
    label: 'Careers',
    title: 'Careers',
    metaTitle: 'Careers — Swarnim Inotecs',
    metaDescription:
      'Discover future engineering, education, research, and operations opportunities at Swarnim Inotecs.',
    section: 'company',
    plannedPhase: 'Phase 13',
    summary:
      'Open disciplines and engineering culture for educators, builders, researchers, and operators.',
  },
  {
    path: '/contact',
    label: 'Contact & Partnerships',
    title: 'Contact & Partnerships',
    metaTitle: 'Contact & Partnerships — Swarnim Inotecs',
    metaDescription:
      'Connect with Swarnim Inotecs regarding education, institutional collaborations, careers, and partnerships.',
    section: 'company',
    plannedPhase: 'Phase 14',
    summary:
      'Communication entry point for students, parents, schools, employers, innovators, and strategic partners.',
  },
];

export const LEGAL_ROUTES: RouteDefinition[] = [
  {
    path: '/privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy (Draft) — Swarnim Inotecs',
    metaDescription: 'Draft privacy policy route reserved for Swarnim Inotecs.',
    section: 'legal',
    plannedPhase: 'Pre-launch Review',
    summary: 'Draft route reserved for verified privacy practices prior to public launch.',
  },
  {
    path: '/terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    metaTitle: 'Terms & Conditions (Draft) — Swarnim Inotecs',
    metaDescription: 'Draft terms and conditions route reserved for Swarnim Inotecs.',
    section: 'legal',
    plannedPhase: 'Pre-launch Review',
    summary: 'Draft route reserved for verified terms of service prior to public launch.',
  },
];

export const INTERNAL_ROUTES: RouteDefinition[] = [
  {
    path: '/design-system',
    label: 'Design System',
    title: 'Design System Preview',
    metaTitle: 'Design System — Swarnim Inotecs',
    metaDescription:
      'Phase 1 brand identity, design tokens, fluid typography, and reusable component library for Swarnim Inotecs.',
    section: 'internal',
    plannedPhase: 'Phase 1',
    summary: 'Preserved Phase 1 visual language, color palette, typography hierarchy, and UI primitive library.',
  },
];

export const ALL_REGISTERED_ROUTES: RouteDefinition[] = [
  ...APP_ROUTES,
  ...LEGAL_ROUTES,
  ...INTERNAL_ROUTES,
];

export const PREVIEW_NAV_LINKS = [
  { id: 'identity', label: 'Identity' },
  { id: 'palette', label: 'Palette' },
  { id: 'typography', label: 'Typography' },
  { id: 'components', label: 'Components' },
  { id: 'architecture', label: 'Architecture' },
] as const;

export function getRouteDefinition(path: string): RouteDefinition | undefined {
  return ALL_REGISTERED_ROUTES.find((route) => route.path === (path as RoutePath));
}
