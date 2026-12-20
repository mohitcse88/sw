import type { NavItem, RoutePath } from '@/src/types/brand';

export const DESKTOP_NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Ecosystem',
    path: '/ecosystem',
    hasDropdown: true,
    matchPrefixes: ['/ecosystem', '/academy', '/goinjob', '/easytoshop'],
  },
  { label: 'Innovation', path: '/innovation' },
  { label: 'Projects', path: '/projects' },
  { label: 'Vision', path: '/vision' },
];

export const HEADER_CTA = {
  label: 'Explore Opportunities',
  href: '/contact?inquiry=partnership',
  path: '/contact' as RoutePath,
};

export const MOBILE_EXTRA_LINKS: NavItem[] = [
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export const FOOTER_COMPANY_LINKS: Array<{ label: string; to: string }> = [
  { label: 'About Us', to: '/about' },
  { label: 'Mission & Vision', to: '/vision' },
  { label: 'Innovation', to: '/innovation' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
];

export const FOOTER_BUSINESS_LINKS: Array<{ label: string; to: string }> = [
  { label: 'Business Ecosystem', to: '/ecosystem' },
  { label: 'Swarnim Academy', to: '/academy' },
  { label: 'Goinjob', to: '/goinjob' },
  { label: 'EasyToShop', to: '/easytoshop' },
];

export const FOOTER_OPPORTUNITY_LINKS: Array<{ label: string; to: string }> = [
  { label: 'Students & Parents', to: '/contact?inquiry=academy' },
  { label: 'Schools & Institutions', to: '/contact?inquiry=school' },
  { label: 'Job Seekers & Employers', to: '/contact?inquiry=employment' },
  { label: 'Innovators & Creators', to: '/contact?inquiry=innovation' },
  { label: 'Business Partnerships', to: '/contact?inquiry=partnership' },
];

export const FOOTER_LEGAL_LINKS: Array<{ label: string; to: string }> = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
];

export const FOOTER_BRAND_COPY =
  'Building the future through education, innovation, engineering, and enterprise.';
