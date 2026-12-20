import type {
  CollaborationStep,
  EcosystemVisionNode,
  FutureAmbition,
  LaunchSequenceScene,
  MissionPillar,
  ResponsiblePrinciple,
  RoadmapHorizon,
  VisionEvolutionStage,
} from '@/src/types/vision';

export const VISION_ASSETS = {
  heroAstronautFacility: '/src/assets/images/vision_hero_astronaut_facility_1797674531863.jpg',
  rocketPrep: '/src/assets/images/vision_rocket_prep_1797674533529.jpg',
  rocketIgnition: '/src/assets/images/vision_rocket_ignition_1797674533094.jpg',
  rocketAscent: '/src/assets/images/vision_rocket_ascent_1797674533649.jpg',
  earthOrbit: '/src/assets/images/vision_earth_orbit_1797674536329.jpg',
  marsFrontier: '/src/assets/images/vision_mars_frontier_1797674537215.jpg',
  academyLab: '/src/assets/images/home_academy_lab_1797664718719.jpg',
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  aiCompute: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  softwareEnv: '/src/assets/images/innovation_software_env_1797667600031.jpg',
  prototypeVsProduct: '/src/assets/images/easytoshop_prototype_vs_product_1797667383285.jpg',
  goinjobWorkspace: '/src/assets/images/home_goinjob_workspace_1797664721333.jpg',
  goinjobVision: '/src/assets/images/goinjob_vision_future_1797665387908.jpg',
  humanoidRobotics: '/src/assets/images/innovation_humanoid_robotics_1797667600385.jpg',
  innovationLab: '/src/assets/images/innovation_hero_lab_1797667600193.jpg',
  ecosystemNetwork: '/src/assets/images/ecosystem_hero_network_1797665046444.jpg',
  aerospaceHorizon: '/src/assets/images/innovation_aerospace_horizon_1797667599970.jpg',
  humanPotential: '/src/assets/images/hero_human_potential_1797664528315.jpg',
  beyondBoundaries: '/src/assets/images/hero_beyond_boundaries_1797664530385.jpg',
  workspaceCreation: '/src/assets/images/projects_workspace_creation_1797674036424.jpg',
  roverInspection: '/src/assets/images/easytoshop_rover_inspection_1797667385854.jpg',
} as const;

export const MISSION_CONTENT = {
  eyebrow: 'OUR MISSION',
  heading: 'Empowering people to create technology.',
  statement:
    'To make practical technology learning accessible, develop future-ready capabilities, encourage original innovation, and connect people with meaningful opportunities through education, engineering, employment, and enterprise.',
} as const;

export const MISSION_PILLARS: readonly MissionPillar[] = [
  {
    index: '01',
    title: 'Accessible Learning',
    description:
      'Create opportunities for students to explore technology through online and offline learning.',
  },
  {
    index: '02',
    title: 'Practical Engineering',
    description:
      'Encourage hands-on development across software, hardware, robotics, and electronics.',
  },
  {
    index: '03',
    title: 'Meaningful Innovation',
    description:
      'Support curiosity, experimentation, and original problem-solving.',
  },
  {
    index: '04',
    title: 'Human Opportunity',
    description:
      'Connect technology skills and creativity with potential professional and entrepreneurial opportunities.',
  },
] as const;

export const VISION_CONTENT = {
  eyebrow: 'OUR VISION',
  heading: "A generation that doesn't just use technology, but builds it.",
  statement:
    'To build a connected technology ecosystem that empowers the next generation of creators, engineers, innovators, professionals, and entrepreneurs to develop meaningful solutions and explore new possibilities.',
  disclaimer:
    'Conceptual scenes depicting illustrative stages of learning and engineering development.',
} as const;

export const VISION_EVOLUTION_STAGES: readonly VisionEvolutionStage[] = [
  {
    index: '01',
    stage: 'Learning',
    title: 'A student learning programming',
    description:
      'Structured software fundamentals turn curiosity into logical thinking, turning abstract code into clear digital tools.',
    image: VISION_ASSETS.softwareEnv,
    imageAlt: 'Conceptual dark software workspace illustrating structured programming and digital logic.',
    caption: 'Illustrative scene · Foundational software literacy and analytical thinking.',
  },
  {
    index: '02',
    stage: 'Experimenting',
    title: 'A student building a robotic project',
    description:
      'Connecting code with physical mechanisms, sensors, and frames builds durable confidence through real observation.',
    image: VISION_ASSETS.roverInspection,
    imageAlt: 'Conceptual compact wheeled robotic platform on a dark studio workbench.',
    caption: 'Illustrative scene · Connecting software logic with physical movement and sensing.',
  },
  {
    index: '03',
    stage: 'Engineering',
    title: 'A young engineer developing intelligent hardware',
    description:
      'Integrating embedded electronics, sensing modules, and careful enclosures transforms experiments into cohesive systems.',
    image: VISION_ASSETS.circuitMacro,
    imageAlt: 'Macro photograph of a dark printed circuit board representing intelligent hardware design.',
    caption: 'Illustrative scene · Structured hardware architecture and embedded systems thinking.',
  },
  {
    index: '04',
    stage: 'Innovating',
    title: 'An innovator working on advanced technological concepts',
    description:
      'Years of practical learning compound into original prototypes, thoughtful collaboration, and long-horizon problem solving.',
    image: VISION_ASSETS.humanPotential,
    imageAlt: 'Atmospheric futuristic engineering hall representing advanced human innovation potential.',
    caption: 'Illustrative scene · Long-horizon technological creativity and collaborative ambition.',
  },
] as const;

export const FUTURE_AMBITIONS: readonly FutureAmbition[] = [
  {
    index: '01',
    title: 'Future-Ready Education',
    description:
      'Encourage practical technology learning across age-appropriate software and hardware domains.',
    image: VISION_ASSETS.academyLab,
    imageAlt: 'Modern technology education studio representing practical learning environments.',
  },
  {
    index: '02',
    title: 'Intelligent Technology',
    description:
      'Explore knowledge and applications related to artificial intelligence, machine learning, and intelligent systems.',
    image: VISION_ASSETS.aiCompute,
    imageAlt: 'Dark computing visualization symbolizing artificial intelligence and intelligent systems.',
  },
  {
    index: '03',
    title: 'Robotics & Engineering',
    description:
      'Encourage exploration of mechanical systems, electronics, robotics, embedded systems, and engineering principles.',
    image: VISION_ASSETS.roboticsArm,
    imageAlt: 'Precision robotic arm assembly photographed in low-key engineering studio lighting.',
  },
  {
    index: '04',
    title: 'Product Innovation',
    description:
      'Support the development and improvement of suitable original technology creations.',
    image: VISION_ASSETS.prototypeVsProduct,
    imageAlt: 'Comparison view representing transition from experimental prototype to refined product concept.',
  },
  {
    index: '05',
    title: 'Entrepreneurship',
    description:
      'Explore meaningful pathways through which reviewed innovations may become commercially suitable products.',
    image: VISION_ASSETS.workspaceCreation,
    imageAlt: 'Dark design workbench uniting sketches, hardware prototypes, and digital planning.',
  },
  {
    index: '06',
    title: 'Employment & Human Development',
    description:
      'Connect people with professional opportunities and encourage continuous skill development.',
    image: VISION_ASSETS.goinjobWorkspace,
    imageAlt: 'Modern professional environment representing employment opportunities and career growth.',
  },
] as const;

export const ROADMAP_HORIZONS: readonly RoadmapHorizon[] = [
  {
    index: '01',
    horizon: 'Foundation',
    verb: 'Learn',
    summary: 'Building clarity across essential software, electronics, and analytical fundamentals.',
    focusAreas: [
      'Technology education',
      'Practical learning',
      'Software and hardware fundamentals',
      'Student experimentation',
    ],
  },
  {
    index: '02',
    horizon: 'Development',
    verb: 'Build',
    summary: 'Translating foundational knowledge into structured prototypes and working concepts.',
    focusAreas: [
      'Engineering projects',
      'Robotics exploration',
      'Electronics prototypes',
      'Original technology concepts',
    ],
  },
  {
    index: '03',
    horizon: 'Innovation',
    verb: 'Create',
    summary: 'Improving original creations through thoughtful iteration, review, and refinement.',
    focusAreas: [
      'Prototype refinement',
      'Product engineering',
      'Technology experimentation',
      'Suitable marketplace opportunities',
    ],
  },
  {
    index: '04',
    horizon: 'Growth',
    verb: 'Empower',
    summary: 'Connecting practical capability with employment, enterprise, and lasting opportunity.',
    focusAreas: [
      'Professional development',
      'Entrepreneurial pathways',
      'Technology collaboration',
      'Meaningful employment opportunities',
    ],
  },
  {
    index: '05',
    horizon: 'Future Horizon',
    verb: 'Explore',
    summary: 'Sustaining curiosity toward emerging disciplines and long-term human advancement.',
    focusAreas: [
      'Emerging technologies',
      'Advanced engineering concepts',
      'New scientific possibilities',
      'Future-ready innovation',
    ],
  },
] as const;

export const LAUNCH_SEQUENCE_SCENES: readonly LaunchSequenceScene[] = [
  {
    id: 'preparation',
    stepNumber: '01',
    label: 'Preparation',
    caption: 'Launch pad at dusk — stillness and engineering discipline preceding every ambitious leap.',
    image: VISION_ASSETS.rocketPrep,
    imageAlt: 'Photorealistic modern rocket standing on a coastal launch pad at golden dusk.',
    durationMs: 4200,
    scaleFrom: 1.02,
    scaleTo: 1.07,
    translateYFrom: 0,
    translateYTo: -10,
    objectPosition: '68% 58%',
  },
  {
    id: 'ignition',
    stepNumber: '02',
    label: 'Ignition',
    caption: 'Engine illumination sweeps across the coastal complex as stored energy becomes thrust.',
    image: VISION_ASSETS.rocketIgnition,
    imageAlt: 'Photorealistic rocket igniting at twilight surrounded by warm illuminated vapor clouds.',
    durationMs: 4000,
    scaleFrom: 1.04,
    scaleTo: 1.1,
    translateYFrom: 8,
    translateYTo: -14,
    objectPosition: '62% 55%',
  },
  {
    id: 'liftoff',
    stepNumber: '03',
    label: 'Liftoff',
    caption: 'Rising cleanly past the tower — illustrating how persistence lifts ideas off the ground.',
    image: VISION_ASSETS.rocketIgnition,
    imageAlt: 'Rocket lifting away from the illuminated launch gantry against a deep twilight sky.',
    durationMs: 3800,
    scaleFrom: 1.12,
    scaleTo: 1.2,
    translateYFrom: 16,
    translateYTo: -26,
    objectPosition: '64% 28%',
  },
  {
    id: 'ascent',
    stepNumber: '04',
    label: 'Atmospheric Ascent',
    caption: 'Warm cloud horizons give way to deep indigo skies as perspective widens rapidly.',
    image: VISION_ASSETS.rocketAscent,
    imageAlt: 'Rocket ascending steeply through the upper stratosphere above warm twilight clouds.',
    durationMs: 4200,
    scaleFrom: 1.02,
    scaleTo: 1.09,
    translateYFrom: 8,
    translateYTo: -12,
    objectPosition: '56% 48%',
  },
  {
    id: 'orbit',
    stepNumber: '05',
    label: 'Beyond Earth',
    caption: 'Quiet orbital silence — a reminder of why curiosity and human ingenuity matter.',
    image: VISION_ASSETS.earthOrbit,
    imageAlt: 'Curved horizon of Earth viewed from low orbit with subtle blue atmospheric glow and distant spacecraft.',
    durationMs: 4600,
    scaleFrom: 1.03,
    scaleTo: 1.08,
    translateYFrom: 0,
    translateYTo: -6,
    objectPosition: '62% 56%',
  },
] as const;

export const COLLABORATION_FLOW: readonly CollaborationStep[] = [
  {
    index: '01',
    title: 'Human Creativity',
    detail: 'Framing meaningful questions, ethics, design intent, and original direction.',
  },
  {
    index: '02',
    title: 'Digital Intelligence',
    detail: 'Structuring software, data, and intelligent systems that amplify insight.',
  },
  {
    index: '03',
    title: 'Physical Engineering',
    detail: 'Connecting electronics, sensors, actuators, and mechanical structures responsibly.',
  },
  {
    index: '04',
    title: 'Meaningful Innovation',
    detail: 'Delivering practical tools and creations that serve real human needs.',
  },
] as const;

export const ECOSYSTEM_VISION_NODES: readonly EcosystemVisionNode[] = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    role: 'Education & Creation',
    description:
      'Help students explore practical technology learning and original project creation.',
    route: '/academy',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    role: 'Employment & Talent',
    description:
      'Connect job seekers and employers through meaningful employment opportunities.',
    route: '/goinjob',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    role: 'Innovation Marketplace',
    description:
      'Explore potential commercial pathways for suitable original technology products.',
    route: '/easytoshop',
  },
] as const;

export const RESPONSIBLE_PRINCIPLES: readonly ResponsiblePrinciple[] = [
  {
    index: '01',
    title: 'Responsible Technology Development',
    description: 'Approaching software, AI, and engineering systems with foresight and restraint.',
  },
  {
    index: '02',
    title: 'Age-Appropriate Learning',
    description: 'Matching conceptual depth and practical tools thoughtfully to each learner stage.',
  },
  {
    index: '03',
    title: 'Safety in Practical Experimentation',
    description: 'Prioritizing safe environments and clear boundaries during hands-on exploration.',
  },
  {
    index: '04',
    title: 'Ethical Innovation',
    description: 'Centering fairness, clarity, and human dignity when designing intelligent tools.',
  },
  {
    index: '05',
    title: 'Respect for Intellectual Property',
    description: 'Encouraging original thinking and honoring the rights of creators and partners.',
  },
  {
    index: '06',
    title: 'Continuous Improvement',
    description: 'Treating every project and initiative as an opportunity to learn and refine.',
  },
  {
    index: '07',
    title: 'Accurate Communication',
    description: 'Distinguishing honestly between current capabilities and long-term aspirations.',
  },
  {
    index: '08',
    title: 'Human-Centered Technology',
    description: 'Building tools intended to empower people rather than replace human judgment.',
  },
  {
    index: '09',
    title: 'Meaningful Social Contribution',
    description: 'Directing curiosity toward skills, opportunities, and solutions that benefit communities.',
  },
] as const;
