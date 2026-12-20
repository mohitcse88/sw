import type { RoutePath } from '@/src/types/brand';

export type InquiryCategoryId =
  | 'academy'
  | 'school'
  | 'employment'
  | 'product'
  | 'innovation'
  | 'partnership'
  | 'careers'
  | 'general';

export interface ContactInquiryCategory {
  id: InquiryCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  contextGuidance: string;
  relatedRoute: RoutePath;
  relatedLabel: string;
  privacyNote?: string;
}

export interface BusinessContactPathway {
  id: 'academy' | 'goinjob' | 'easytoshop';
  name: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  accent: 'cyan' | 'gold' | 'amber';
  image: string;
  imageAlt: string;
  actionType: 'category' | 'route';
  categoryTarget?: InquiryCategoryId;
  routeTarget?: RoutePath;
}

export interface PartnershipType {
  index: string;
  title: string;
  summary: string;
  areas: readonly string[];
}

export interface CollaborationStep {
  index: string;
  title: string;
  description: string;
}

export interface ContactFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT_ASSETS = {
  heroConnect: '/src/assets/images/contact_hero_connect_1797674994963.jpg',
  partnershipAlliance: '/src/assets/images/contact_partnership_alliance_1797674998149.jpg',
  academyPathway: '/src/assets/images/home_academy_lab_1797664718719.jpg',
  goinjobPathway: '/src/assets/images/home_goinjob_workspace_1797664721333.jpg',
  easytoshopPathway: '/src/assets/images/home_easytoshop_showcase_1797664719453.jpg',
  closingHorizon: '/src/assets/images/ecosystem_hero_network_1797665046444.jpg',
} as const;

/**
 * Optional runtime inquiry endpoint configured via environment variable only.
 * Null when no authorized backend service is connected.
 */
export const INQUIRY_API_URL: string | null =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_INQUIRY_API_URL
    ? String(import.meta.env.VITE_INQUIRY_API_URL)
    : null;

/**
 * Verified corporate contact configuration.
 * No email addresses, phone numbers, office locations, or social accounts are invented.
 */
export const CONTACT_CONFIG = {
  availabilityNotice:
    'Verified corporate email addresses, phone numbers, registered office details, and official social links will be published here once confirmed.',
  hasVerifiedChannels: false,
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  locations: [] as string[],
  socials: [] as Array<{ label: string; href: string }>,
};

export const INQUIRY_CATEGORIES: readonly ContactInquiryCategory[] = [
  {
    id: 'academy',
    label: 'Student & Parent Inquiry',
    shortLabel: 'Student & Parent',
    description: 'For technology education and learning program inquiries.',
    contextGuidance:
      'Share an adult or guardian contact email along with general grade group and technology interests.',
    relatedRoute: '/academy',
    relatedLabel: 'Explore Swarnim Academy',
    privacyNote:
      'Please do not submit a child’s full name, date of birth, school records, or photographs through this form.',
  },
  {
    id: 'school',
    label: 'School & Institutional Partnership',
    shortLabel: 'School & Institution',
    description: 'For school programs, robotics workshops, STEM learning, and institutional collaboration.',
    contextGuidance:
      'Provide your institution name, authorized representative role, grade groups of interest, and program goals.',
    relatedRoute: '/academy',
    relatedLabel: 'Explore Swarnim Academy',
  },
  {
    id: 'employment',
    label: 'Employment & Recruitment',
    shortLabel: 'Employment (Goinjob)',
    description: 'For Goinjob-related job seeker or employer inquiries.',
    contextGuidance:
      'This pathway covers recruitment inquiries related to Goinjob. For internal roles at Swarnim Inotecs, choose Career Inquiry.',
    relatedRoute: '/goinjob',
    relatedLabel: 'Explore Goinjob',
    privacyNote:
      'Employers should not include third-party candidate personal data or identity records in this inquiry.',
  },
  {
    id: 'product',
    label: 'Technology Product Inquiry',
    shortLabel: 'Technology Product',
    description: 'For EasyToShop-related original technology products.',
    contextGuidance:
      'Share your creator or organization name, product category, and a high-level non-confidential overview.',
    relatedRoute: '/easytoshop',
    relatedLabel: 'Explore EasyToShop',
    privacyNote:
      'Please avoid sharing confidential inventions, trade secrets, or proprietary schematics through a general form.',
  },
  {
    id: 'innovation',
    label: 'Innovation & Project Collaboration',
    shortLabel: 'Innovation & Projects',
    description: 'For engineering projects, original ideas, and technology development discussions.',
    contextGuidance:
      'Outline your engineering interest area, concept stage, and what kind of collaboration you wish to discuss.',
    relatedRoute: '/projects',
    relatedLabel: 'Explore Projects Showcase',
    privacyNote:
      'Please share only high-level concept descriptions—never confidential technical documentation.',
  },
  {
    id: 'partnership',
    label: 'Corporate Partnership',
    shortLabel: 'Corporate Partnership',
    description: 'For strategic collaboration, business development, and organizational opportunities.',
    contextGuidance:
      'Introduce your organization and the areas across education, engineering, talent, or enterprise you want to explore.',
    relatedRoute: '/ecosystem',
    relatedLabel: 'Explore Business Ecosystem',
  },
  {
    id: 'careers',
    label: 'Career Inquiry',
    shortLabel: 'Company Careers',
    description: 'For professional opportunities within Swarnim Inotecs.',
    contextGuidance:
      'Specify your primary professional domain, brief experience summary, and an optional public portfolio link.',
    relatedRoute: '/careers',
    relatedLabel: 'View Swarnim Careers',
    privacyNote:
      'Do not attach identity documents, bank details, or private sensitive records. No public CV upload storage is active.',
  },
  {
    id: 'general',
    label: 'General Inquiry',
    shortLabel: 'General Inquiry',
    description: 'For other relevant communication.',
    contextGuidance:
      'Share your question or topic clearly so it can be routed to the appropriate Swarnim Inotecs team once channels are active.',
    relatedRoute: '/about',
    relatedLabel: 'About Swarnim Inotecs',
  },
] as const;

const INQUIRY_ALIASES: Record<string, InquiryCategoryId> = {
  academy: 'academy',
  student: 'academy',
  students: 'academy',
  parent: 'academy',
  parents: 'academy',
  education: 'academy',
  school: 'school',
  schools: 'school',
  institution: 'school',
  institutional: 'school',
  employment: 'employment',
  employer: 'employment',
  employers: 'employment',
  goinjob: 'employment',
  recruitment: 'employment',
  job: 'employment',
  jobs: 'employment',
  product: 'product',
  products: 'product',
  easytoshop: 'product',
  marketplace: 'product',
  innovation: 'innovation',
  innovator: 'innovation',
  innovators: 'innovation',
  project: 'innovation',
  projects: 'innovation',
  partnership: 'partnership',
  partnerships: 'partnership',
  corporate: 'partnership',
  business: 'partnership',
  career: 'careers',
  careers: 'careers',
  general: 'general',
};

export function resolveInquiryCategory(rawParam: string | null): InquiryCategoryId {
  if (!rawParam) return 'general';
  const normalized = rawParam.trim().toLowerCase();
  return INQUIRY_ALIASES[normalized] ?? 'general';
}

export function getInquiryCategoryById(id: InquiryCategoryId): ContactInquiryCategory {
  return INQUIRY_CATEGORIES.find((c) => c.id === id) ?? INQUIRY_CATEGORIES[INQUIRY_CATEGORIES.length - 1];
}

export const BUSINESS_CONTACT_PATHWAYS: readonly BusinessContactPathway[] = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    eyebrow: 'Education & Learning',
    description:
      'For students, parents, school programs, educational partnerships, and technology learning inquiries.',
    ctaLabel: 'Contact Academy',
    accent: 'cyan',
    image: CONTACT_ASSETS.academyPathway,
    imageAlt: 'Modern technology education studio representing Swarnim Academy.',
    actionType: 'category',
    categoryTarget: 'academy',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    eyebrow: 'Employment & Talent',
    description:
      'For recruitment, employment, employer connections, and professional opportunities.',
    ctaLabel: 'Explore Goinjob',
    accent: 'gold',
    image: CONTACT_ASSETS.goinjobPathway,
    imageAlt: 'Modern professional office workspace representing Goinjob employment connections.',
    actionType: 'route',
    routeTarget: '/goinjob',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    eyebrow: 'Innovation Marketplace',
    description:
      'For original technology products, innovators, creators, and marketplace collaboration.',
    ctaLabel: 'Discuss Your Innovation',
    accent: 'amber',
    image: CONTACT_ASSETS.easytoshopPathway,
    imageAlt: 'Refined dark showcase environment representing original products on EasyToShop.',
    actionType: 'category',
    categoryTarget: 'product',
  },
] as const;

export const PARTNERSHIP_TYPES: readonly PartnershipType[] = [
  {
    index: '01',
    title: 'Educational Institutions',
    summary: 'Exploring practical technology education alongside schools and academic leaders.',
    areas: [
      'Coding education',
      'Robotics workshops',
      'STEM activities',
      'Practical student projects',
      'Technology learning collaboration',
    ],
  },
  {
    index: '02',
    title: 'Technology Companies',
    summary: 'Potential collaboration spanning hardware, software, and applied engineering concepts.',
    areas: [
      'Original technology products',
      'Robotics and electronics',
      'Engineering innovation',
      'Software development',
      'Appropriate product collaboration',
    ],
  },
  {
    index: '03',
    title: 'Employers',
    summary: 'Exploring meaningful hiring connections through Goinjob and future talent initiatives.',
    areas: [
      'Employment connections',
      'Recruitment opportunities',
      'Professional talent discovery',
    ],
  },
  {
    index: '04',
    title: 'Innovators and Creators',
    summary: 'Structured discussions for original builders exploring feedback and product pathways.',
    areas: [
      'Project development discussions',
      'Engineering concepts',
      'Product refinement opportunities',
      'Suitable innovation marketplace pathways',
    ],
  },
  {
    index: '05',
    title: 'Business Collaborators',
    summary: 'Open-ended dialogue supporting long-term ecosystem growth and shared initiatives.',
    areas: [
      'Strategic business discussions',
      'Technology-related collaboration',
      'Appropriate ecosystem development opportunities',
    ],
  },
] as const;

export const COLLABORATION_WORKFLOW: readonly CollaborationStep[] = [
  {
    index: '01',
    title: 'Connect',
    description: 'Submit or initiate a relevant business inquiry.',
  },
  {
    index: '02',
    title: 'Understand',
    description: 'Discuss the organization, objectives, and potential requirements.',
  },
  {
    index: '03',
    title: 'Explore',
    description: 'Identify suitable areas of collaboration.',
  },
  {
    index: '04',
    title: 'Evaluate',
    description: 'Review feasibility, responsibilities, and relevant conditions.',
  },
  {
    index: '05',
    title: 'Collaborate',
    description: 'Proceed with mutually agreed arrangements where appropriate.',
  },
] as const;

export const CONTACT_FAQS: readonly ContactFaqItem[] = [
  {
    id: 'faq-parents',
    question: 'How can parents inquire about Swarnim Academy?',
    answer:
      'Select the Student & Parent Inquiry category above and share an adult or guardian email along with a general grade group and technology area of interest. Please avoid submitting unnecessary child personal details.',
  },
  {
    id: 'faq-schools',
    question: 'Can schools discuss technology education programs?',
    answer:
      'Yes. Choose School & Institutional Partnership to outline your school’s grade groups, program interests (such as coding, robotics, or STEM activities), and preferred discussion method.',
  },
  {
    id: 'faq-jobs',
    question: 'Where can job seekers explore employment opportunities?',
    answer:
      'Goinjob is the dedicated employment and recruitment vertical within the Swarnim Inotecs ecosystem for broader job opportunities, while the Careers page represents internal opportunities within Swarnim Inotecs itself.',
  },
  {
    id: 'faq-products',
    question: 'Can technology companies discuss original products?',
    answer:
      'Yes. Select Technology Product Inquiry to share a high-level, non-confidential overview of the product category and collaboration interest connected with EasyToShop.',
  },
  {
    id: 'faq-innovators',
    question: 'Can innovators inquire about project collaboration?',
    answer:
      'Choose Innovation & Project Collaboration to discuss engineering concepts or learning projects at a conceptual level. Please avoid sharing confidential schematics or proprietary secrets via a general form.',
  },
  {
    id: 'faq-careers',
    question: 'How can professionals explore company careers?',
    answer:
      'Visit the Careers page to review potential contribution domains and check whether confirmed openings have been published, or select Career Inquiry on this page to express general professional interest.',
  },
  {
    id: 'faq-partnerships',
    question: 'How can an organization discuss a partnership?',
    answer:
      'Select Corporate Partnership and share your organization’s focus areas and objectives. All partnership discussions follow a collaborative review process without guaranteed acceptance or predetermined timelines.',
  },
] as const;
