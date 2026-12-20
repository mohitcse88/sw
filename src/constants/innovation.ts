/**
 * Centralized, typed content configuration for the Innovation & Technology page (/innovation).
 * Explicitly separates educational/conceptual exploration from verified company operations
 * and prepares clean mount metadata for Phase 11 interactive 3D studio models.
 */

export const INNOVATION_ASSETS = {
  heroLab: '/src/assets/images/innovation_hero_lab_1797667600193.jpg',
  heroLabAlt:
    'Conceptual dark navy engineering laboratory displaying a humanoid robot study, industrial robotic arm, drone assembly, and focused engineers.',
  softwareEnv: '/src/assets/images/innovation_software_env_1797667600031.jpg',
  softwareEnvAlt:
    'Minimal dark software engineering workstation with abstract geometric node visualizations on a wide matte monitor.',
  humanoidRobotics: '/src/assets/images/innovation_humanoid_robotics_1797667600385.jpg',
  humanoidRoboticsAlt:
    'Matte-titanium and carbon-fiber articulated humanoid robotic upper torso mounted on a dark brushed-steel studio pedestal.',
  aerospaceHorizon: '/src/assets/images/innovation_aerospace_horizon_1797667599970.jpg',
  aerospaceHorizonAlt:
    'Conceptual research aircraft resting inside a dark blue aerospace hangar facing a twilight horizon.',
  // Verified existing studio assets
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  roboticsArmAlt: 'Precision articulated robotic arm inside a dark studio lighting setup.',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  circuitMacroAlt: 'Macro close-up photograph of a dark printed circuit board with soldered electronic components.',
  studioDrone: '/src/assets/images/home_studio_drone_1797664722177.jpg',
  studioDroneAlt: 'Conceptual matte-black multi-rotor drone photographed against a controlled dark studio background.',
  iotAutomation: '/src/assets/images/home_tech_iot_automation_1797664720283.jpg',
  iotAutomationAlt: 'Compact connected IoT hardware and smart automation modules arranged on a dark bench.',
  aiCompute: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  aiComputeAlt: 'High-density dark metallic computing and engineering hardware study.',
  roverConcept: '/src/assets/images/easytoshop_rover_inspection_1797667385854.jpg',
  roverConceptAlt: 'Autonomous educational robotic rover concept resting on a brushed-steel studio turntable.',
  astronautLab: '/src/assets/images/swarnim_astronaut_lab_1797663344013.jpg',
  astronautLabAlt: 'Conceptual futuristic laboratory environment inspiring curiosity in science and engineering.',
  studioClosing: '/src/assets/images/easytoshop_studio_closing_1797667387071.jpg',
  studioClosingAlt: 'Calm engineering studio at blue hour with workbenches, robotic arm, drone cradle, and precision tools.',
  marsHorizon: '/src/assets/images/swarnim_mars_horizon_1797663343573.jpg',
  marsHorizonAlt: 'Conceptual planetary horizon inspiring future scientific curiosity and robotics exploration.',
} as const;

export const INNOVATION_HERO_CONTENT = {
  eyebrow: 'INNOVATION & TECHNOLOGY',
  headline: 'Engineering the possibilities of tomorrow.',
  description:
    'From intelligent software to advanced hardware, we believe practical technology exploration can empower the next generation of creators, engineers, and innovators.',
  primaryCta: 'Explore Our Technologies',
  secondaryCta: 'Discover Our Projects',
  conceptualNote:
    'Conceptual visualization illustrating technology domains explored across education and innovation—not a depiction of a verified research facility.',
} as const;

export const PHILOSOPHY_CONTENT = {
  kicker: 'OUR INNOVATION PHILOSOPHY',
  title: 'Technology is not just something to use. It is something to create.',
  description:
    'Practical experimentation, engineering curiosity, and original thinking form the foundation of how Swarnim Inotecs approaches digital and physical technology.',
  pillars: [
    {
      index: '01',
      title: 'Understand',
      detail: 'Learn how software, electronics, mechanics, and intelligent systems work beneath the surface.',
    },
    {
      index: '02',
      title: 'Experiment',
      detail: 'Apply concepts through guided hands-on exploration, testing assumptions, and observing real outcomes.',
    },
    {
      index: '03',
      title: 'Create',
      detail: 'Combine engineering discipline with creativity to shape meaningful projects and original solutions.',
    },
  ],
} as const;

export const INTEGRATION_FLOW_STEPS = [
  { id: 'sensor', label: 'Sensor Input', detail: 'Physical signal captured' },
  { id: 'logic', label: 'Software Logic', detail: 'Rules or model evaluation' },
  { id: 'control', label: 'Control Output', detail: 'Structured command signal' },
  { id: 'action', label: 'Physical Action', detail: 'Mechanical or device response' },
] as const;

export const SOFTWARE_HW_SPLIT = {
  software: {
    kicker: 'SOFTWARE ENVIRONMENT',
    title: 'Computational Logic & Intelligence',
    items: [
      'Programming',
      'Artificial intelligence',
      'Application development',
      'Machine learning',
      'Digital interfaces',
      'Algorithms',
      'Data processing',
    ],
  },
  hardware: {
    kicker: 'HARDWARE ENVIRONMENT',
    title: 'Physical Systems & Mechanics',
    items: [
      'Electronics',
      'Embedded systems',
      'Microcontrollers',
      'Sensors',
      'Motors',
      'Robotics',
      'Drones',
      'Mechanical components',
    ],
  },
} as const;

export type TechDomainId =
  | 'software'
  | 'ai'
  | 'robotics'
  | 'embedded'
  | 'drones'
  | 'iot'
  | 'automation'
  | 'aerospace';

export interface TechDomainSpec {
  id: TechDomainId;
  name: string;
  shortName: string;
  nature: 'Core Learning Domain' | 'Applied Exploration' | 'Conceptual Inspiration';
  image: string;
  imageAlt: string;
  summary: string;
  areas: readonly string[];
  illustrativeApplication: string;
  ecosystemConnection: string;
  targetSectionId: string;
}

export const TECHNOLOGY_DOMAINS: readonly TechDomainSpec[] = [
  {
    id: 'software',
    name: 'Software Engineering',
    shortName: 'Software',
    nature: 'Core Learning Domain',
    image: INNOVATION_ASSETS.softwareEnv,
    imageAlt: INNOVATION_ASSETS.softwareEnvAlt,
    summary: 'Connecting structured computational thinking, modern interfaces, and problem-solving to build practical digital tools.',
    areas: ['Programming fundamentals', 'Web & application design', 'Algorithms', 'UI engineering'],
    illustrativeApplication: 'Interactive educational tools, dashboards, and control interfaces for hardware projects.',
    ecosystemConnection: 'Foundational skill area supporting Swarnim Academy programs and project engineering.',
    targetSectionId: 'domain-software',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    shortName: 'AI & ML',
    nature: 'Applied Exploration',
    image: INNOVATION_ASSETS.aiCompute,
    imageAlt: INNOVATION_ASSETS.aiComputeAlt,
    summary: 'Exploring how computational models recognize patterns, interpret data, and support human decision-making.',
    areas: ['Foundational AI concepts', 'Machine learning', 'Computer vision', 'Human-AI interaction'],
    illustrativeApplication: 'Conceptual pattern recognition and vision-assisted educational prototypes.',
    ecosystemConnection: 'Connects computational learning with applied software and robotics exploration.',
    targetSectionId: 'domain-ai',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    shortName: 'Robotics',
    nature: 'Applied Exploration',
    image: INNOVATION_ASSETS.humanoidRobotics,
    imageAlt: INNOVATION_ASSETS.humanoidRoboticsAlt,
    summary: 'Uniting mechanical assemblies, sensors, actuators, embedded electronics, and software control in physical machines.',
    areas: ['Mechanical design', 'Kinematics concepts', 'Sensors & actuators', 'Control logic'],
    illustrativeApplication: 'Educational rovers, desktop robotic arms, and articulated mechanism studies.',
    ecosystemConnection: 'Links Academy hands-on learning with EasyToShop innovation concepts.',
    targetSectionId: 'domain-robotics',
  },
  {
    id: 'embedded',
    name: 'Electronics & Embedded Systems',
    shortName: 'Electronics',
    nature: 'Core Learning Domain',
    image: INNOVATION_ASSETS.circuitMacro,
    imageAlt: INNOVATION_ASSETS.circuitMacroAlt,
    summary: 'Bridging physical electrical behavior and programmable microcontrollers at the component level.',
    areas: ['Circuit fundamentals', 'Microcontrollers', 'Sensor interfaces', 'Embedded programming'],
    illustrativeApplication: 'Programmable control boards and compact sensor prototyping modules.',
    ecosystemConnection: 'Underpins practical hardware projects across robotics, IoT, and automation.',
    targetSectionId: 'domain-embedded',
  },
  {
    id: 'drones',
    name: 'Drone Technology',
    shortName: 'Drones',
    nature: 'Conceptual Inspiration',
    image: INNOVATION_ASSETS.studioDrone,
    imageAlt: INNOVATION_ASSETS.studioDroneAlt,
    summary: 'Studying how aerodynamics, lightweight airframes, propulsion, sensing, and flight software coordinate safely.',
    areas: ['Airframe concepts', 'Propulsion basics', 'Flight controllers', 'Sensing & telemetry'],
    illustrativeApplication: 'Responsible educational aerial-science studies and conceptual component exploration.',
    ecosystemConnection: 'Inspires multidisciplinary hardware systems and future Phase 11 3D study.',
    targetSectionId: 'domain-drones',
  },
  {
    id: 'iot',
    name: 'Internet of Things',
    shortName: 'IoT',
    nature: 'Applied Exploration',
    image: INNOVATION_ASSETS.iotAutomation,
    imageAlt: INNOVATION_ASSETS.iotAutomationAlt,
    summary: 'Linking everyday sensing devices with reliable communication and clear data interfaces.',
    areas: ['Connected devices', 'Environmental sensing', 'Telemetry concepts', 'Low-power design'],
    illustrativeApplication: 'Classroom environmental monitoring and smart campus prototype ideas.',
    ecosystemConnection: 'Demonstrates practical hardware-software integration for original solutions.',
    targetSectionId: 'domain-iot',
  },
  {
    id: 'automation',
    name: 'Automation',
    shortName: 'Automation',
    nature: 'Applied Exploration',
    image: INNOVATION_ASSETS.roboticsArm,
    imageAlt: INNOVATION_ASSETS.roboticsArmAlt,
    summary: 'Combining sensing, feedback logic, and mechanical execution to streamline repetitive workflows.',
    areas: ['Smart control logic', 'Robotic processes', 'Feedback loops', 'Workflow integration'],
    illustrativeApplication: 'Controlled desktop sorting studies and automated environmental adjustments.',
    ecosystemConnection: 'Prepares learners to appreciate practical systems engineering in workplaces.',
    targetSectionId: 'domain-automation',
  },
  {
    id: 'aerospace',
    name: 'Aerospace & Emerging Tech',
    shortName: 'Aerospace',
    nature: 'Conceptual Inspiration',
    image: INNOVATION_ASSETS.aerospaceHorizon,
    imageAlt: INNOVATION_ASSETS.aerospaceHorizonAlt,
    summary: 'Drawing scientific inspiration from flight, orbital systems, and frontier robotics to spark long-term curiosity.',
    areas: ['Flight science concepts', 'Resilient systems', 'Autonomous exploration', 'Future materials'],
    illustrativeApplication: 'Long-horizon educational inspiration—not active aircraft or spaceflight operations.',
    ecosystemConnection: 'Reflects the aspirational horizon explored further on the Vision & Mission page.',
    targetSectionId: 'domain-aerospace',
  },
];

export interface HotspotAnnotation {
  id: string;
  label: string;
  category: string;
  detail: string;
  x: number;
  y: number;
}

export const ROBOTICS_HOTSPOTS: readonly HotspotAnnotation[] = [
  {
    id: 'sensors',
    label: 'Sensors',
    category: 'Optical & Spatial Input',
    detail: 'Camera and distance sensing assemblies that gather visual and spatial awareness from surrounding environments.',
    x: 51,
    y: 20,
  },
  {
    id: 'controller',
    label: 'Embedded Controller',
    category: 'Onboard Compute',
    detail: 'Central processing electronics responsible for coordinating sensor inputs with structured control commands.',
    x: 50,
    y: 37,
  },
  {
    id: 'actuators',
    label: 'Actuators',
    category: 'Joint Motion',
    detail: 'Precision geared joint drives converting electrical control signals into smooth, controlled mechanical movement.',
    x: 37,
    y: 40,
  },
  {
    id: 'structure',
    label: 'Mechanical Structure',
    category: 'Load-Bearing Frame',
    detail: 'Lightweight titanium and carbon-fiber housing elements balancing rigidity, protection, and weight distribution.',
    x: 31,
    y: 61,
  },
  {
    id: 'power',
    label: 'Power System',
    category: 'Energy Distribution',
    detail: 'Regulated internal power routing designed to isolate compute logic cleanly from high-current motion components.',
    x: 51,
    y: 58,
  },
  {
    id: 'software',
    label: 'Software Logic',
    category: 'Behavior & Coordination',
    detail: 'Higher-level algorithms coordinating motion planning, feedback responses, and safety boundaries.',
    x: 64,
    y: 41,
  },
];

export const DRONE_HOTSPOTS: readonly HotspotAnnotation[] = [
  {
    id: 'airframe',
    label: 'Airframe',
    category: 'Structural Chassis',
    detail: 'Rigid, lightweight frame geometry balancing vibration damping, durability, and component accessibility.',
    x: 50,
    y: 46,
  },
  {
    id: 'propulsion',
    label: 'Propulsion',
    category: 'Motors & Rotors',
    detail: 'Matched brushless motors and propellers generating controlled lift and directional responsiveness.',
    x: 22,
    y: 36,
  },
  {
    id: 'flight-controller',
    label: 'Flight Controller',
    category: 'Stabilization Logic',
    detail: 'Dedicated onboard processor reading orientation sensors to maintain balanced flight behavior.',
    x: 49,
    y: 38,
  },
  {
    id: 'power-sys',
    label: 'Power System',
    category: 'Battery & Regulation',
    detail: 'Managed energy supply delivering safe, consistent current across propulsion and avionics electronics.',
    x: 59,
    y: 53,
  },
  {
    id: 'sensors',
    label: 'Sensors',
    category: 'Imaging & Orientation',
    detail: 'Stabilized optical camera, inertial measurement units, and altitude awareness modules.',
    x: 45,
    y: 58,
  },
  {
    id: 'comms',
    label: 'Communication Systems',
    category: 'Telemetry Link',
    detail: 'Conceptual command and status communication links connecting aircraft telemetry with operator monitoring.',
    x: 78,
    y: 36,
  },
];

export const DEVELOPMENT_PROCESS_STEPS = [
  { step: 1, title: 'Identify', detail: 'Explore a meaningful problem or opportunity.' },
  { step: 2, title: 'Research', detail: 'Understand relevant technology concepts and existing solutions.' },
  { step: 3, title: 'Design', detail: 'Create an appropriate solution concept.' },
  { step: 4, title: 'Prototype', detail: 'Develop an initial working representation.' },
  { step: 5, title: 'Test', detail: 'Evaluate functionality and identify limitations.' },
  { step: 6, title: 'Improve', detail: 'Refine the solution through experimentation.' },
  { step: 7, title: 'Create', detail: 'Develop a stronger project or explore suitable product opportunities.' },
] as const;

export interface IllustrativeProjectArea {
  id: string;
  title: string;
  domain: string;
  purpose: string;
  image: string;
  imageAlt: string;
}

export const ILLUSTRATIVE_PROJECT_AREAS: readonly IllustrativeProjectArea[] = [
  {
    id: 'robotic-systems',
    title: 'Intelligent Robotic Systems',
    domain: 'Robotics · Control',
    purpose: 'Illustrative concepts studying autonomous mobility, joint actuation, and obstacle awareness.',
    image: INNOVATION_ASSETS.roverConcept,
    imageAlt: INNOVATION_ASSETS.roverConceptAlt,
  },
  {
    id: 'smart-automation',
    title: 'Smart Automation Prototypes',
    domain: 'Automation · Mechanics',
    purpose: 'Illustrative studies showing how sensors and logic coordinate repetitive tabletop tasks.',
    image: INNOVATION_ASSETS.roboticsArm,
    imageAlt: INNOVATION_ASSETS.roboticsArmAlt,
  },
  {
    id: 'connected-iot',
    title: 'Connected IoT Systems',
    domain: 'IoT · Embedded',
    purpose: 'Illustrative sensing concepts gathering ambient readings for classroom or workspace awareness.',
    image: INNOVATION_ASSETS.iotAutomation,
    imageAlt: INNOVATION_ASSETS.iotAutomationAlt,
  },
  {
    id: 'electronic-devices',
    title: 'Electronic Engineering Devices',
    domain: 'Electronics · Hardware',
    purpose: 'Illustrative circuit assemblies demonstrating modular prototyping and signal clarity.',
    image: INNOVATION_ASSETS.circuitMacro,
    imageAlt: INNOVATION_ASSETS.circuitMacroAlt,
  },
  {
    id: 'software-ai-apps',
    title: 'AI-Assisted Software Concepts',
    domain: 'Software · AI',
    purpose: 'Illustrative educational interfaces connecting pattern recognition concepts with clean UX.',
    image: INNOVATION_ASSETS.softwareEnv,
    imageAlt: INNOVATION_ASSETS.softwareEnvAlt,
  },
  {
    id: 'aerial-concepts',
    title: 'Educational Aerial Concepts',
    domain: 'Drones · Flight Science',
    purpose: 'Illustrative structural and telemetry explorations focused on responsible learning.',
    image: INNOVATION_ASSETS.studioDrone,
    imageAlt: INNOVATION_ASSETS.studioDroneAlt,
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    id: 'academy',
    name: 'Swarnim Academy',
    role: 'Technology Learning & Project Development',
    description: 'Practical technology learning equipping students and curious builders to understand and experiment with real tools.',
    href: '/academy',
  },
  {
    id: 'easytoshop',
    name: 'EasyToShop',
    role: 'Potential Showcase & Commercialization',
    description: 'An innovation marketplace concept framed to showcase suitable original creations after appropriate review.',
    href: '/easytoshop',
  },
  {
    id: 'goinjob',
    name: 'Goinjob',
    role: 'Employment & Career Opportunities',
    description: 'Connecting talent and employers around meaningful roles and local employment opportunities.',
    href: '/goinjob',
  },
] as const;
