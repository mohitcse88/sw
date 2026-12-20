import type {
  DevelopmentTimelineStage,
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  PrototypePathwayStep,
  SoftwareHardwareTrack,
} from '@/src/types/projects';

export const PROJECTS_ASSETS = {
  heroStudio: '/src/assets/images/projects_hero_studio_1797674034038.jpg',
  workspaceCreation: '/src/assets/images/projects_workspace_creation_1797674036424.jpg',
  closingStudio: '/src/assets/images/easytoshop_studio_closing_1797667387071.jpg',
  prototypeVsProduct: '/src/assets/images/easytoshop_prototype_vs_product_1797667383285.jpg',
  roverInspection: '/src/assets/images/easytoshop_rover_inspection_1797667385854.jpg',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  iotMonitoring: '/src/assets/images/home_tech_iot_automation_1797664720283.jpg',
  softwareEnvironment: '/src/assets/images/innovation_software_env_1797667600031.jpg',
  aiCompute: '/src/assets/images/home_tech_ai_compute_1797664720278.jpg',
  studioDrone: '/src/assets/images/home_studio_drone_1797664722177.jpg',
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  innovationLab: '/src/assets/images/innovation_hero_lab_1797667600193.jpg',
  humanoidRobotics: '/src/assets/images/innovation_humanoid_robotics_1797667600385.jpg',
} as const;

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'All Projects',
  'Software Development',
  'AI & Machine Learning',
  'Robotics',
  'Electronics',
  'IoT',
  'Drones',
  'Automation',
  'Engineering Concepts',
] as const;

export const PROJECT_STATUSES: readonly ('All Statuses' | ProjectStatus)[] = [
  'All Statuses',
  'Illustrative Concept',
  'In Development',
  'Prototype',
  'Demonstrated Project',
  'Reviewed Product Concept',
] as const;

export const ILLUSTRATIVE_DISCLAIMER =
  'Illustrative example demonstrating potential project domains and engineering workflows—not a completed student submission or commercial product.';

export const PROJECTS_DATA: readonly ProjectItem[] = [
  {
    id: 'quadcopter-engineering-concept',
    slug: 'quadcopter-engineering-concept',
    title: 'Quadcopter Engineering Concept',
    shortDescription:
      'An educational multi-rotor exploration connecting airframe geometry, propulsion balance, flight control logic, and optical sensing concepts.',
    fullDescription:
      'This illustrative concept examines how mechanical structures, electric propulsion, embedded stabilization logic, and lightweight sensing subsystems cooperate inside a four-rotor aerial platform. Rather than serving as flight hardware documentation, it frames the engineering relationships learners encounter when studying autonomous and remote-controlled systems.',
    category: 'Drones',
    domainTrack: 'hybrid',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['Embedded Control', 'Aerodynamics', 'Sensor Systems', 'Mechanical Design'],
    thumbnail: PROJECTS_ASSETS.studioDrone,
    thumbnailAlt: 'Conceptual matte-black four-rotor quadcopter drone in a dark engineering studio.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.studioDrone,
        alt: 'Studio perspective view of a conceptual matte-black quadcopter platform.',
        caption: 'Conceptual four-rotor silhouette emphasizing balanced arm geometry and central electronics bay.',
      },
      {
        src: PROJECTS_ASSETS.circuitMacro,
        alt: 'Macro view of a dark printed circuit board representing embedded control electronics.',
        caption: 'Representative embedded control hardware illustrating how processing and power subsystems integrate.',
      },
      {
        src: PROJECTS_ASSETS.innovationLab,
        alt: 'Dark engineering studio showcasing prototyping tools and mechanical assemblies.',
        caption: 'Conceptual lab environment where structural framing and software logic are studied side by side.',
      },
    ],
    problemOrObjective:
      'Understanding aerial robotics requires connecting abstract physics—lift, torque, and balance—with tangible software control loops and modular mechanical design. This concept bridges those disciplines in a clear, structured system overview.',
    solutionConcept:
      'A symmetric four-rotor layout pairs counter-rotating propulsion units with a central structural frame, a dedicated control enclosure, a low-mounted energy housing, and modular upper/forward sensing mounts for optical observation and orientation awareness.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Airframe & Weight Distribution',
        description: 'Exploring how symmetric arm spacing and low-centered mass support stable physical behavior.',
      },
      {
        phase: 'Stage 02',
        title: 'Propulsion & Orientation Logic',
        description: 'Mapping how coordinated thrust variations across four rotors translate conceptually into pitch, roll, and yaw.',
      },
      {
        phase: 'Stage 03',
        title: 'Subsystem Integration Review',
        description: 'Evaluating how sensing modules, enclosures, and control electronics fit cleanly inside a protective structure.',
      },
    ],
    componentCategories: [
      { name: 'Structural Airframe', role: 'Links motor arms, electronics enclosure, and landing supports.' },
      { name: 'Propulsion Units', role: 'Converts electrical drive commands into rotational airflow and thrust.' },
      { name: 'Control Electronics', role: 'Coordinates orientation inputs with motor speed adjustments.' },
      { name: 'Sensing & Imaging Modules', role: 'Illustrates proximity, orientation, and optical observation roles.' },
      { name: 'Power Enclosure', role: 'Houses onboard energy storage positioned near the center of gravity.' },
    ],
    learningOutcomes: [
      'Connecting aerodynamic fundamentals to software-driven control decisions.',
      'Understanding subsystem weight, balance, and modular enclosure design.',
      'Distinguishing conceptual visualization from certified aerospace engineering.',
    ],
    futurePossibilities: [
      'Modular educational simulation environments for practicing flight logic safely.',
      'Inspection and environmental observation study concepts in controlled settings.',
      'Expanded documentation pathways comparing structural revisions over time.',
    ],
    modelId: 'drone',
    relatedDomainRoute: '/innovation',
    relatedDomainLabel: 'Explore Innovation & Technology',
    relatedSlugs: ['obstacle-aware-robotic-car', 'intelligent-sensor-system', 'image-recognition-concept'],
  },
  {
    id: 'obstacle-aware-robotic-car',
    slug: 'obstacle-aware-robotic-car',
    title: 'Obstacle-Aware Robotic Car',
    shortDescription:
      'A wheeled robotics concept illustrating how distance sensing, decision logic, and motor drive systems work together for spatial navigation.',
    fullDescription:
      'Designed as a foundational robotics study, this illustrative concept breaks down a compact wheeled platform into clear functional layers: environmental perception, embedded decision logic, and physical actuation. It demonstrates how learners transition from simple directional code to responsive, feedback-driven machines.',
    category: 'Robotics',
    domainTrack: 'hybrid',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['Robotics', 'Distance Sensing', 'Embedded Logic', 'Motor Control'],
    thumbnail: PROJECTS_ASSETS.roverInspection,
    thumbnailAlt: 'Dark robotic rover concept with articulated wheel assembly in a studio environment.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.roverInspection,
        alt: 'Side perspective of a compact robotic rover prototype with rugged wheels.',
        caption: 'Conceptual rover chassis highlighting suspension geometry and protected sensor placement.',
      },
      {
        src: PROJECTS_ASSETS.workspaceCreation,
        alt: 'Dark engineering workbench showing robotic wheel assembly and design sketches.',
        caption: 'Conceptual benchtop planning combining sketches, measurement tools, and wheel assemblies.',
      },
      {
        src: PROJECTS_ASSETS.roboticsArm,
        alt: 'Precision articulated robotic assembly in dramatic low-key lighting.',
        caption: 'Related mechanical articulation study illustrating rigid linkage and joint alignment.',
      },
    ],
    problemOrObjective:
      'Many first-time robotics learners write sequential movement commands without feedback. This concept introduces closed-loop thinking—helping a machine sense nearby objects and adjust its path accordingly.',
    solutionConcept:
      'Front-facing distance sensing modules feed continuous proximity signals into a central control loop, which evaluates clearance thresholds and dynamically adjusts wheel drive behavior to pause, steer, or proceed safely.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Mobility & Chassis Planning',
        description: 'Defining a stable wheelbase and clear mounting geometry for wheels, electronics, and sensors.',
      },
      {
        phase: 'Stage 02',
        title: 'Perception-to-Action Logic',
        description: 'Structuring simple state logic connecting measured clearance to responsive steering decisions.',
      },
      {
        phase: 'Stage 03',
        title: 'Iterative Testing in Controlled Spaces',
        description: 'Observing turning behavior, sensor angles, and reaction consistency across simple obstacle layouts.',
      },
    ],
    componentCategories: [
      { name: 'Wheeled Chassis', role: 'Supports onboard components and distributes load across drive wheels.' },
      { name: 'Perception Sensors', role: 'Detects nearby obstacles ahead of the platform in its path.' },
      { name: 'Control Logic Layer', role: 'Evaluates sensor inputs and selects appropriate navigation responses.' },
      { name: 'Drive & Actuation', role: 'Translates directional commands into coordinated wheel motion.' },
    ],
    learningOutcomes: [
      'Applying sense–think–act feedback loops inside physical hardware concepts.',
      'Balancing mechanical layout constraints with sensor field-of-view needs.',
      'Structuring predictable state-based navigation behavior.',
    ],
    futurePossibilities: [
      'Adding mapping and path-memory visualization in companion software tools.',
      'Exploring multi-sensor fusion concepts combining optical and distance inputs.',
      'Modular educational platforms encouraging structured experimentation.',
    ],
    relatedDomainRoute: '/innovation',
    relatedDomainLabel: 'Explore Innovation & Technology',
    relatedSlugs: ['quadcopter-engineering-concept', 'intelligent-sensor-system', 'smart-environment-monitoring'],
  },
  {
    id: 'intelligent-sensor-system',
    slug: 'intelligent-sensor-system',
    title: 'Intelligent Sensor System',
    shortDescription:
      'A modular electronics concept demonstrating how sensor inputs, signal processing, power regulation, and communication layers form a unified board.',
    fullDescription:
      'Modern connected devices rely on clean printed circuit architecture to gather accurate physical readings and transmit useful information. This illustrative concept organizes an embedded board into understandable blocks—input sensing, central processing, power conditioning, and wireless output.',
    category: 'Electronics',
    domainTrack: 'hardware',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['Electronics', 'Microcontrollers', 'Sensor Modules', 'PCB Architecture'],
    thumbnail: PROJECTS_ASSETS.circuitMacro,
    thumbnailAlt: 'Macro photograph of a dark printed circuit board with soldered integrated components.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.circuitMacro,
        alt: 'Close-up macro photograph of dark PCB copper traces and surface-mount components.',
        caption: 'Conceptual printed circuit board layout emphasizing organized component separation.',
      },
      {
        src: PROJECTS_ASSETS.prototypeVsProduct,
        alt: 'Comparison view representing early experimental hardware alongside a refined enclosure.',
        caption: 'Visual contrast between open board exploration and structured enclosure integration.',
      },
    ],
    problemOrObjective:
      'Exposed wiring and isolated modules often obscure how real embedded hardware operates as a unified system. This concept clarifies how power, signals, processing, and communication coexist cleanly on a single platform.',
    solutionConcept:
      'A structured multi-zone circuit architecture isolates sensing inputs from power conditioning and wireless transmission, routing processed information from input modules through a central microcontroller to external interfaces.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Functional Block Architecture',
        description: 'Grouping components conceptually into input, processing, power, and communication domains.',
      },
      {
        phase: 'Stage 02',
        title: 'Signal Pathway Organization',
        description: 'Clarifying how raw physical measurements become structured digital values inside the board.',
      },
      {
        phase: 'Stage 03',
        title: 'Interface & Enclosure Readiness',
        description: 'Reviewing connector accessibility and protective housing concepts for repeatable study.',
      },
    ],
    componentCategories: [
      { name: 'Circuit Substrate', role: 'Mechanically anchors components and routes electrical pathways.' },
      { name: 'Processing Core', role: 'Interprets incoming readings and coordinates system outputs.' },
      { name: 'Sensor Interface', role: 'Captures physical measurements such as motion, light, or temperature.' },
      { name: 'Power Conditioning', role: 'Smooths and regulates incoming energy for stable digital logic.' },
      { name: 'Communication Layer', role: 'Exchanges structured telemetry with companion software tools.' },
    ],
    learningOutcomes: [
      'Breaking complex hardware down into clear functional subsystems.',
      'Understanding why power conditioning and signal separation matter.',
      'Recognizing the pathway from breadboard concept to structured PCB layout.',
    ],
    futurePossibilities: [
      'Swappable educational sensor modules exploring diverse measurement domains.',
      'Companion visualizers illustrating live input–processing–output states.',
      'Compact reference enclosures suited for classroom exploration.',
    ],
    modelId: 'electronics',
    relatedDomainRoute: '/innovation',
    relatedDomainLabel: 'Explore Innovation & Technology',
    relatedSlugs: ['smart-environment-monitoring', 'obstacle-aware-robotic-car', 'quadcopter-engineering-concept'],
  },
  {
    id: 'smart-environment-monitoring',
    slug: 'smart-environment-monitoring',
    title: 'Smart Environment Monitoring',
    shortDescription:
      'An IoT systems concept linking ambient environmental sensing with structured data transmission and clear visual observation interfaces.',
    fullDescription:
      'This illustrative concept highlights how connected hardware and readable software combine to observe changing conditions over time. Instead of focusing on a single measurement device, it frames the complete pipeline from physical room or workspace environment through wireless reporting to human-friendly dashboards.',
    category: 'IoT',
    domainTrack: 'hybrid',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['IoT Architecture', 'Data Logging', 'Embedded Sensing', 'Dashboard UI'],
    thumbnail: PROJECTS_ASSETS.iotMonitoring,
    thumbnailAlt: 'Dark industrial IoT hardware setup illustrating connected environmental monitoring.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.iotMonitoring,
        alt: 'Connected hardware node in a dark modern workspace representing IoT telemetry.',
        caption: 'Conceptual connected node illustrating ambient sensing linked to network communication.',
      },
      {
        src: PROJECTS_ASSETS.softwareEnvironment,
        alt: 'Clean dark software interface displaying structured analytical layouts.',
        caption: 'Representative interface concept focused on calm, legible data presentation.',
      },
    ],
    problemOrObjective:
      'Raw sensor values are difficult to interpret in isolation. This concept demonstrates how organizing readings over time helps observers spot meaningful trends and understand connected infrastructure.',
    solutionConcept:
      'Compact sensing nodes gather periodic ambient observations, format them into lightweight structured payloads, and present historical patterns inside an uncluttered monitoring workspace.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Observation Goals & Variables',
        description: 'Identifying which ambient conditions provide clear, practical learning value.',
      },
      {
        phase: 'Stage 02',
        title: 'Data Pipeline Structuring',
        description: 'Designing conceptual pathways from periodic sensor readings to organized time-series records.',
      },
      {
        phase: 'Stage 03',
        title: 'Readable Visual Interface',
        description: 'Prioritizing calm typography, clear labeling, and distraction-free trend summaries.',
      },
    ],
    componentCategories: [
      { name: 'Ambient Sensing Nodes', role: 'Observes environmental conditions at defined intervals.' },
      { name: 'Connectivity Layer', role: 'Transfers structured updates from nodes to a viewing interface.' },
      { name: 'Data Organization', role: 'Groups incoming records cleanly for review and comparison.' },
      { name: 'Presentation Interface', role: 'Translates numeric logs into clear visual context.' },
    ],
    learningOutcomes: [
      'Connecting hardware observation directly to software architecture decisions.',
      'Designing uncluttered monitoring interfaces centered on clarity.',
      'Understanding reliability considerations across networked devices.',
    ],
    futurePossibilities: [
      'Classroom micro-environment studies comparing conditions across workspaces.',
      'Expandable alert logic concepts emphasizing helpful, low-noise notifications.',
      'Integration studies linking environmental data to passive automation concepts.',
    ],
    relatedDomainRoute: '/academy',
    relatedDomainLabel: 'Explore Swarnim Academy',
    relatedSlugs: ['intelligent-sensor-system', 'interactive-learning-application', 'obstacle-aware-robotic-car'],
  },
  {
    id: 'interactive-learning-application',
    slug: 'interactive-learning-application',
    title: 'Interactive Learning Application',
    shortDescription:
      'A software design concept focused on guiding learners through structured technical concepts with clear progress cues and interactive exercises.',
    fullDescription:
      'Technology education becomes more engaging when learners can inspect concepts interactively rather than reading static walls of text. This illustrative software concept outlines a focused, distraction-free learning workspace combining modular explanations, visual diagrams, and self-paced conceptual checks.',
    category: 'Software Development',
    domainTrack: 'software',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['Web Architecture', 'UI/UX Design', 'Interactive Logic', 'Frontend Engineering'],
    thumbnail: PROJECTS_ASSETS.softwareEnvironment,
    thumbnailAlt: 'Minimal dark software engineering interface displayed on a studio monitor.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.softwareEnvironment,
        alt: 'Modern dark-mode software workspace illustrating structured digital product design.',
        caption: 'Conceptual workspace interface organized around readable hierarchy and modular panels.',
      },
      {
        src: PROJECTS_ASSETS.workspaceCreation,
        alt: 'Dark workbench combining a laptop with planning sketches and physical study tools.',
        caption: 'Blending paper wireframing with interactive digital implementation.',
      },
    ],
    problemOrObjective:
      'Complex technical subjects can feel overwhelming when presented without visual hierarchy or interactive feedback. This concept explores how thoughtful software UX simplifies discovery and reinforces understanding.',
    solutionConcept:
      'A modular web application organizes topics into concise visual modules with interactive exploration states, keyboard-accessible controls, and clear transitions between conceptual overview and deeper inspection.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Learning Flow Mapping',
        description: 'Structuring topics progressively so foundational ideas precede advanced abstractions.',
      },
      {
        phase: 'Stage 02',
        title: 'Interface & Accessibility Design',
        description: 'Prioritizing contrast, clear typography, responsive layouts, and predictable navigation.',
      },
      {
        phase: 'Stage 03',
        title: 'Interactive Feedback Polish',
        description: 'Refining subtle transitions that help learners track state changes without distraction.',
      },
    ],
    componentCategories: [
      { name: 'Information Architecture', role: 'Organizes complex topics into clear, navigable sequences.' },
      { name: 'Interactive Modules', role: 'Encourages active exploration rather than passive reading.' },
      { name: 'Design System Layer', role: 'Maintains visual consistency, contrast, and responsive layout.' },
      { name: 'State & Navigation Logic', role: 'Preserves user orientation across views and filters.' },
    ],
    learningOutcomes: [
      'Translating educational goals into calm, usable software interfaces.',
      'Structuring reusable frontend components for scalable digital tools.',
      'Applying accessibility and responsive layout principles from the start.',
    ],
    futurePossibilities: [
      'Companion digital modules aligned with practical hardware experiments.',
      'Interactive diagram explorers supporting visual systems thinking.',
      'Multi-device study layouts suited for laptops, tablets, and mobile screens.',
    ],
    relatedDomainRoute: '/academy',
    relatedDomainLabel: 'Explore Swarnim Academy',
    relatedSlugs: ['image-recognition-concept', 'smart-environment-monitoring', 'intelligent-sensor-system'],
  },
  {
    id: 'image-recognition-concept',
    slug: 'image-recognition-concept',
    title: 'Image Recognition Concept',
    shortDescription:
      'An applied AI concept exploring how computer vision pipelines interpret visual inputs, categorize patterns, and communicate uncertainty responsibly.',
    fullDescription:
      'This illustrative concept outlines the conceptual stages of a modern image recognition workflow—from input framing and preprocessing through pattern classification and responsible output presentation. It emphasizes human-readable explanations and realistic boundaries rather than exaggerated claims.',
    category: 'AI & Machine Learning',
    domainTrack: 'software',
    status: 'Illustrative Concept',
    isIllustrative: true,
    technologies: ['Computer Vision', 'Machine Learning', 'Data Preparation', 'Software Pipelines'],
    thumbnail: PROJECTS_ASSETS.aiCompute,
    thumbnailAlt: 'Dark futuristic computing architecture representing artificial intelligence and visual analysis.',
    galleryImages: [
      {
        src: PROJECTS_ASSETS.aiCompute,
        alt: 'Refined dark compute visualization representing structured visual recognition models.',
        caption: 'Conceptual representation of layered pattern evaluation inside a computer vision pipeline.',
      },
      {
        src: PROJECTS_ASSETS.softwareEnvironment,
        alt: 'Dark software interface illustrating structured result review.',
        caption: 'Representative interface concept emphasizing human review of automated classifications.',
      },
    ],
    problemOrObjective:
      'Automated visual analysis is often misunderstood as infallible. This concept teaches how vision systems depend on input quality, structured training examples, and thoughtful human verification.',
    solutionConcept:
      'A transparent conceptual pipeline separates visual capture, preprocessing, classification, and review—helping learners inspect why lighting, angle, and dataset diversity directly shape output reliability.',
    developmentStory: [
      {
        phase: 'Stage 01',
        title: 'Problem Scope & Input Framing',
        description: 'Clarifying what visual categories are appropriate to examine and where limitations begin.',
      },
      {
        phase: 'Stage 02',
        title: 'Conceptual Pipeline Design',
        description: 'Connecting image preprocessing, feature evaluation, and structured label presentation.',
      },
      {
        phase: 'Stage 03',
        title: 'Responsible Review Interface',
        description: 'Framing outputs as assistive suggestions requiring human judgment and validation.',
      },
    ],
    componentCategories: [
      { name: 'Input Acquisition', role: 'Prepares clean visual frames for consistent downstream analysis.' },
      { name: 'Preprocessing Layer', role: 'Normalizes scale, orientation, and lighting variations.' },
      { name: 'Pattern Evaluation', role: 'Maps visual features to candidate descriptive categories.' },
      { name: 'Human Review Surface', role: 'Displays findings transparently alongside conceptual limitations.' },
    ],
    learningOutcomes: [
      'Understanding structured computer vision workflows end to end.',
      'Recognizing how data quality and visual context influence predictions.',
      'Designing responsible interfaces that communicate uncertainty clearly.',
    ],
    futurePossibilities: [
      'Educational demonstrations illustrating lighting and angle sensitivity.',
      'Visual inspection concepts supporting quality review in controlled labs.',
      'Hybrid robotics studies pairing camera input with decision logic.',
    ],
    relatedDomainRoute: '/innovation',
    relatedDomainLabel: 'Explore Innovation & Technology',
    relatedSlugs: ['interactive-learning-application', 'quadcopter-engineering-concept', 'obstacle-aware-robotic-car'],
  },
];

export const FEATURED_PROJECT_SLUG = 'quadcopter-engineering-concept';

export const VALID_PROJECT_SLUGS = new Set<string>(PROJECTS_DATA.map((p) => p.slug));

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: ProjectItem, limit = 3): ProjectItem[] {
  const mapped = project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectItem => Boolean(item) && item!.slug !== project.slug);

  if (mapped.length >= limit) return mapped.slice(0, limit);

  const fallback = PROJECTS_DATA.filter(
    (item) => item.slug !== project.slug && !mapped.some((m) => m.slug === item.slug)
  );
  return [...mapped, ...fallback].slice(0, limit);
}

export const DEVELOPMENT_TIMELINE_STAGES: readonly DevelopmentTimelineStage[] = [
  {
    step: '01',
    title: 'Discover a problem',
    summary: 'Notice an everyday challenge, learning question, or engineering curiosity worth investigating.',
  },
  {
    step: '02',
    title: 'Explore relevant concepts',
    summary: 'Study the underlying software, electronics, physics, or design principles behind the idea.',
  },
  {
    step: '03',
    title: 'Design a possible solution',
    summary: 'Sketch workflows, functional blocks, or user interfaces before committing to materials.',
  },
  {
    step: '04',
    title: 'Develop a prototype',
    summary: 'Translate plans into a focused, testable software build or conceptual hardware model.',
  },
  {
    step: '05',
    title: 'Experiment and test',
    summary: 'Observe real behavior across controlled scenarios to understand what works and what breaks.',
  },
  {
    step: '06',
    title: 'Improve the design',
    summary: 'Refine structure, usability, or logic based on thoughtful observation and iteration.',
  },
  {
    step: '07',
    title: 'Present the creation',
    summary: 'Communicate the problem, process, decisions, and lessons learned with clarity.',
  },
] as const;

export const SOFTWARE_HARDWARE_TRACKS: readonly SoftwareHardwareTrack[] = [
  {
    id: 'software',
    eyebrow: 'SOFTWARE ENVIRONMENTS',
    title: 'Digital ideas.',
    description:
      'Applications, web platforms, interactive learning tools, and applied AI concepts shaped through clean architecture, thoughtful design, and structured logic.',
    focusAreas: [
      'Web & Application Architecture',
      'Interactive Learning Tools',
      'AI & Computer Vision Concepts',
      'Data Presentation & UI Systems',
    ],
    filterCategory: 'Software Development',
    ctaLabel: 'Browse Software Projects',
    image: PROJECTS_ASSETS.softwareEnvironment,
    imageAlt: 'Minimal dark software development monitor displaying clean interface architecture.',
  },
  {
    id: 'hardware',
    eyebrow: 'HARDWARE & ROBOTICS',
    title: 'Physical creations.',
    description:
      'Embedded electronics, sensor systems, robotics prototypes, and aerial concepts bridging physical structure with responsive control software.',
    focusAreas: [
      'Robotics & Wheeled Platforms',
      'Embedded Sensor Architecture',
      'Connected IoT Concepts',
      'Aerial & Mechanical Systems',
    ],
    filterCategory: 'Robotics',
    ctaLabel: 'Browse Robotics Projects',
    image: PROJECTS_ASSETS.roboticsArm,
    imageAlt: 'Precision articulated robotic assembly photographed in a dark engineering environment.',
  },
] as const;

export const PROTOTYPE_TO_PRODUCT_STEPS: readonly PrototypePathwayStep[] = [
  {
    step: '01',
    title: 'Learning Project',
    description: 'Exploring foundational principles through structured experimentation and guided study.',
  },
  {
    step: '02',
    title: 'Functional Prototype',
    description: 'Connecting core software and hardware elements into a working conceptual model.',
  },
  {
    step: '03',
    title: 'Improvement',
    description: 'Refining usability, durability, documentation, and design quality through iteration.',
  },
  {
    step: '04',
    title: 'Product Review',
    description: 'Evaluating originality, readiness, safety considerations, and real-world usefulness.',
  },
  {
    step: '05',
    title: 'Potential Marketplace Opportunity',
    description: 'Preparing qualified concepts for future presentation through EasyToShop.',
  },
] as const;
