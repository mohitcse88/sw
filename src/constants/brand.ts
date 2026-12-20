import type { VisualAssetDirection } from '@/src/types/brand';
export { BUSINESS_VERTICALS_DATA as BUSINESS_VERTICALS } from '@/src/constants/businesses';

export const BRAND_IDENTITY = {
  name: 'Swarnim Inotecs',
  shortDescriptor: 'Connected technology education, engineering, talent, and product innovation.',
  visionStatement:
    'Building the next generation of technology creators through practical engineering, applied learning, and real-world product innovation.',
  personalityAttributes: [
    'Futuristic',
    'Visionary',
    'Intelligent',
    'Scientific',
    'Premium',
    'Human-centered',
    'Engineering-driven',
  ],
  inspirationDomains: [
    'Advanced robotics',
    'Aerospace engineering',
    'Artificial intelligence',
    'Research laboratories',
  ],
};

export const GENERATED_ASSETS = {
  astronautLab: '/src/assets/images/swarnim_astronaut_lab_1797663344013.jpg',
  circuitMacro: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
  roboticsArm: '/src/assets/images/swarnim_robotics_arm_1797663342582.jpg',
  marsHorizon: '/src/assets/images/swarnim_mars_horizon_1797663343573.jpg',
} as const;

export const VISUAL_ASSET_DIRECTIONS: VisualAssetDirection[] = [
  {
    id: 'astronaut-lab',
    title: 'Robotics Laboratory Environment',
    category: 'Editorial Photography',
    aspectRatio: '16/9',
    src: GENERATED_ASSETS.astronautLab,
    alt: 'Young Indian aerospace engineer inspecting an articulated robotic arm inside a dark futuristic laboratory',
    caption: 'Primary cinematic scene direction combining dark navy architecture with restrained cyan rim lighting.',
  },
  {
    id: 'robotics-arm',
    title: 'Precision Industrial Robotics',
    category: 'Hardware Study',
    aspectRatio: '4/3',
    src: GENERATED_ASSETS.roboticsArm,
    alt: 'Anodized dark slate industrial robotic arm with brushed titanium joints and satin metallic gold collars',
    caption: 'Metallic gold collars reserved sparingly for structural precision and brand character.',
  },
  {
    id: 'circuit-macro',
    title: 'Embedded Circuit Architecture',
    category: 'Macro Engineering',
    aspectRatio: '4/3',
    src: GENERATED_ASSETS.circuitMacro,
    alt: 'Macro view of a dark navy printed circuit board with metallic gold conductive traces and obsidian processor die',
    caption: 'High-contrast hardware macro photography representing practical electronics and engineering depth.',
  },
  {
    id: 'mars-horizon',
    title: 'Planetary Exploration Horizon',
    category: 'Future Inspiration',
    aspectRatio: '16/9',
    src: GENERATED_ASSETS.marsHorizon,
    alt: 'Astronaut silhouette and autonomous robotic rover overlooking a Martian canyon under warm amber twilight',
    caption: 'Warm aerospace amber communicates long-term scientific aspiration rather than current flight operations.',
    note: 'Aspirational imagery representing future-facing vision.',
  },
];

export const ARCHITECTURE_FOLDERS = [
  {
    path: 'src/styles/',
    role: 'Global CSS variables, fluid clamp scales, and reduced-motion rules.',
  },
  {
    path: 'src/constants/',
    role: 'Brand identity copy, design token metadata, business verticals, and route definitions.',
  },
  {
    path: 'src/components/ui/',
    role: 'Reusable buttons, cards, containers, section headings, overlays, modals, and skeletons.',
  },
  {
    path: 'src/components/layout/',
    role: 'Header, footer, and responsive 12-column grid guide shell.',
  },
  {
    path: 'src/components/motion/',
    role: 'MotionConfig, Reveal, ParallaxFrame, and shared easing/duration tokens.',
  },
  {
    path: 'src/components/three/',
    role: 'Typed SceneHost interface prepared for future Three.js and React Three Fiber phases.',
  },
  {
    path: 'src/hooks/',
    role: 'Client-side routing, scroll spy, and reduced-motion preference hooks.',
  },
  {
    path: 'src/pages/',
    role: 'Design System Preview and scaffolded route shells for upcoming build phases.',
  },
  {
    path: 'src/assets/',
    role: 'Cinematic photography, future 3D models, video reels, and local font assets.',
  },
];
