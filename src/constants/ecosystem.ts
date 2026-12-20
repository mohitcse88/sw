import type { RoutePath } from '@/src/types/brand';

export const ECOSYSTEM_ASSETS = {
  heroNetwork: '/src/assets/images/ecosystem_hero_network_1797665046444.jpg',
  innovationTransition: '/src/assets/images/ecosystem_innovation_transition_1797665048153.jpg',
  academyLab: '/src/assets/images/home_academy_lab_1797664718719.jpg',
  goinjobWorkspace: '/src/assets/images/home_goinjob_workspace_1797664721333.jpg',
  easyToShopShowcase: '/src/assets/images/home_easytoshop_showcase_1797664719453.jpg',
} as const;

export type EcosystemBusinessId = 'academy' | 'goinjob' | 'easytoshop';
export type EcosystemAccent = 'cyan' | 'blue' | 'gold';

export interface EcosystemBusinessProfile {
  id: EcosystemBusinessId;
  name: string;
  shortLabel: string;
  category: string;
  accent: EcosystemAccent;
  accentHex: string;
  introduction: string;
  purpose: string;
  audience: string;
  services: string[];
  ecosystemRelationship: string;
  ctaLabel: string;
  route: RoutePath;
}

export const ECOSYSTEM_BUSINESSES: EcosystemBusinessProfile[] = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    shortLabel: 'Education & Engineering',
    category: 'EDUCATION & TECHNOLOGY',
    accent: 'cyan',
    accentHex: '#7AD8F3',
    introduction:
      'Swarnim Academy delivers practical technology learning opportunities for students in Classes 6–12 across online and offline learning environments.',
    purpose:
      'Helps students transition from theoretical familiarity toward structured hands-on engineering across software and hardware disciplines.',
    audience: 'Students in Classes 6–12, parents, schools, and educational institutions.',
    services: [
      'Coding & software development',
      'Artificial intelligence & robotics',
      'Electronics, IoT & drones',
      'Guided project-based engineering',
    ],
    ecosystemRelationship:
      'Forms the learning and practical creation foundation of Swarnim Inotecs. Promising student creations may potentially explore further development or reviewed opportunities without automatic commercial enrollment.',
    ctaLabel: 'Explore Swarnim Academy',
    route: '/academy',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    shortLabel: 'Employment & Careers',
    category: 'EMPLOYMENT & CAREER OPPORTUNITIES',
    accent: 'blue',
    accentHex: '#79B1DC',
    introduction:
      'Goinjob is an employment platform focused on connecting job seekers with relevant career opportunities and helping employers reach suitable talent.',
    purpose:
      'Reduces friction in discovering relevant opportunities while providing clearer pathways between employers, recruiters, and candidates.',
    audience: 'Job seekers, professionals, employers, recruiters, and local businesses.',
    services: [
      'Job discovery pathways',
      'Employer hiring requirements',
      'Recruitment connections',
      'Relevant employment information',
    ],
    ecosystemRelationship:
      'Represents the employment and professional opportunity pillar of Swarnim Inotecs—supporting economic opportunity for adult job seekers and employers without suggesting minors directly enter employment arrangements.',
    ctaLabel: 'Explore Goinjob',
    route: '/goinjob',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    shortLabel: 'Product Innovation',
    category: 'INNOVATION MARKETPLACE',
    accent: 'gold',
    accentHex: '#D4AF67',
    introduction:
      'EasyToShop is an innovation marketplace concept designed around suitable original technology products developed by students, innovators, and technology companies.',
    purpose:
      'Provides a conceptual pathway exploring how original technology ideas can progress through review toward suitable commercial preparation.',
    audience: 'Student creators, independent innovators, technology companies, engineering teams, and technology-focused buyers.',
    services: [
      'Original robotics & RC vehicle concepts',
      'Electronic devices & IoT systems',
      'Engineering tools & automation concepts',
      'Quality, safety & ownership review pathway',
    ],
    ecosystemRelationship:
      'Represents the product-development and commercial concept pillar. Student-created projects are never automatically listed for sale and must satisfy quality, safety, ownership, and consent requirements.',
    ctaLabel: 'Explore EasyToShop',
    route: '/easytoshop',
  },
];

export const ACADEMY_DETAIL = {
  category: 'EDUCATION & TECHNOLOGY',
  heading: 'Building the next generation of innovators.',
  summary:
    'Swarnim Academy provides technology education opportunities for students in Classes 6–12 through online and offline learning experiences focused on practical learning and project-based development.',
  problems: [
    'Limited exposure to practical technology development.',
    'Gaps between theoretical learning and real-world application.',
    'Insufficient opportunities to experiment with software and hardware together.',
  ],
  audiences: ['Students in Classes 6–12', 'Parents', 'Schools', 'Educational institutions'],
  technologies: [
    'Coding',
    'Software development',
    'Artificial intelligence',
    'Robotics',
    'Electronics',
    'IoT',
    'Drones',
    'Practical engineering projects',
  ],
  approach: [
    'Explore student interests and learning requirements.',
    'Introduce age-appropriate technology concepts.',
    'Provide guided practical learning.',
    'Develop projects and prototypes.',
    'Encourage testing, problem-solving, and innovation.',
    'Showcase suitable student creations.',
  ],
  connectionNote:
    'Swarnim Academy forms the learning and creation foundation of Swarnim Inotecs. Promising student projects may potentially progress into further development or reviewed marketplace opportunities. Students are not automatically enrolled in commercial activities.',
  image: ECOSYSTEM_ASSETS.academyLab,
  imageAlt:
    'Indian school students collaborating on a wheeled robotics kit, electronic circuits, and coding laptops inside a modern laboratory',
  ctaLabel: 'Explore Swarnim Academy',
  route: '/academy' as RoutePath,
};

export const GOINJOB_DETAIL = {
  category: 'EMPLOYMENT & CAREER OPPORTUNITIES',
  heading: 'Connecting the right talent with the right opportunity.',
  summary:
    'Goinjob is an employment platform designed to connect job seekers with relevant career opportunities and help employers reach suitable talent.',
  problems: [
    'Difficulty discovering relevant employment opportunities.',
    'Challenges connecting employers with suitable candidates.',
    'The need for clearer career pathways.',
  ],
  audiences: ['Job seekers', 'Professionals', 'Employers', 'Recruiters', 'Local businesses'],
  services: [
    'Job discovery',
    'Employer opportunities',
    'Recruitment connections',
    'Relevant employment information',
  ],
  approach: [
    'Job seekers explore relevant opportunities.',
    'Employers present hiring requirements.',
    'The platform helps establish employment connections.',
    'Employers and candidates proceed through their respective hiring processes.',
  ],
  disclaimer:
    'Goinjob facilitates connections and does not guarantee job placement or specific employment outcomes.',
  connectionNote:
    'Goinjob represents the employment and professional opportunity pillar of Swarnim Inotecs, bridging relevant skills and human potential with economic opportunities. Minor students do not directly enter employment arrangements.',
  image: ECOSYSTEM_ASSETS.goinjobWorkspace,
  imageAlt:
    'Software engineers and a technical hiring lead collaborating inside a modern glass workspace at twilight',
  ctaLabel: 'Explore Goinjob',
  route: '/goinjob' as RoutePath,
};

export const EASYTOSHOP_DETAIL = {
  category: 'INNOVATION MARKETPLACE',
  heading: 'Where original ideas become meaningful products.',
  summary:
    'EasyToShop is an innovation marketplace concept focused on suitable original technology products developed by students, innovators, and technology companies—centered on technology creation rather than general retail.',
  audiences: [
    'Student creators',
    'Independent innovators',
    'Technology companies',
    'Engineering teams',
    'Customers interested in original technology products',
  ],
  categories: [
    'Student-created robotic vehicles',
    'Educational robots',
    'Electronic devices',
    'IoT systems',
    'Engineering tools',
    'Automation devices',
    'Hardware innovations',
    'Software-enabled technology products',
  ],
  journey: [
    { step: '01', title: 'Idea discovery' },
    { step: '02', title: 'Project development' },
    { step: '03', title: 'Functional prototype' },
    { step: '04', title: 'Testing and improvement' },
    { step: '05', title: 'Product suitability review' },
    { step: '06', title: 'Ownership and safety review' },
    { step: '07', title: 'Commercial preparation' },
    { step: '08', title: 'Potential marketplace listing' },
  ],
  governanceNote:
    'Student-created projects are not automatically offered for sale. Any potential listing requires quality, safety, intellectual property, ownership, consent, and commercial review—including parent or guardian involvement and applicable legal requirements for minors. No products are currently offered for purchase on this overview page.',
  connectionNote:
    'EasyToShop represents the potential product-development and commercial opportunity pillar of Swarnim Inotecs, connecting original engineering work with reviewed market possibilities.',
  image: ECOSYSTEM_ASSETS.easyToShopShowcase,
  imageAlt:
    'Curated studio showcase of robotics prototypes, RC rover chassis, anodized IoT sensor module, and circuit board on dark basalt',
  ctaLabel: 'Explore EasyToShop',
  route: '/easytoshop' as RoutePath,
};

export const CONNECTION_PATHWAYS = [
  {
    id: 'education',
    label: 'Education Pathway',
    business: 'Swarnim Academy',
    accent: 'cyan' as EcosystemAccent,
    steps: ['Learning', 'Practical Skills', 'Engineering Projects', 'Innovation'],
    description:
      'Builds core curiosity, hands-on capability, and project fluency for students and schools.',
    route: '/academy' as RoutePath,
  },
  {
    id: 'innovation',
    label: 'Innovation Pathway',
    business: 'EasyToShop',
    accent: 'gold' as EcosystemAccent,
    steps: [
      'Original Project',
      'Prototype Development',
      'Review',
      'Suitable Product Opportunity',
      'EasyToShop',
    ],
    description:
      'Explores whether promising original inventions meet quality, safety, and ownership standards for future marketplace concepts.',
    route: '/easytoshop' as RoutePath,
  },
  {
    id: 'employment',
    label: 'Employment Pathway',
    business: 'Goinjob',
    accent: 'blue' as EcosystemAccent,
    steps: ['Relevant Skills', 'Career Development', 'Employment Discovery', 'Goinjob'],
    description:
      'Supports adult job seekers and employers through clearer opportunity discovery and hiring connections.',
    route: '/goinjob' as RoutePath,
  },
];

export interface AudienceJourney {
  id: string;
  label: string;
  needs: string;
  howWeHelp: string;
  vertical: string;
  nextAction: string;
  ctaLabel: string;
  to: string;
  accent: EcosystemAccent;
}

export const AUDIENCE_JOURNEYS: AudienceJourney[] = [
  {
    id: 'students',
    label: 'Students',
    needs:
      'Accessible, structured opportunities to move beyond textbook theory and build real coding, AI, electronics, drone, and robotics projects.',
    howWeHelp:
      'Age-appropriate guided learning environments emphasizing experimentation, problem-solving, and practical creation.',
    vertical: 'Swarnim Academy',
    nextAction: 'Explore learning focus areas and project foundations.',
    ctaLabel: 'Explore Swarnim Academy',
    to: '/academy',
    accent: 'cyan',
  },
  {
    id: 'parents',
    label: 'Parents',
    needs:
      'Clear visibility into purposeful, safe technology education pathways that cultivate durable engineering habits and creative confidence.',
    howWeHelp:
      'Structured online and offline programs supporting student progression with transparent governance around any optional showcase opportunities.',
    vertical: 'Swarnim Academy',
    nextAction: 'Review the Academy overview or reach out with questions.',
    ctaLabel: 'Student & Parent Inquiries',
    to: '/contact?inquiry=students',
    accent: 'cyan',
  },
  {
    id: 'schools',
    label: 'Schools',
    needs:
      'Practical technology education partnerships, structured workshops, and hands-on laboratory exposure aligned with student growth.',
    howWeHelp:
      'Collaborative educational initiatives supporting coding, robotics, electronics, and project-based engineering on campus or online.',
    vertical: 'Swarnim Academy',
    nextAction: 'Discuss potential educational collaboration with our team.',
    ctaLabel: 'School Partnerships',
    to: '/contact?inquiry=schools',
    accent: 'cyan',
  },
  {
    id: 'job-seekers',
    label: 'Job Seekers',
    needs:
      'Clearer visibility into relevant career opportunities matching developing or established skills.',
    howWeHelp:
      'Facilitated employment discovery and recruitment information connecting adult candidates with prospective employers.',
    vertical: 'Goinjob',
    nextAction: 'Visit the Goinjob vertical overview.',
    ctaLabel: 'Explore Goinjob',
    to: '/goinjob',
    accent: 'blue',
  },
  {
    id: 'employers',
    label: 'Employers',
    needs:
      'Reliable channels to present hiring requirements and connect with suitable candidates efficiently.',
    howWeHelp:
      'Focused talent discovery and recruitment connections bridging organizations with relevant candidate pools.',
    vertical: 'Goinjob',
    nextAction: 'Connect regarding employer requirements and hiring pathways.',
    ctaLabel: 'Employer Inquiries',
    to: '/contact?inquiry=employers',
    accent: 'blue',
  },
  {
    id: 'innovators',
    label: 'Innovators',
    needs:
      'Structured pathways to refine functional prototypes and evaluate whether original concepts may become suitable products.',
    howWeHelp:
      'A dedicated concept pathway emphasizing testing, safety, ownership review, and potential future marketplace presentation.',
    vertical: 'EasyToShop',
    nextAction: 'Explore the EasyToShop innovation marketplace concept.',
    ctaLabel: 'Explore EasyToShop',
    to: '/easytoshop',
    accent: 'gold',
  },
  {
    id: 'companies',
    label: 'Technology Companies',
    needs:
      'Long-term partnerships spanning original product ecosystems, talent connections, and applied innovation.',
    howWeHelp:
      'Cross-ecosystem collaboration uniting technical hardware concepts, innovation showcases, and future talent engagement.',
    vertical: 'Swarnim Inotecs Ecosystem',
    nextAction: 'Start a strategic partnership discussion.',
    ctaLabel: 'Business Partnerships',
    to: '/contact?inquiry=partnerships',
    accent: 'gold',
  },
];

export const ECOSYSTEM_VALUES = [
  {
    index: '01',
    title: 'Practical education',
    description: 'Anchors technical theory in hands-on engineering work and iterative problem solving.',
  },
  {
    index: '02',
    title: 'Technical skill development',
    description: 'Builds durable software, AI, electronics, and systems literacy across age-appropriate stages.',
  },
  {
    index: '03',
    title: 'Real-world project creation',
    description: 'Encourages structured prototyping that translates curiosity into functional artifacts.',
  },
  {
    index: '04',
    title: 'Engineering experimentation',
    description: 'Treats testing, debugging, and design refinement as essential creative disciplines.',
  },
  {
    index: '05',
    title: 'Employment opportunities',
    description: 'Supports clearer connections between capable adult talent and hiring organizations.',
  },
  {
    index: '06',
    title: 'Product innovation',
    description: 'Evaluates how original concepts may progress responsibly through safety and quality review.',
  },
  {
    index: '07',
    title: 'Entrepreneurship',
    description: 'Fosters the mindset required to envision sustainable solutions beyond classroom exercises.',
  },
  {
    index: '08',
    title: 'Collaboration',
    description: 'Unites students, educators, employers, innovators, and partners under one cohesive vision.',
  },
];

export const ECOSYSTEM_OPPORTUNITY_LINKS = [
  {
    title: 'Students & Parents',
    description: 'Explore Swarnim Academy learning pathways.',
    to: '/academy' as const,
    accent: 'cyan' as EcosystemAccent,
  },
  {
    title: 'Schools & Institutions',
    description: 'Discuss educational programs and campus collaboration.',
    to: '/contact?inquiry=schools' as const,
    accent: 'cyan' as EcosystemAccent,
  },
  {
    title: 'Job Seekers & Employers',
    description: 'Explore recruitment connections through Goinjob.',
    to: '/goinjob' as const,
    accent: 'blue' as EcosystemAccent,
  },
  {
    title: 'Innovators & Tech Companies',
    description: 'Explore original hardware concepts with EasyToShop.',
    to: '/easytoshop' as const,
    accent: 'gold' as EcosystemAccent,
  },
  {
    title: 'Business Partners',
    description: 'Connect regarding strategic Swarnim Inotecs initiatives.',
    to: '/contact?inquiry=partnerships' as const,
    accent: 'gold' as EcosystemAccent,
  },
];
