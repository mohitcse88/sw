/**
 * Centralized, typed content and product showcase configuration for EasyToShop (/easytoshop).
 * Strictly avoids fabricated prices, discounts, ratings, stock counts, sales claims,
 * unverified certifications, partnerships, or invented store URLs.
 */

export const EASYTOSHOP_EXTERNAL_URL: string | null = null;

export function getEasyToShopLink(inquiryTopic: 'creators' | 'partnerships' | 'general' = 'general'): {
  href: string;
  isExternal: boolean;
} {
  if (EASYTOSHOP_EXTERNAL_URL) {
    return { href: EASYTOSHOP_EXTERNAL_URL, isExternal: true };
  }
  return { href: `/contact?inquiry=${inquiryTopic}`, isExternal: false };
}

export const EASYTOSHOP_ASSETS = {
  heroShowroom: '/src/assets/images/easytoshop_hero_showroom_1797667384656.jpg',
  heroShowroomAlt:
    'Dark navy technology innovation showroom displaying a robotic rover, articulated robotic arm, microcontroller prototype, IoT device, and carbon-fiber drone on gold-trimmed metallic plinths.',
  prototypeVsProduct: '/src/assets/images/easytoshop_prototype_vs_product_1797667383285.jpg',
  prototypeVsProductAlt:
    'Side-by-side studio comparison of an exposed matte-black PCB hardware prototype and a refined anodized aluminum enclosure with metallic gold bevels.',
  roverInspection: '/src/assets/images/easytoshop_rover_inspection_1797667385854.jpg',
  roverInspectionAlt:
    'Three-quarter studio photograph of an autonomous educational robotic rover vehicle resting on a dark brushed-steel turntable.',
  studioClosing: '/src/assets/images/easytoshop_studio_closing_1797667387071.jpg',
  studioClosingAlt:
    'Wide architectural view of a calm engineering product-development studio at blue hour with tungsten lamps, robotic arm, drone cradle, and precision tools.',
  // Verified existing studio assets reused for category & product showcase surfaces
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  roboticsArmAlt: 'Precision articulated educational robotic arm mounted in a dark studio.',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  circuitMacroAlt: 'Macro photograph of a precision dark printed circuit board and soldered microelectronics.',
  iotAutomation: '/src/assets/images/home_tech_iot_automation_1797664720283.jpg',
  iotAutomationAlt: 'Compact connected IoT hardware and smart automation modules on a dark desk.',
  studioDrone: '/src/assets/images/home_studio_drone_1797664722177.jpg',
  studioDroneAlt: 'Sleek matte-black educational drone photographed in a controlled dark studio.',
  aiCompute: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  aiComputeAlt: 'High-density dark metallic engineering hardware and compute modules.',
  showcaseRoom: '/src/assets/images/home_easytoshop_showcase_1797664719453.jpg',
  showcaseRoomAlt: 'Refined dark technology product display inside an innovation showroom.',
} as const;

export const EASYTOSHOP_HERO_CONTENT = {
  eyebrow: 'EASYTOSHOP · INNOVATION MARKETPLACE',
  headline: 'Where ideas become real products.',
  description:
    'Discover original technology creations from students, innovators, and technology companies, and explore how promising ideas may evolve into meaningful products.',
  primaryCta: 'Explore Innovations',
  secondaryCta: 'Become a Creator',
  motto: 'Create · Innovate · Commercialize',
} as const;

export const EASYTOSHOP_INTRO_CONTENT = {
  kicker: 'ABOUT THE MARKETPLACE',
  title: 'Not just products. Original innovations.',
  paragraphs: [
    'EasyToShop is an innovation marketplace concept developed within Swarnim Inotecs to showcase original technology products created by students, independent innovators, and technology companies.',
    'Its vision is to connect practical creativity with suitable commercial opportunities—encouraging creators to build solutions defined by originality, functional value, and thoughtful engineering rather than generic consumer merchandise.',
  ],
  comparisonLabels: [
    {
      label: 'Working Prototype',
      detail: 'Exposed circuitry, iterative mounting, and experimental validation focused on proving a concept.',
    },
    {
      label: 'Prepared Product Concept',
      detail: 'Refined enclosure, clear documentation, and structured review before any commercial consideration.',
    },
  ],
  note: 'Showcasing a concept or prototype does not indicate that it is currently approved or available for purchase.',
} as const;

export const EASYTOSHOP_CHALLENGE_CONTENT = {
  kicker: 'WHY EASYTOSHOP EXISTS',
  title: 'Great ideas deserve a pathway forward.',
  description:
    'Moving from an early engineering experiment to a dependable product involves structured refinement, review, and clear pathways to discovery.',
  challenges: [
    {
      id: 'development',
      title: 'Promising student projects need further development',
      description:
        'Classroom prototypes and competition builds often demonstrate genuine ingenuity yet require engineering refinement before wider use.',
    },
    {
      id: 'visibility',
      title: 'Innovators need credible ways to showcase creations',
      description:
        'Independent builders and small engineering teams benefit from a dedicated space focused on original technology rather than mass retail clutter.',
    },
    {
      id: 'preparation',
      title: 'Original products require testing and preparation',
      description:
        'Safety, quality expectations, ownership clarity, and documentation must be addressed carefully before commercialization is considered.',
    },
    {
      id: 'discovery',
      title: 'Customers seek meaningful original solutions',
      description:
        'People and organizations interested in purposeful technology benefit from discovering thoughtful creations with transparent development stories.',
    },
  ],
  transformationStages: [
    {
      label: 'Concept',
      note: 'Original idea and intended use',
    },
    {
      label: 'Prototype',
      note: 'Functional build and testing',
    },
    {
      label: 'Innovation',
      note: 'Refined capability and review',
    },
    {
      label: 'Product Opportunity',
      note: 'Potential commercial pathway',
    },
  ],
  disclaimer:
    'Progression between stages depends on structured review, quality readiness, and appropriate authorization—not automatic commercial acceptance.',
} as const;

export type ProductCategoryId =
  | 'robotics'
  | 'electronics'
  | 'iot'
  | 'automation'
  | 'engineering-tools'
  | 'drones-emerging';

export interface ProductCategoryItem {
  id: ProductCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  examples: readonly string[];
}

export const PRODUCT_CATEGORIES: readonly ProductCategoryItem[] = [
  {
    id: 'robotics',
    label: 'Robotics',
    shortLabel: 'Robotics',
    description:
      'Original robotic platforms and learning kits built to explore motion, sensing, control, and practical assistance.',
    image: EASYTOSHOP_ASSETS.roboticsArm,
    imageAlt: EASYTOSHOP_ASSETS.roboticsArmAlt,
    examples: [
      'Educational robots',
      'Robotic vehicles',
      'Robotic helpers',
      'Original robotics concepts',
    ],
  },
  {
    id: 'electronics',
    label: 'Electronics',
    shortLabel: 'Electronics',
    description:
      'Custom circuitry, microcontroller builds, and practical hardware systems developed through hands-on electrical engineering.',
    image: EASYTOSHOP_ASSETS.circuitMacro,
    imageAlt: EASYTOSHOP_ASSETS.circuitMacroAlt,
    examples: [
      'Electronic devices',
      'Circuit-based products',
      'Microcontroller-enabled devices',
      'Engineering hardware',
    ],
  },
  {
    id: 'iot',
    label: 'Internet of Things',
    shortLabel: 'IoT',
    description:
      'Connected sensing and monitoring devices linking physical environments with clear software telemetry.',
    image: EASYTOSHOP_ASSETS.iotAutomation,
    imageAlt: EASYTOSHOP_ASSETS.iotAutomationAlt,
    examples: [
      'Connected devices',
      'Smart monitoring products',
      'IoT solutions',
      'Intelligent sensors',
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    shortLabel: 'Automation',
    description:
      'Practical control assemblies and smart automation systems intended to simplify everyday technical workflows.',
    image: EASYTOSHOP_ASSETS.showcaseRoom,
    imageAlt: EASYTOSHOP_ASSETS.showcaseRoomAlt,
    examples: [
      'Smart automation systems',
      'Control devices',
      'Practical automation tools',
    ],
  },
  {
    id: 'engineering-tools',
    label: 'Engineering Tools',
    shortLabel: 'Engineering Tools',
    description:
      'Purpose-built bench accessories, modular learning equipment, and thoughtful hardware tools for makers and labs.',
    image: EASYTOSHOP_ASSETS.aiCompute,
    imageAlt: EASYTOSHOP_ASSETS.aiComputeAlt,
    examples: [
      'Original engineering accessories',
      'Educational technology equipment',
      'Useful hardware solutions',
    ],
  },
  {
    id: 'drones-emerging',
    label: 'Drones & Emerging Technologies',
    shortLabel: 'Drones & Emerging',
    description:
      'Reviewed educational aerial platforms and exploratory engineering concepts investigating emerging capabilities.',
    image: EASYTOSHOP_ASSETS.studioDrone,
    imageAlt: EASYTOSHOP_ASSETS.studioDroneAlt,
    examples: [
      'Suitable educational drone products',
      'Reviewed technology prototypes',
      'Original emerging technology concepts',
    ],
  },
];

export type DevelopmentStatus =
  | 'Concept'
  | 'Prototype'
  | 'Under Development'
  | 'Under Review'
  | 'Approved Product'
  | 'Available for Purchase';

export const ALL_DEVELOPMENT_STATUSES: readonly DevelopmentStatus[] = [
  'Concept',
  'Prototype',
  'Under Development',
  'Under Review',
  'Approved Product',
  'Available for Purchase',
];

export interface InnovationItem {
  id: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  shortPurpose: string;
  fullDescription: string;
  status: DevelopmentStatus;
  /** Distinguishes placeholder illustrative concepts from confirmed real products */
  isIllustrative: boolean;
  /** Only populate when creator attribution is formally authorized */
  creatorAttribution: string;
  image: string;
  imageAlt: string;
  focusAreas: readonly string[];
  reviewNote: string;
}

export const INNOVATION_ITEMS: readonly InnovationItem[] = [
  {
    id: 'autonomous-educational-rover',
    name: 'Autonomous Educational Robotic Car',
    category: 'robotics',
    categoryLabel: 'Robotics',
    shortPurpose:
      'Illustrative rover concept designed to teach navigation, sensor fusion, and embedded control logic.',
    fullDescription:
      'An illustrative example of how a student-built autonomous rover could evolve through iterative chassis design, optical sensing, and obstacle-avoidance software. Shown solely to demonstrate the type of robotics innovation EasyToShop aims to highlight.',
    status: 'Concept',
    isIllustrative: true,
    creatorAttribution: 'Illustrative Concept — No individual creator assigned',
    image: EASYTOSHOP_ASSETS.roverInspection,
    imageAlt: EASYTOSHOP_ASSETS.roverInspectionAlt,
    focusAreas: ['Autonomous navigation concepts', 'Modular chassis engineering', 'Optical & distance sensing'],
    reviewNote: 'Illustrative concept only. Not an approved product or purchasable listing.',
  },
  {
    id: 'smart-home-automation-prototype',
    name: 'Smart Home Automation Prototype',
    category: 'automation',
    categoryLabel: 'Automation',
    shortPurpose:
      'Illustrative controller exploring safe, local-first scheduling for everyday lighting and appliances.',
    fullDescription:
      'An illustrative automation concept illustrating how microcontroller logic, relay isolation, and clean enclosure design can come together in a practical home control unit. Any future electrical device requires thorough safety evaluation before commercial consideration.',
    status: 'Prototype',
    isIllustrative: true,
    creatorAttribution: 'Illustrative Concept — No individual creator assigned',
    image: EASYTOSHOP_ASSETS.showcaseRoom,
    imageAlt: EASYTOSHOP_ASSETS.showcaseRoomAlt,
    focusAreas: ['Control electronics', 'Enclosure ergonomics', 'Electrical safety evaluation'],
    reviewNote: 'Illustrative concept only. Not an approved product or purchasable listing.',
  },
  {
    id: 'iot-environmental-monitor',
    name: 'IoT Environmental Monitoring Device',
    category: 'iot',
    categoryLabel: 'Internet of Things',
    shortPurpose:
      'Illustrative connected sensor node examining ambient temperature, humidity, and air metrics for classrooms.',
    fullDescription:
      'An illustrative IoT concept focused on compact sensor packaging, low-power telemetry, and clear readings suitable for educational labs or workspace experimentation. Represents potential environmental monitoring ideas rather than a stocked item.',
    status: 'Under Development',
    isIllustrative: true,
    creatorAttribution: 'Illustrative Concept — No individual creator assigned',
    image: EASYTOSHOP_ASSETS.iotAutomation,
    imageAlt: EASYTOSHOP_ASSETS.iotAutomationAlt,
    focusAreas: ['Sensor calibration', 'Low-power connected hardware', 'Compact industrial enclosure'],
    reviewNote: 'Illustrative concept only. Not an approved product or purchasable listing.',
  },
  {
    id: 'educational-robotic-arm',
    name: 'Educational Robotic Arm',
    category: 'robotics',
    categoryLabel: 'Robotics',
    shortPurpose:
      'Illustrative desktop manipulator exploring inverse kinematics, joint precision, and guided programming.',
    fullDescription:
      'An illustrative multi-axis robotic arm intended to demonstrate how articulated mechanisms can transition from initial lab prototypes into refined educational hardware—subject to mechanical safety, durability, and documentation reviews.',
    status: 'Under Review',
    isIllustrative: true,
    creatorAttribution: 'Illustrative Concept — No individual creator assigned',
    image: EASYTOSHOP_ASSETS.roboticsArm,
    imageAlt: EASYTOSHOP_ASSETS.roboticsArmAlt,
    focusAreas: ['Articulated mechanics', 'Motion control fundamentals', 'Mechanical safety review'],
    reviewNote: 'Illustrative concept only. Not an approved product or purchasable listing.',
  },
  {
    id: 'electronic-engineering-tool',
    name: 'Electronic Engineering Tool',
    category: 'electronics',
    categoryLabel: 'Electronics',
    shortPurpose:
      'Illustrative modular workbench board designed to help learners prototype, test, and inspect circuits cleanly.',
    fullDescription:
      'An illustrative engineering tool concept bringing together accessible test headers, clear silkscreen labeling, and protective circuitry to support disciplined hardware learning. Highlighted to represent practical electronics innovations.',
    status: 'Concept',
    isIllustrative: true,
    creatorAttribution: 'Illustrative Concept — No individual creator assigned',
    image: EASYTOSHOP_ASSETS.circuitMacro,
    imageAlt: EASYTOSHOP_ASSETS.circuitMacroAlt,
    focusAreas: ['Modular PCB architecture', 'Bench prototyping utility', 'Durable hardware layout'],
    reviewNote: 'Illustrative concept only. Not an approved product or purchasable listing.',
  },
];

export interface InspectionHotspot {
  id: string;
  label: string;
  subsystem: string;
  description: string;
  /** Percentage position relative to the rover studio image container */
  x: number;
  y: number;
}

export const ROVER_INSPECTION_HOTSPOTS: readonly InspectionHotspot[] = [
  {
    id: 'lidar-dome',
    label: 'Optical Sensing Dome',
    subsystem: 'Perception Concept',
    description:
      'Represents a top-mounted distance-scanning module enabling spatial awareness and obstacle mapping experiments in educational robotics.',
    x: 47,
    y: 26,
  },
  {
    id: 'stereo-camera',
    label: 'Stereo Vision Array',
    subsystem: 'Computer Vision',
    description:
      'Dual-lens optical head illustrating how depth estimation and visual recognition workflows can be integrated into compact research platforms.',
    x: 58,
    y: 20,
  },
  {
    id: 'front-camera',
    label: 'Front Inspection Module',
    subsystem: 'Embedded Imaging',
    description:
      'Low-profile forward camera housing positioned to evaluate line-of-sight navigation and close-range inspection tasks.',
    x: 38,
    y: 41,
  },
  {
    id: 'chassis-deck',
    label: 'Modular Top Deck',
    subsystem: 'Mechanical Structure',
    description:
      'Flat mounting platform with standardized anchor points designed so students and engineers can swap sensors and enclosures cleanly.',
    x: 63,
    y: 33,
  },
  {
    id: 'suspension',
    label: 'Articulated Suspension',
    subsystem: 'Drivetrain & Stability',
    description:
      'Independent coil-over linkage concept intended to keep onboard sensors steady across uneven classroom and outdoor test surfaces.',
    x: 55,
    y: 53,
  },
];

export interface ProductJourneyStage {
  stage: number;
  title: string;
  description: string;
}

export const PROTOTYPE_TO_PRODUCT_STAGES: readonly ProductJourneyStage[] = [
  {
    stage: 1,
    title: 'Discover',
    description: 'Identify a meaningful problem or original idea.',
  },
  {
    stage: 2,
    title: 'Design',
    description: 'Develop a preliminary product concept and define its intended purpose.',
  },
  {
    stage: 3,
    title: 'Build',
    description: 'Create an initial functional prototype.',
  },
  {
    stage: 4,
    title: 'Test',
    description: 'Check functionality and identify limitations.',
  },
  {
    stage: 5,
    title: 'Improve',
    description: 'Refine the product through practical experimentation.',
  },
  {
    stage: 6,
    title: 'Review',
    description: 'Assess originality, ownership, safety, quality, and potential suitability.',
  },
  {
    stage: 7,
    title: 'Prepare',
    description: 'Explore manufacturing, packaging, documentation, and commercial requirements where appropriate.',
  },
  {
    stage: 8,
    title: 'Commercial Opportunity',
    description: 'Suitable approved products may potentially be listed or introduced to customers.',
  },
];

export const STUDENT_CREATOR_CONTENT = {
  kicker: 'FOR STUDENT CREATORS',
  title: 'Your project could be the beginning of something bigger.',
  description:
    'Swarnim Academy students working on original robotics, software, electronics, and engineering projects may explore thoughtful pathways beyond the classroom. Learning and curiosity remain valuable on their own—whether or not a project ever enters commercial review.',
  opportunities: [
    'Showcasing an innovative project',
    'Receiving appropriate development feedback',
    'Improving a functional prototype',
    'Exploring product engineering',
    'Understanding product-development requirements',
    'Exploring suitable commercialization pathways',
  ],
  safeguardNote:
    'For minors, any potential commercial participation requires appropriate guardian consent, clear ownership understanding, structured review, and adherence to applicable requirements.',
  ctaLabel: 'Explore Creator Opportunities',
} as const;

export const TECH_COMPANY_CONTENT = {
  kicker: 'FOR TECHNOLOGY COMPANIES',
  title: 'Give original technology products greater visibility.',
  description:
    'EasyToShop is envisioned as a focused showcase where engineering teams and technology businesses developing unique hardware or software-enabled products can connect with audiences who value original technology.',
  collaborationAreas: [
    'Original hardware products',
    'Robotics solutions',
    'Electronic innovations',
    'IoT technology',
    'Smart automation',
    'Engineering equipment',
    'Emerging technologies',
  ],
  requirements: [
    'Ownership or authorization to commercialize the product',
    'Appropriate product information and documentation',
    'Safety and quality considerations',
    'Commercial suitability review',
  ],
  disclaimer:
    'Swarnim Inotecs does not claim pre-existing manufacturing facilities, distribution networks, or verified supplier partnerships through this overview.',
  ctaLabel: 'Discuss Technology Partnership',
} as const;

export const CUSTOMER_EXPERIENCE_CONTENT = {
  kicker: 'FOR CUSTOMERS & ORGANIZATIONS',
  title: 'Discover meaningful technology creations.',
  description:
    'As EasyToShop matures, customers and organizations may explore suitable approved original products developed by student creators, independent innovators, and technology companies.',
  values: [
    {
      title: 'Creative Engineering',
      detail: 'Explore purposeful solutions conceived by makers focused on real technical problems.',
    },
    {
      title: 'Original Hardware',
      detail: 'Discover thoughtful robotics, electronics, IoT, and engineering tools rather than generic retail goods.',
    },
    {
      title: 'Supporting Innovation',
      detail: 'Encourage disciplined product craft from emerging creators and independent technology teams.',
    },
    {
      title: 'Story Behind the Build',
      detail: 'Understand how concepts evolved through prototyping, testing, and structured review.',
    },
  ],
  ctaLabel: 'Explore Innovation Showcase',
  visitMarketplaceLabel: 'Visit Marketplace',
} as const;

export const REVIEW_PRINCIPLES_CONTENT = {
  kicker: 'RESPONSIBLE INNOVATION',
  title: 'Innovation with responsibility.',
  description:
    'Not every prototype belongs in a marketplace. The principles below represent proposed review considerations guiding how EasyToShop intends to evaluate future product participation.',
  principles: [
    {
      title: 'Product Safety',
      detail: 'Checking for hazards across electrical, mechanical, battery, and intended usage conditions.',
    },
    {
      title: 'Functional Testing',
      detail: 'Evaluating whether a creation performs reliably according to its stated purpose.',
    },
    {
      title: 'Quality Expectations',
      detail: 'Assessing build integrity, materials, and practical durability appropriate to the product type.',
    },
    {
      title: 'Accurate Descriptions',
      detail: 'Ensuring capabilities, development stage, and limitations are stated clearly and honestly.',
    },
    {
      title: 'Clear Ownership',
      detail: 'Confirming who created the work and who holds rights to showcase or commercialize it.',
    },
    {
      title: 'Intellectual Property',
      detail: 'Respecting originality and avoiding unauthorized copies or infringed designs.',
    },
    {
      title: 'Appropriate Authorizations',
      detail: 'Verifying necessary permissions for third-party components, software, or branding.',
    },
    {
      title: 'Guardian Involvement',
      detail: 'Requiring informed parent or guardian participation and consent whenever minors are involved.',
    },
    {
      title: 'Transparent Commercial Terms',
      detail: 'Communicating expectations clearly prior to any formal participation arrangement.',
    },
  ],
  disclaimer:
    'These items reflect proposed review principles only and do not represent finalized policies, third-party certifications, testing laboratories, regulatory approvals, or commercial warranties.',
} as const;

export const ECOSYSTEM_CONNECTION_CONTENT = {
  kicker: 'SWARNIM INOTECS ECOSYSTEM',
  title: 'A connected pathway from learning to creation.',
  description:
    'Within Swarnim Inotecs, three complementary verticals connect education, original product innovation, and employment—supporting multiple outcomes depending on each person’s goals.',
  outcomes: [
    'Further learning',
    'Engineering development',
    'Employment',
    'Entrepreneurship',
    'Potential product commercialization',
  ],
  pillars: [
    {
      id: 'academy',
      name: 'Swarnim Academy',
      role: 'Education & Project Development',
      description: 'Practical technology learning and hands-on project development for students, parents, and schools.',
      href: '/academy',
    },
    {
      id: 'easytoshop',
      name: 'EasyToShop',
      role: 'Innovation Marketplace Concept',
      description: 'Potential showcase and commercial opportunities for suitable approved original technology products.',
      href: '/easytoshop',
      isCurrent: true,
    },
    {
      id: 'goinjob',
      name: 'Goinjob',
      role: 'Employment & Careers',
      description: 'Employment discovery and professional opportunities connecting talent with employers.',
      href: '/goinjob',
    },
  ],
  ctaLabel: 'Explore the Complete Ecosystem',
  ctaHref: '/ecosystem',
} as const;

export interface MarketplaceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EASYTOSHOP_FAQS: readonly MarketplaceFaqItem[] = [
  {
    id: 'what-is-easytoshop',
    question: 'What is EasyToShop?',
    answer:
      'EasyToShop is the innovation marketplace business vertical of Swarnim Inotecs. It is conceived as a focused showcase and potential commercial avenue for original technology products created by students, independent innovators, and technology companies.',
  },
  {
    id: 'what-kinds-of-products',
    question: 'What kinds of products may participate?',
    answer:
      'EasyToShop focuses exclusively on original technology creations rather than general consumer merchandise. Potential categories include robotics, educational kits, electronics, IoT devices, smart automation systems, engineering tools, and suitable educational drone or emerging technology concepts.',
  },
  {
    id: 'academy-students-showcase',
    question: 'Can Swarnim Academy students showcase their projects?',
    answer:
      'The concept encourages Swarnim Academy students to explore showcasing original projects and receiving development feedback. However, showcasing is distinct from commercial sale—learning remains valuable even when a project never becomes a commercial product.',
  },
  {
    id: 'tech-companies-submit',
    question: 'Can technology companies submit original products?',
    answer:
      'Technology companies and engineering teams interested in future collaboration can reach out through the Swarnim Inotecs contact page to discuss original hardware, robotics, electronics, IoT, or automation solutions.',
  },
  {
    id: 'can-every-prototype-be-sold',
    question: 'Can every prototype be sold?',
    answer:
      'No. A working prototype is not automatically ready or approved for sale. Participation as a commercial product requires appropriate safety, quality, ownership, documentation, and commercial suitability review.',
  },
  {
    id: 'how-suitability-reviewed',
    question: 'How will product suitability be reviewed?',
    answer:
      'Proposed review considerations include product safety, functional testing, quality expectations, accurate descriptions, ownership clarity, intellectual property respect, authorizations, and guardian involvement where minors are concerned. Final operational review policies have not yet been published.',
  },
  {
    id: 'where-to-find-products',
    question: 'Where can customers find available products?',
    answer:
      'This corporate showcase page introduces the EasyToShop concept and displays clearly labeled illustrative ideas only—no live checkout, prices, or purchasable inventory are offered here. Interested visitors can contact Swarnim Inotecs for future availability updates.',
  },
  {
    id: 'student-permissions',
    question: 'What permissions are required for student-created products?',
    answer:
      'For any student-created project involving minors, potential showcasing or commercial consideration must involve informed parent or guardian consent, clear ownership understanding, structured review, and compliance with applicable requirements.',
  },
];

export const EASYTOSHOP_CTA_CONTENT = {
  kicker: 'START A CONVERSATION',
  title: 'Every invention begins with an idea.',
  description:
    'Explore how creativity, practical engineering, and original innovation can become meaningful possibilities for tomorrow’s technology creators.',
  primaryCta: 'Explore Creator Opportunities',
  secondaryCta: 'Discuss a Technology Partnership',
} as const;
