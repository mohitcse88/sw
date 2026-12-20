import type { BusinessVertical } from '@/src/types/brand';

export const BUSINESS_ECOSYSTEM_INTRO = {
  title: 'Business Ecosystem',
  description:
    'Explore how Swarnim Inotecs connects education, innovation, employment, and entrepreneurship.',
  viewAllLabel: 'View Entire Ecosystem',
  viewAllPath: '/ecosystem' as const,
};

export const BUSINESS_VERTICALS_DATA: BusinessVertical[] = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    domain: 'Technology education',
    shortDescription: 'Practical online and offline technology education for students, parents, and schools.',
    highlights: ['Coding', 'Robotics', 'AI', 'Electronics', 'Practical learning'],
    route: '/academy',
    accent: 'cyan',
    description:
      'Practical technology education connecting students, parents, and schools through structured online and offline learning environments.',
    audience: 'Students, parents, schools',
    model: 'Online and offline programs',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    domain: 'Employment and recruitment',
    shortDescription: 'Connecting technically skilled talent with employers and career pathways.',
    highlights: ['Job seekers', 'Employers', 'Career opportunities'],
    route: '/goinjob',
    accent: 'gold',
    description:
      'Dedicated talent and recruitment bridge connecting technically skilled individuals with forward-looking employers and engineering teams.',
    audience: 'Talent and employers',
    model: 'Career placement network',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    domain: 'Innovation marketplace',
    shortDescription: 'Concept marketplace for original student-created and engineering technology products.',
    highlights: ['Student-created projects', 'Technology products', 'Hardware innovations'],
    route: '/easytoshop',
    accent: 'amber',
    description:
      'A marketplace concept created to bring original technology products from students, independent innovators, and engineering companies to market.',
    audience: 'Innovators, makers, buyers',
    model: 'Product showcase concept',
  },
];
