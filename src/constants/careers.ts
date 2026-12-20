import type {
  CareerCulturePrinciple,
  CareerDomain,
  CareerPhilosophyTheme,
  JobOpening,
} from '@/src/types/careers';

export const CAREERS_ASSETS = {
  heroEngineers: '/src/assets/images/careers_hero_engineers_1797674996593.jpg',
  cultureCollab: '/src/assets/images/careers_culture_collab_1797674997155.jpg',
  softwareDomain: '/src/assets/images/innovation_software_env_1797667600031.jpg',
  aiDomain: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  roboticsDomain: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  educationDomain: '/src/assets/images/home_academy_lab_1797664718719.jpg',
  productDomain: '/src/assets/images/easytoshop_prototype_vs_product_1797667383285.jpg',
  businessDomain: '/src/assets/images/goinjob_employers_hiring_1797665389103.jpg',
  closingWorkspace: '/src/assets/images/goinjob_vision_future_1797665387908.jpg',
} as const;

export const CAREER_PHILOSOPHY_THEMES: readonly CareerPhilosophyTheme[] = [
  {
    index: '01',
    title: 'Innovation',
    description: 'Explore original ideas and creative technological approaches.',
  },
  {
    index: '02',
    title: 'Continuous Learning',
    description: 'Encourage the development of new technical and professional capabilities.',
  },
  {
    index: '03',
    title: 'Practical Engineering',
    description: 'Connect technical knowledge with meaningful problem-solving.',
  },
  {
    index: '04',
    title: 'Collaboration',
    description: 'Bring different skills and perspectives together.',
  },
  {
    index: '05',
    title: 'Purpose',
    description: 'Contribute toward education, innovation, employment, and entrepreneurship.',
  },
] as const;

export const CULTURE_PRINCIPLES: readonly CareerCulturePrinciple[] = [
  {
    title: 'Independent Thinking',
    description: 'Approaching challenges thoughtfully rather than following habits blindly.',
  },
  {
    title: 'Creativity',
    description: 'Pairing structured engineering rigor with open-minded exploration.',
  },
  {
    title: 'Technical Curiosity',
    description: 'Staying eager to understand how modern software and hardware systems evolve.',
  },
  {
    title: 'Professional Responsibility',
    description: 'Taking honest ownership of decisions, quality, and commitments.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Treating feedback and iteration as natural parts of building well.',
  },
  {
    title: 'Respectful Teamwork',
    description: 'Valuing diverse backgrounds, clear communication, and shared accountability.',
  },
  {
    title: 'Practical Experimentation',
    description: 'Testing assumptions carefully before scaling ideas outward.',
  },
  {
    title: 'Ethical Innovation',
    description: 'Keeping safety, transparency, and human usefulness at the center of work.',
  },
] as const;

export const CAREER_DOMAINS: readonly CareerDomain[] = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    description: 'Application development, digital platforms, and software systems.',
    capabilities: ['Web Platforms', 'System Architecture', 'Quality & Accessibility'],
    image: CAREERS_ASSETS.softwareDomain,
    imageAlt: 'Dark software engineering workstation showing structured application layouts.',
    inquiryParam: 'Software Engineering',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description: 'Intelligent applications, data-driven solutions, and machine learning exploration.',
    capabilities: ['Applied ML', 'Data Pipelines', 'Responsible AI Design'],
    image: CAREERS_ASSETS.aiDomain,
    imageAlt: 'Conceptual computing architecture representing artificial intelligence development.',
    inquiryParam: 'Artificial Intelligence',
  },
  {
    id: 'robotics-electronics',
    title: 'Robotics and Electronics',
    description: 'Hardware exploration, embedded systems, practical engineering, and robotics concepts.',
    capabilities: ['Embedded Systems', 'Sensors & Actuators', 'Prototype Integration'],
    image: CAREERS_ASSETS.roboticsDomain,
    imageAlt: 'Articulated robotic arm photographed in dramatic dark studio lighting.',
    inquiryParam: 'Robotics and Electronics',
  },
  {
    id: 'technology-education',
    title: 'Technology Education',
    description: 'Coding instruction, robotics learning, educational content, and practical project guidance.',
    capabilities: ['Curriculum Design', 'Hands-On Mentoring', 'STEM Facilitation'],
    image: CAREERS_ASSETS.educationDomain,
    imageAlt: 'Modern technology education studio representing practical learning guidance.',
    inquiryParam: 'Technology Education',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    description: 'Product design, user experience, engineering concepts, and innovation.',
    capabilities: ['UX & Interface Design', 'Concept Prototyping', 'Product Review'],
    image: CAREERS_ASSETS.productDomain,
    imageAlt: 'Studio comparison showing experimental hardware alongside a refined product enclosure.',
    inquiryParam: 'Product Development',
  },
  {
    id: 'business-operations',
    title: 'Business and Operations',
    description: 'Business development, partnerships, operations, marketing, and professional collaboration.',
    capabilities: ['Strategic Partnerships', 'Operations Planning', 'Ecosystem Outreach'],
    image: CAREERS_ASSETS.businessDomain,
    imageAlt: 'Focused business leaders collaborating around a dark glass conference table.',
    inquiryParam: 'Business and Operations',
  },
] as const;

/**
 * Verified open roles only. Intentionally empty until confirmed vacancies are supplied.
 */
export const PUBLISHED_JOB_OPENINGS: readonly JobOpening[] = [] as const;
