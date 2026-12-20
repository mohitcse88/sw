/**
 * Centralized, typed content configuration for the Goinjob business vertical page (/goinjob).
 * Strictly avoids fabricated URLs, contact details, job counts, salaries, employer names,
 * regional coverage claims, employment guarantees, or unconfirmed platform features.
 */

export const GOINJOB_EXTERNAL_URL: string | null = null;

export type GoinjobInquiryTopic = 'employers' | 'careers' | 'general';

export function getGoinjobPlatformLink(topic: GoinjobInquiryTopic = 'general'): {
  href: string;
  isExternal: boolean;
} {
  if (GOINJOB_EXTERNAL_URL) {
    return { href: GOINJOB_EXTERNAL_URL, isExternal: true };
  }
  return { href: `/contact?inquiry=${topic}`, isExternal: false };
}

export const GOINJOB_ASSETS = {
  heroWorkspace: '/src/assets/images/goinjob_hero_workspace_1797665387653.jpg',
  heroWorkspaceAlt:
    'Modern Indian technology workspace at dusk with focused professionals collaborating beside large glass windows.',
  introWorkspace: '/src/assets/images/home_goinjob_workspace_1797664721333.jpg',
  introWorkspaceAlt:
    'Colleagues reviewing project notes together in a calm, contemporary office environment.',
  seekersCareer: '/src/assets/images/goinjob_seekers_career_1797665388007.jpg',
  seekersCareerAlt:
    'Two young Indian professionals discussing career paths and engineering work at a wooden desk at twilight.',
  employersHiring: '/src/assets/images/goinjob_employers_hiring_1797665389103.jpg',
  employersHiringAlt:
    'Experienced hiring leads and a founder having a focused conversation around a dark glass conference table overlooking the evening city.',
  visionFuture: '/src/assets/images/goinjob_vision_future_1797665387908.jpg',
  visionFutureAlt:
    'Architectural steel and glass corporate atrium at blue hour with connected skybridges and warm interior lighting.',
} as const;

export const GOINJOB_PALETTE = {
  techBlue: '#79B1DC',
  techBlueMuted: 'rgba(121, 177, 220, 0.14)',
  techBlueBorder: 'rgba(121, 177, 220, 0.34)',
  cyan: '#7AD8F3',
} as const;

export const GOINJOB_HERO_CONTENT = {
  eyebrow: 'GOINJOB · EMPLOYMENT & CAREERS',
  headline: 'Connecting talent with opportunity.',
  description:
    'Goinjob is the employment and recruitment vertical of Swarnim Inotecs, focused on helping job seekers discover meaningful roles and enabling employers to connect with capable people across local and growing employment markets.',
  primaryCta: 'Find Job Opportunities',
  secondaryCta: 'Explore Hiring Solutions',
  secondaryHref: '#employer-solutions',
  platformNote:
    'External platform link pending verification. Inquiries currently route through the Swarnim Inotecs contact desk.',
} as const;

export const GOINJOB_INTRO_CONTENT = {
  kicker: 'ABOUT GOINJOB',
  title: 'Meaningful opportunities. Stronger connections.',
  paragraphs: [
    'Employment shapes both individual livelihoods and the strength of growing businesses. Goinjob exists within the Swarnim Inotecs group to make the discovery of roles and talent clearer, more approachable, and better grounded in practical needs.',
    'Rather than isolating employment from education and innovation, Goinjob operates as one pillar inside a broader technology ecosystem. Its focus is straightforward: help people find relevant opportunities and help employers reach people who fit the work.',
  ],
  ctaLabel: 'Discover Goinjob',
  ctaTarget: '#employment-audiences',
  highlights: [
    {
      label: 'Role Discovery',
      detail: 'Clarity on work expectations and potential paths forward.',
    },
    {
      label: 'Local Relevance',
      detail: 'Attention to employment connections within nearby communities and markets.',
    },
    {
      label: 'Human Decisions',
      detail: 'Direct conversations where employers and candidates evaluate mutual fit.',
    },
  ],
} as const;

export interface ChallengeItem {
  id: string;
  title: string;
  description: string;
}

export const JOB_SEEKER_CHALLENGES: readonly ChallengeItem[] = [
  {
    id: 'scattered-roles',
    title: 'Scattered opportunities',
    description:
      'Relevant openings are often spread across informal networks and disconnected channels, making discovery slow and uncertain.',
  },
  {
    id: 'unclear-expectations',
    title: 'Unclear role expectations',
    description:
      'Ambiguous descriptions make it difficult for candidates to judge whether their skills and interests match what an employer actually needs.',
  },
  {
    id: 'visibility-gap',
    title: 'Limited visibility to employers',
    description:
      'Capable individuals—especially early-career talent and local applicants—can struggle to reach decision-makers directly.',
  },
  {
    id: 'transition-friction',
    title: 'Navigating career transitions',
    description:
      'Moving from study into employment, or shifting into a new field, often lacks structured guidance on realistic next steps.',
  },
];

export const EMPLOYER_CHALLENGES: readonly ChallengeItem[] = [
  {
    id: 'reaching-fit',
    title: 'Reaching suitable people',
    description:
      'Finding candidates whose practical abilities align with day-to-day responsibilities takes time and focused outreach.',
  },
  {
    id: 'local-hiring',
    title: 'Connecting with local talent',
    description:
      'Smaller teams and growing businesses often rely on word of mouth when seeking dependable talent within their immediate market.',
  },
  {
    id: 'noisy-channels',
    title: 'Sorting through broad responses',
    description:
      'General channels can generate volume without clear context, adding friction to careful evaluation.',
  },
  {
    id: 'sustained-teams',
    title: 'Building lasting working relationships',
    description:
      'Successful hiring depends on shared expectations around growth, workplace culture, and long-term contribution.',
  },
];

export type AudienceKey = 'seekers' | 'employers';

export interface AudienceProfile {
  id: AudienceKey;
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  benefits: readonly string[];
  ctaLabel: string;
  inquiryTopic: GoinjobInquiryTopic;
}

export const GOINJOB_AUDIENCES: readonly AudienceProfile[] = [
  {
    id: 'seekers',
    tabLabel: 'Job Seekers',
    kicker: 'FOR INDIVIDUALS & CANDIDATES',
    title: 'Explore roles with clearer direction.',
    description:
      'Whether you are beginning your career, returning to work, or considering a move into a different field, Goinjob focuses on approachable discovery and honest connections with prospective employers.',
    image: GOINJOB_ASSETS.seekersCareer,
    imageAlt: GOINJOB_ASSETS.seekersCareerAlt,
    benefits: [
      'Structured awareness of employment categories across technology, operations, and services',
      'Focus on local and accessible employment markets alongside growing sectors',
      'Clear emphasis on practical capability and mutual expectations during conversations',
      'Direct alignment with the wider Swarnim Inotecs learning and innovation philosophy',
    ],
    ctaLabel: 'Explore Jobs',
    inquiryTopic: 'careers',
  },
  {
    id: 'employers',
    tabLabel: 'Employers',
    kicker: 'FOR BUSINESSES & HIRING TEAMS',
    title: 'Reach capable talent with practical focus.',
    description:
      'From local enterprises to growing teams seeking dependable contributors, Goinjob centers on straightforward recruitment connections where employers remain in full control of evaluation and hiring decisions.',
    image: GOINJOB_ASSETS.employersHiring,
    imageAlt: GOINJOB_ASSETS.employersHiringAlt,
    benefits: [
      'Dedicated corporate point of entry for discussing recruitment inquiries and needs',
      'Support for connecting with candidates across varied technical and non-technical fields',
      'Respect for employer judgment throughout interviews, assessment, and selection',
      'Connection to a parent technology group oriented around practical skills and work readiness',
    ],
    ctaLabel: 'Explore Hiring',
    inquiryTopic: 'employers',
  },
];

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export const JOB_SEEKER_JOURNEY: readonly JourneyStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Explore areas of work that match your interests, background, and preferred local or expanding employment market.',
  },
  {
    step: '02',
    title: 'Review',
    description:
      'Evaluate role expectations, day-to-day responsibilities, and the skills relevant to contributing well.',
  },
  {
    step: '03',
    title: 'Connect',
    description:
      'Engage in direct conversations with employers and share your practical strengths and readiness.',
  },
  {
    step: '04',
    title: 'Progress',
    description:
      'Move forward through employer-led selection processes and keep developing capabilities over time.',
  },
];

export const EMPLOYER_JOURNEY: readonly JourneyStep[] = [
  {
    step: '01',
    title: 'Define',
    description:
      'Clarify the responsibilities, practical capabilities, and working environment required for the role.',
  },
  {
    step: '02',
    title: 'Reach',
    description:
      'Present opportunities clearly to prospective talent exploring employment within relevant fields.',
  },
  {
    step: '03',
    title: 'Connect',
    description:
      'Initiate thoughtful conversations with individuals whose goals and experience appear aligned.',
  },
  {
    step: '04',
    title: 'Recruit',
    description:
      'Conduct your own interviews and assessments to make informed, independent hiring decisions.',
  },
];

export type CategoryIconId =
  | 'cpu'
  | 'code'
  | 'megaphone'
  | 'headphones'
  | 'clipboard'
  | 'store'
  | 'layers'
  | 'wrench'
  | 'briefcase';

export interface OpportunityCategory {
  id: string;
  name: string;
  summary: string;
  icon: CategoryIconId;
}

export const OPPORTUNITY_CATEGORIES: readonly OpportunityCategory[] = [
  {
    id: 'technology',
    name: 'Technology',
    summary: 'IT support, systems administration, technical coordination, and applied technology roles.',
    icon: 'cpu',
  },
  {
    id: 'software-development',
    name: 'Software Development',
    summary: 'Web, mobile, application engineering, testing, and digital product delivery work.',
    icon: 'code',
  },
  {
    id: 'sales-marketing',
    name: 'Sales and Marketing',
    summary: 'Outreach, communications, brand coordination, customer acquisition, and market development.',
    icon: 'megaphone',
  },
  {
    id: 'customer-support',
    name: 'Customer Support',
    summary: 'Client assistance, issue resolution, service desk responsiveness, and relationship care.',
    icon: 'headphones',
  },
  {
    id: 'administration',
    name: 'Administration',
    summary: 'Office coordination, scheduling, documentation, records organization, and team support.',
    icon: 'clipboard',
  },
  {
    id: 'retail',
    name: 'Retail',
    summary: 'Store operations, point-of-sale assistance, merchandising, and customer-facing service.',
    icon: 'store',
  },
  {
    id: 'operations',
    name: 'Operations',
    summary: 'Workflow coordination, inventory handling, logistics support, and day-to-day execution.',
    icon: 'layers',
  },
  {
    id: 'skilled-trades',
    name: 'Skilled Trades',
    summary: 'Hands-on technical maintenance, installation, fabrication, and field service disciplines.',
    icon: 'wrench',
  },
  {
    id: 'business-services',
    name: 'Business Services',
    summary: 'General office support, finance assistance, coordination, and organizational services.',
    icon: 'briefcase',
  },
];

export interface ConceptualNetworkNode {
  id: string;
  label: string;
  description: string;
  /** Percentage coordinates within the abstract SVG canvas (not geographic coordinates). */
  x: number;
  y: number;
  isHub?: boolean;
}

export const CONCEPTUAL_NETWORK_NODES: readonly ConceptualNetworkNode[] = [
  {
    id: 'goinjob-hub',
    label: 'Goinjob',
    description: 'Acts as a conceptual bridge helping people and workplaces discover relevant employment connections.',
    x: 50,
    y: 48,
    isHub: true,
  },
  {
    id: 'job-seekers',
    label: 'Job Seekers',
    description: 'Individuals exploring roles that match their skills, interests, and practical goals.',
    x: 18,
    y: 28,
  },
  {
    id: 'local-businesses',
    label: 'Local Businesses',
    description: 'Nearby enterprises seeking dependable people to support operations, service, and growth.',
    x: 82,
    y: 26,
  },
  {
    id: 'workplaces',
    label: 'Workplaces',
    description: 'Teams and organizations looking to build clear, productive working relationships.',
    x: 80,
    y: 74,
  },
  {
    id: 'communities',
    label: 'Professional Communities',
    description: 'Peer networks and learning environments where people strengthen experience and share context.',
    x: 20,
    y: 74,
  },
  {
    id: 'opportunities',
    label: 'Employment Opportunities',
    description: 'Real-world roles across technical, operational, commercial, and service disciplines.',
    x: 50,
    y: 14,
  },
];

export const EMPLOYER_SOLUTIONS_CONTENT = {
  kicker: 'EMPLOYER SOLUTIONS',
  title: 'Discover talent that fits your business.',
  description:
    'Hiring works best when expectations are clear and employers retain complete oversight of evaluation and selection. Goinjob provides a straightforward point of connection for businesses exploring recruitment opportunities.',
  ctaLabel: 'Explore Employer Opportunities',
  disclaimer:
    'Goinjob does not guarantee candidate placement or hiring outcomes. Screening, interviewing, compensation terms, and final employment decisions remain the sole responsibility of each employer.',
  audiences: [
    {
      title: 'Local Enterprises',
      detail: 'Businesses seeking approachable ways to connect with dependable people in their surrounding market.',
    },
    {
      title: 'Growing Teams',
      detail: 'Organizations expanding operational, customer-facing, or administrative capacity over time.',
    },
    {
      title: 'Technology-Focused Workplaces',
      detail: 'Companies exploring individuals oriented toward applied engineering, software, and digital workflows.',
    },
  ],
} as const;

export const CAREER_OPPORTUNITIES_CONTENT = {
  kicker: 'CAREER EXPLORATION',
  title: 'Your next opportunity starts with a connection.',
  description:
    'Building a career takes curiosity, realistic preparation, and awareness of the environments where your abilities add value. Goinjob encourages thoughtful exploration across fields—from foundational service roles to emerging technology work.',
  ctaLabel: 'Visit Goinjob',
  focusAreas: [
    {
      title: 'Identify practical strengths',
      detail: 'Reflect on tasks you execute reliably, tools you know, and problems you enjoy solving.',
    },
    {
      title: 'Compare role environments',
      detail: 'Look beyond job titles to understand day-to-day responsibilities and workplace expectations.',
    },
    {
      title: 'Approach conversations prepared',
      detail: 'Bring clear examples of coursework, projects, or previous work when speaking with employers.',
    },
  ],
  privacyNote:
    'This corporate overview page does not collect resumes, applications, or personal career profiles.',
} as const;

export const ECOSYSTEM_CONNECTION_CONTENT = {
  kicker: 'SWARNIM INOTECS ECOSYSTEM',
  title: 'Skills. Innovation. Opportunity.',
  description:
    'Goinjob operates as the employment pillar of Swarnim Inotecs alongside technology education and an innovation marketplace concept. Together, these verticals frame a wider journey from curiosity to real-world contribution.',
  ctaLabel: 'Explore Our Business Ecosystem',
  ctaHref: '/ecosystem',
  disclaimer:
    'Participation in Swarnim Academy programs does not guarantee or automatically lead to employment placement through Goinjob.',
  pillars: [
    {
      id: 'academy',
      name: 'Swarnim Academy',
      role: 'Education & Applied Learning',
      description: 'Practical technology learning designed to build curiosity, technical foundations, and project readiness.',
      href: '/academy',
    },
    {
      id: 'goinjob',
      name: 'Goinjob',
      role: 'Employment & Recruitment',
      description: 'Connecting job seekers and employers around meaningful roles and local employment opportunities.',
      href: '/goinjob',
      isCurrent: true,
    },
    {
      id: 'easytoshop',
      name: 'EasyToShop',
      role: 'Innovation Marketplace Concept',
      description: 'A dedicated commercial avenue envisioned for original technology products created by students and innovators.',
      href: '/easytoshop',
    },
  ],
} as const;

export const GOINJOB_VISION_CONTENT = {
  kicker: 'LONG-TERM PERSPECTIVE',
  title: 'A future where talent meets possibility.',
  description:
    'Sustainable progress depends on people having access to dignified work and organizations being able to find committed contributors. As part of Swarnim Inotecs, Goinjob works toward stronger bridges between developing capability and meaningful participation in the economy.',
  closingLine: 'Grounded in clarity. Focused on people. Connected to the wider future of work.',
} as const;

export interface GoinjobFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GOINJOB_FAQS: readonly GoinjobFaqItem[] = [
  {
    id: 'what-is-goinjob',
    question: 'What is Goinjob?',
    answer:
      'Goinjob is the employment and recruitment-focused business vertical of Swarnim Inotecs. Its purpose is to connect job seekers with relevant employment opportunities and help employers discover suitable talent, with particular attention to meaningful local employment connections.',
  },
  {
    id: 'who-can-explore',
    question: 'Who can explore employment opportunities through Goinjob?',
    answer:
      'Goinjob is intended for individuals exploring employment across a range of fields—including early-career applicants, experienced workers, and people seeking roles across technology, operations, customer support, retail, skilled trades, and business services.',
  },
  {
    id: 'how-employers-connect',
    question: 'How can employers connect with potential candidates?',
    answer:
      'Employers can reach out through the corporate contact desk to discuss hiring inquiries and recruitment needs. As an employment pillar within Swarnim Inotecs, Goinjob emphasizes direct, employer-led evaluation and conversations rather than automated hiring decisions.',
  },
  {
    id: 'guarantee-employment',
    question: 'Does Goinjob guarantee employment?',
    answer:
      'No. Goinjob does not guarantee interviews, job offers, or employment outcomes. Participating in Swarnim Academy programs also does not automatically place students into jobs. Employers independently evaluate candidates and make all final hiring decisions.',
  },
  {
    id: 'where-to-review-openings',
    question: 'Where can job seekers review available openings?',
    answer:
      'This page serves as the corporate overview of Goinjob within Swarnim Inotecs and does not host live vacancies. No verified external platform URL is currently linked here; job seekers can use the contact route to inquire about current availability.',
  },
  {
    id: 'relation-to-swarnim',
    question: 'How does Goinjob relate to Swarnim Inotecs?',
    answer:
      'Swarnim Inotecs is the parent company connecting three verticals: Swarnim Academy for technology education, Goinjob for employment and recruitment, and EasyToShop as an innovation marketplace concept. Goinjob represents the employment pillar inside that wider ecosystem.',
  },
  {
    id: 'business-inquiries',
    question: 'How can businesses inquire about recruitment opportunities?',
    answer:
      'Businesses interested in exploring hiring connections with Goinjob can submit an employer inquiry through the Swarnim Inotecs contact page. Please avoid sharing confidential employee or candidate records during initial outreach.',
  },
];

export const GOINJOB_CTA_CONTENT = {
  kicker: 'TAKE THE NEXT STEP',
  title: 'The right connection can open new possibilities.',
  description:
    'Whether you are exploring your next career direction or building a team for your business, connect with Swarnim Inotecs to learn more about Goinjob.',
  seekerCta: 'Find Opportunities',
  employerCta: 'Explore Hiring',
  backLinkLabel: 'Back to Swarnim Inotecs Ecosystem',
  backLinkHref: '/ecosystem',
} as const;
