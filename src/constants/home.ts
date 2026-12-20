import type { RoutePath } from '@/src/types/brand';

export const HOME_ASSETS = {
  astronautLab: '/src/assets/images/swarnim_astronaut_lab_1797663344013.jpg',
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  marsHorizon: '/src/assets/images/swarnim_mars_horizon_1797663343573.jpg',
  academyLab: '/src/assets/images/home_academy_lab_1797664718719.jpg',
  goinjobWorkspace: '/src/assets/images/home_goinjob_workspace_1797664721333.jpg',
  easyToShopShowcase: '/src/assets/images/home_easytoshop_showcase_1797664719453.jpg',
  studioDrone: '/src/assets/images/home_studio_drone_1797664722177.jpg',
  techAiCompute: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  techIotAutomation: '/src/assets/images/home_tech_iot_automation_1797664720283.jpg',
} as const;

export const PURPOSE_GAPS = [
  {
    index: '01',
    title: 'Theory without application',
    description:
      'Students often encounter technical concepts through memorization rather than sufficient hands-on engineering practice.',
  },
  {
    index: '02',
    title: 'Skills disconnected from problems',
    description:
      'Foundational technology learning creates lasting value when directed toward tangible, real-world problem solving.',
  },
  {
    index: '03',
    title: 'Prototypes without pathways',
    description:
      'Promising student and maker creations frequently stall because structured guidance beyond the prototype stage is limited.',
  },
  {
    index: '04',
    title: 'Talent seeking clear opportunity',
    description:
      'Capable individuals need accessible bridges connecting applied skills with meaningful careers and entrepreneurship.',
  },
];

export const TRANSFORMATION_FLOW = [
  'Traditional Learning',
  'Practical Learning',
  'Engineering Mindset',
  'Innovation',
  'Opportunity',
] as const;

export interface EcosystemNodeDetail {
  id: 'academy' | 'goinjob' | 'easytoshop';
  name: string;
  category: string;
  accent: 'cyan' | 'gold' | 'amber';
  purpose: string;
  targetAudience: string;
  offerings: string[];
  ecosystemConnection: string;
  ctaLabel: string;
  route: RoutePath;
}

export const ECOSYSTEM_NODES: EcosystemNodeDetail[] = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    category: 'Technology Education',
    accent: 'cyan',
    purpose:
      'Builds foundational and practical technology capability through structured online and offline learning for students in Classes 6–12.',
    targetAudience: 'Students, parents, schools, and educational institutions.',
    offerings: ['Coding & software', 'AI & robotics', 'Electronics & IoT', 'Drones & practical engineering'],
    ecosystemConnection:
      'Develops the curiosity, engineering habits, and early project portfolios that feed innovation and future career pathways across Swarnim Inotecs.',
    ctaLabel: 'Explore Swarnim Academy',
    route: '/academy',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    category: 'Employment & Careers',
    accent: 'gold',
    purpose:
      'Connects job seekers and skilled professionals with relevant employment opportunities while helping businesses discover suitable talent.',
    targetAudience: 'Job seekers, professionals, employers, recruiters, and local businesses.',
    offerings: ['Job seeker pathways', 'Employer talent discovery', 'Recruitment matching', 'Career connections'],
    ecosystemConnection:
      'Bridges practical technical readiness with real-world employment, linking learners and professionals directly to growing organizations.',
    ctaLabel: 'Explore Goinjob',
    route: '/goinjob',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    category: 'Innovation Marketplace Concept',
    accent: 'amber',
    purpose:
      'Envisions a dedicated marketplace bringing original technology products from students, innovators, and technology companies to broader audiences.',
    targetAudience: 'Student creators, independent innovators, technology companies, and buyers.',
    offerings: ['Robotics & RC concepts', 'Electronics & IoT devices', 'Engineering tools', 'Reviewed hardware products'],
    ecosystemConnection:
      'Explores how promising prototypes created through learning and experimentation may transition toward reviewed, suitable commercial products.',
    ctaLabel: 'Explore EasyToShop',
    route: '/easytoshop',
  },
];

export const JOURNEY_STAGES = [
  {
    number: '01',
    id: 'discover',
    title: 'Discover',
    description: 'Students identify interests, questions, and real-world challenges.',
  },
  {
    number: '02',
    id: 'learn',
    title: 'Learn',
    description: 'Develop foundational and practical software and hardware skills.',
  },
  {
    number: '03',
    id: 'build',
    title: 'Build',
    description: 'Apply knowledge through engineering challenges and practical projects.',
  },
  {
    number: '04',
    id: 'innovate',
    title: 'Innovate',
    description: 'Test, improve, and develop original solutions.',
  },
  {
    number: '05',
    id: 'create',
    title: 'Create',
    description: 'Explore how promising prototypes may become suitable products.',
  },
  {
    number: '06',
    id: 'grow',
    title: 'Grow',
    description: 'Discover opportunities in employment, entrepreneurship, and further innovation.',
  },
] as const;

export interface TechAreaItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  alt?: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  accent: 'cyan' | 'gold' | 'amber';
}

export const TECHNOLOGY_AREAS: TechAreaItem[] = [
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence & Machine Learning',
    description:
      'Applied computer intelligence, data reasoning, and model workflows built responsibly for real-world systems.',
    image: HOME_ASSETS.techAiCompute,
    alt: 'Dark modern artificial intelligence compute research chamber with obsidian server racks',
    layoutSpan: 'wide',
    accent: 'cyan',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    description:
      'Mechanical actuation, articulated motion, sensors, and autonomous control systems bridging code with physical space.',
    image: HOME_ASSETS.roboticsArm,
    alt: 'Precision anodized industrial robotic arm with metallic gold joint rings',
    layoutSpan: 'standard',
    accent: 'gold',
  },
  {
    id: 'electronics',
    name: 'Electronics & Embedded Systems',
    description:
      'Circuit architecture, microcontrollers, PCB design, and firmware engineering at the hardware foundation.',
    image: HOME_ASSETS.circuitMacro,
    alt: 'Macro view of matte dark navy printed circuit board with metallic gold traces',
    layoutSpan: 'standard',
    accent: 'gold',
  },
  {
    id: 'drones-aerospace',
    name: 'Drones & Aerospace Concepts',
    description:
      'Aerial stability, flight dynamics, carbon-fiber airframes, and long-horizon aerospace systems thinking.',
    image: HOME_ASSETS.studioDrone,
    alt: 'Carbon-fiber autonomous research drone suspended inside a dark studio chamber',
    layoutSpan: 'wide',
    accent: 'amber',
  },
  {
    id: 'iot',
    name: 'Internet of Things',
    description:
      'Connected sensors, edge telemetry, and responsive hardware networks linking physical environments with software.',
    image: HOME_ASSETS.techIotAutomation,
    alt: 'Precision machined IoT automation controller module on dark steel rails',
    layoutSpan: 'standard',
    accent: 'cyan',
  },
  {
    id: 'software',
    name: 'Software Engineering',
    description:
      'Structured architecture, clean programming logic, web platforms, and maintainable digital applications.',
    layoutSpan: 'standard',
    accent: 'cyan',
  },
  {
    id: 'automation',
    name: 'Automation',
    description:
      'Streamlined control pipelines reducing repetitive manual tasks across laboratory and industrial workflows.',
    layoutSpan: 'standard',
    accent: 'cyan',
  },
  {
    id: 'product-engineering',
    name: 'Product Engineering',
    description:
      'Translating working engineering concepts through prototyping, enclosure design, testing, and manufacturability review.',
    image: HOME_ASSETS.easyToShopShowcase,
    alt: 'Curated hardware prototypes including autonomous rover, RC chassis, and sensor enclosure',
    layoutSpan: 'wide',
    accent: 'gold',
  },
];

export const STUDIO_ARCHITECTURE_SPECS = [
  { label: 'Model Rotation', detail: '360° orbit inspection planned' },
  { label: 'Camera Controls', detail: 'Damped preset viewpoints planned' },
  { label: 'Zoom', detail: 'Detail focus framing planned' },
  { label: 'Exploded Views', detail: 'Assembly breakdown planned' },
  { label: 'Component Hotspots', detail: 'Annotated subsystem nodes planned' },
  { label: 'Illumination', detail: 'Physically based studio rig planned' },
] as const;

export interface ProjectConceptItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

export const PROJECT_CONCEPT_CATEGORIES = [
  'All',
  'Robotics',
  'Drones',
  'Electronics',
  'IoT',
] as const;

export type ProjectConceptCategory = (typeof PROJECT_CONCEPT_CATEGORIES)[number];

/**
 * Clearly labeled illustrative concepts—zero fabricated student names, awards, outcomes, or sales.
 */
export const ILLUSTRATIVE_PROJECTS: ProjectConceptItem[] = [
  {
    id: 'rover-concept',
    title: 'Modular Autonomous Rover Concept',
    category: 'Robotics',
    description:
      'An illustrative chassis and sensor integration concept demonstrating obstacle navigation, motor control, and embedded software logic.',
    image: HOME_ASSETS.easyToShopShowcase,
    alt: 'Dark studio lineup featuring a compact wheeled autonomous robot and RC rover chassis',
  },
  {
    id: 'aerial-mapping-concept',
    title: 'Carbon-Fiber Aerial Platform Study',
    category: 'Drones',
    description:
      'An illustrative drone architecture study exploring lightweight airframe design, gimbal stabilization, and flight telemetry fundamentals.',
    image: HOME_ASSETS.studioDrone,
    alt: 'Autonomous carbon-fiber research quadcopter suspended in a dark chamber',
  },
  {
    id: 'embedded-controller-concept',
    title: 'Custom Microcontroller Board Concept',
    category: 'Electronics',
    description:
      'An illustrative printed circuit layout highlighting clean signal routing, power regulation, and modular header connectivity.',
    image: HOME_ASSETS.circuitMacro,
    alt: 'Macro view of matte dark navy PCB with metallic gold traces',
  },
  {
    id: 'sensor-node-concept',
    title: 'Connected Telemetry Node Study',
    category: 'IoT',
    description:
      'An illustrative industrial enclosure study pairing rugged aluminum heat dissipation with low-power connected sensor interfaces.',
    image: HOME_ASSETS.techIotAutomation,
    alt: 'Machined aluminum IoT controller module with braided dark cabling',
  },
];

export const STRATEGIC_FOCUS_AREAS = [
  'Practical technology education',
  'Hardware and software innovation',
  'Career opportunities',
  'Original product development',
  'Entrepreneurship',
  'Future-ready capabilities',
] as const;

export const OPPORTUNITY_PATHWAYS = [
  {
    id: 'students-parents',
    title: 'Students & Parents',
    description: 'Explore practical technology education through Swarnim Academy.',
    ctaLabel: 'Visit Swarnim Academy',
    to: '/academy' as const,
    accent: 'cyan' as const,
  },
  {
    id: 'schools-institutions',
    title: 'Schools & Institutions',
    description: 'Explore school programs and educational collaboration.',
    ctaLabel: 'Collaborate With Us',
    to: '/contact?inquiry=schools' as const,
    accent: 'gold' as const,
  },
  {
    id: 'job-seekers-employers',
    title: 'Job Seekers & Employers',
    description: 'Explore employment and recruitment opportunities via Goinjob.',
    ctaLabel: 'Visit Goinjob',
    to: '/goinjob' as const,
    accent: 'gold' as const,
  },
  {
    id: 'innovators-companies',
    title: 'Innovators & Technology Companies',
    description: 'Explore original technology products and innovation marketplace opportunities.',
    ctaLabel: 'Explore EasyToShop',
    to: '/easytoshop' as const,
    accent: 'amber' as const,
  },
  {
    id: 'business-partners',
    title: 'Business Partners',
    description: 'Explore collaboration opportunities with Swarnim Inotecs.',
    ctaLabel: 'Start a Conversation',
    to: '/contact?inquiry=partnerships' as const,
    accent: 'cyan' as const,
  },
] as const;
