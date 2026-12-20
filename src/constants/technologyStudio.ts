import type { StudioModelDefinition, StudioModelId } from '@/src/types/studio';

export const STUDIO_INTRO_CONTENT = {
  eyebrow: 'INTERACTIVE TECHNOLOGY STUDIO',
  title: 'Explore engineering in three dimensions.',
  description:
    'Discover how software, electronics, mechanical structures, and intelligent control systems come together to create modern technology.',
  closingHeading: 'Understand technology. Experiment with it. Create something new.',
  closingDescription:
    'Exploring software logic alongside mechanical assemblies and electronics helps turn abstract theory into lasting engineering intuition.',
} as const;

export const STUDIO_MODELS: readonly StudioModelDefinition[] = [
  {
    id: 'drone',
    name: 'Conceptual Quadcopter Drone',
    shortLabel: 'Drone',
    category: 'Aerodynamics · Embedded Control · Robotics',
    disclaimer:
      'Conceptual educational visualization only—not a certified aircraft design or engineering build specification.',
    overview:
      'An original four-rotor educational quadcopter assembly demonstrating how airframe structure, propulsion, flight control electronics, power storage, and optical sensing work together.',
    instructions:
      'Drag to orbit 360°, scroll or pinch to zoom, scrub the Exploded View slider to separate assemblies, or click numbered markers to inspect each subsystem.',
    supportsExplodedView: true,
    explodeLabel: 'Exploded View',
    supportsHotspots: true,
    demoOptions: [
      { id: 'idle', label: 'Neutral', description: 'Assembled neutral display posture.' },
      { id: 'hover', label: 'Vertical', description: 'Conceptual propeller spin and gentle vertical lift motion.' },
      { id: 'pitch', label: 'Pitch', description: 'Gentle forward/backward tilt visualization.' },
      { id: 'roll', label: 'Roll', description: 'Gentle side-to-side banking visualization.' },
      { id: 'yaw', label: 'Yaw', description: 'Controlled horizontal heading rotation.' },
    ],
    cameraPresets: [
      { id: 'perspective', label: 'Perspective', position: [3.7, 2.35, 3.9], target: [0, 0.45, 0] },
      { id: 'front', label: 'Front', position: [0, 0.9, 4.9], target: [0, 0.45, 0] },
      { id: 'side', label: 'Side', position: [4.9, 0.9, 0], target: [0, 0.45, 0] },
      { id: 'top', label: 'Top', position: [0, 5.4, 0.25], target: [0, 0.4, 0] },
    ],
    components: [
      {
        id: 'airframe',
        name: 'Central Airframe',
        category: 'Mechanical Structure',
        description:
          'Rigid upper and lower structural plates tying the four motor arms, electronics bay, and landing supports together while managing vibration.',
        anchor: [0, 0.62, 0],
        explodeOffset: [0, 0.5, 0],
      },
      {
        id: 'motor',
        name: 'Brushless Motor Assembly',
        category: 'Propulsion',
        description:
          'Electromagnetic drive units mounted at each arm tip to spin the propellers smoothly in response to control signals.',
        anchor: [1.32, 0.72, 1.32],
        explodeOffset: [0.35, 0.28, 0.35],
      },
      {
        id: 'propeller',
        name: 'Twin-Blade Propeller',
        category: 'Aerodynamics',
        description:
          'Balanced airfoil blades producing upward thrust as they rotate. Counter-rotating pairs help balance rotational torque conceptually.',
        anchor: [-1.32, 0.9, 1.32],
        explodeOffset: [-0.35, 1.05, 0.35],
      },
      {
        id: 'flight-controller',
        name: 'Flight Controller',
        category: 'Embedded Control',
        description:
          'Central processor enclosure housing orientation logic that translates inputs and sensor readings into coordinated motor commands.',
        anchor: [0, 0.86, 0.02],
        explodeOffset: [0, 1.15, 0],
      },
      {
        id: 'battery',
        name: 'Battery Enclosure',
        category: 'Power System',
        description:
          'Removable central energy pack seated low in the chassis to help maintain balanced weight distribution.',
        anchor: [0, 0.38, -0.04],
        explodeOffset: [0, -0.45, 0],
      },
      {
        id: 'sensor',
        name: 'Top Sensor Module',
        category: 'Perception',
        description:
          'Compact upper sensing housing illustrating how distance, orientation, or environmental modules integrate into aerial platforms.',
        anchor: [0, 0.92, -0.52],
        explodeOffset: [0, 1.35, -0.4],
      },
      {
        id: 'camera',
        name: 'Optical Camera Gimbal',
        category: 'Imaging',
        description:
          'Forward-mounted imaging assembly illustrating stabilized optical observation and close-range visual inspection.',
        anchor: [0, 0.34, 0.86],
        explodeOffset: [0, -0.08, 0.65],
      },
    ],
    fallbackImage: '/src/assets/images/home_studio_drone_1797664722177.jpg',
    fallbackAlt: 'Conceptual matte-black multi-rotor drone photographed in a dark studio.',
    minDistance: 2.2,
    maxDistance: 9.5,
  },
  {
    id: 'robot',
    name: 'Conceptual Humanoid Robot',
    shortLabel: 'Humanoid Robot',
    category: 'Robotics · Mechanics · Sensing',
    disclaimer:
      'Original conceptual engineering visualization—not a verified or manufactured Swarnim Inotecs product.',
    overview:
      'An articulated industrial humanoid study illustrating how structural framing, harmonic mechanical joints, actuators, optical vision sensors, and onboard control enclosures combine in physical machines.',
    instructions:
      'Drag to orbit around the robot, switch between Neutral, Head Scan, and Arm Gesture demonstrations, or select any marker to inspect its subsystem role.',
    supportsExplodedView: false,
    supportsHotspots: true,
    demoOptions: [
      { id: 'neutral', label: 'Neutral Pose', description: 'Balanced standing neutral posture.' },
      { id: 'head-scan', label: 'Head Scan', description: 'Gentle horizontal head rotation demonstrating neck articulation.' },
      { id: 'arm-gesture', label: 'Arm Gesture', description: 'Controlled shoulder and elbow raise demonstrating linked joint kinematics.' },
    ],
    cameraPresets: [
      { id: 'perspective', label: 'Perspective', position: [3.2, 2.35, 4.1], target: [0, 1.28, 0] },
      { id: 'front', label: 'Front', position: [0, 1.55, 4.9], target: [0, 1.28, 0] },
      { id: 'side', label: 'Side', position: [4.9, 1.55, 0], target: [0, 1.28, 0] },
      { id: 'top', label: 'Top', position: [0, 5.1, 0.7], target: [0, 1.25, 0] },
    ],
    components: [
      {
        id: 'vision-sensors',
        name: 'Vision Sensors',
        category: 'Optical Perception',
        description:
          'Dual optical imaging units seated inside the dark head visor, illustrating how spatial awareness begins with visual sensing.',
        anchor: [0, 2.18, 0.25],
      },
      {
        id: 'mechanical-joints',
        name: 'Mechanical Joints',
        category: 'Articulation',
        description:
          'Hinged pivot assemblies linking shoulder, elbow, hip, and knee segments so connected limbs move cleanly within safe angular ranges.',
        anchor: [0.46, 1.72, 0.02],
      },
      {
        id: 'actuators',
        name: 'Rotational Actuators',
        category: 'Drive Systems',
        description:
          'Compact rotary drive housings positioned at major limb pivots to convert electrical control signals into controlled torque.',
        anchor: [-0.52, 1.36, 0.08],
      },
      {
        id: 'control-system',
        name: 'Control System Core',
        category: 'Embedded Logic',
        description:
          'Central torso electronics bay representing coordinated software logic, power regulation, and sensor-to-actuator communication.',
        anchor: [0, 1.56, 0.24],
      },
      {
        id: 'structural-frame',
        name: 'Structural Frame',
        category: 'Load-Bearing Chassis',
        description:
          'Layered matte titanium and composite body panels protecting internal routing while balancing overall rigidity and mass.',
        anchor: [0.22, 0.68, 0.14],
      },
    ],
    fallbackImage: '/src/assets/images/innovation_humanoid_robotics_1797667600385.jpg',
    fallbackAlt: 'Conceptual matte-titanium humanoid robotic upper torso mounted in a dark studio.',
    minDistance: 2.3,
    maxDistance: 9.0,
  },
  {
    id: 'electronics',
    name: 'Conceptual Electronics Board',
    shortLabel: 'Electronics Board',
    category: 'Electronics · Embedded Systems · IoT',
    disclaimer:
      'Illustrative conceptual circuit model only—not a functional schematic or electrical construction guide.',
    overview:
      'An embedded hardware study showing how a printed circuit board unifies a central microcontroller, sensing modules, power regulation, wireless communication, and external connector interfaces.',
    instructions:
      'Orbit or view from Top for a clear board layout, toggle Signal Flow to observe conceptual data movement (Input → Processing → Output), or explode the board layers.',
    supportsExplodedView: true,
    explodeLabel: 'Layer Separation',
    supportsHotspots: true,
    demoOptions: [
      { id: 'off', label: 'Static', description: 'Clean resting inspection state.' },
      { id: 'signal-flow', label: 'Signal Flow', description: 'Conceptual flow from Sensor Input through Processing to Output.' },
    ],
    cameraPresets: [
      { id: 'perspective', label: 'Perspective', position: [3.2, 2.75, 3.6], target: [0, 0.28, 0] },
      { id: 'front', label: 'Front', position: [0, 1.4, 4.6], target: [0, 0.25, 0] },
      { id: 'side', label: 'Side', position: [4.6, 1.2, 0], target: [0, 0.25, 0] },
      { id: 'top', label: 'Top', position: [0, 4.9, 0.18], target: [0, 0.2, 0] },
    ],
    components: [
      {
        id: 'pcb',
        name: 'Printed Circuit Board',
        category: 'Substrate & Routing',
        description:
          'Multi-layer insulating substrate carrying etched copper pathways that mechanically support and electrically link every mounted component.',
        anchor: [-1.1, 0.14, 0.85],
        explodeOffset: [0, -0.3, 0],
      },
      {
        id: 'microcontroller',
        name: 'Microcontroller',
        category: 'Processing Core',
        description:
          'Central integrated circuit executing embedded software logic to evaluate incoming sensor data and issue output signals.',
        anchor: [0, 0.34, 0],
        explodeOffset: [0, 0.85, 0],
      },
      {
        id: 'sensor-module',
        name: 'Sensor Module',
        category: 'Input Interface',
        description:
          'Dedicated sensing package representing physical-world measurement—such as temperature, light, motion, or proximity.',
        anchor: [-1.18, 0.34, -0.4],
        explodeOffset: [-0.28, 0.65, -0.15],
      },
      {
        id: 'connector',
        name: 'Connector Interface',
        category: 'I/O & Expansion',
        description:
          'Header pins and port hardware allowing external wires, displays, or test accessories to attach cleanly.',
        anchor: [1.35, 0.36, 0.68],
        explodeOffset: [0.38, 0.45, 0.25],
      },
      {
        id: 'power-management',
        name: 'Power Management',
        category: 'Regulation & Conditioning',
        description:
          'Filtering capacitors, inductor coils, and regulation hardware smoothing incoming energy for sensitive digital logic.',
        anchor: [-0.95, 0.38, 0.62],
        explodeOffset: [-0.25, 0.52, 0.25],
      },
      {
        id: 'communication-module',
        name: 'Communication Module',
        category: 'Wireless Link',
        description:
          'Shielded RF subsystem and antenna section illustrating how embedded boards exchange telemetry with connected devices.',
        anchor: [1.1, 0.38, -0.58],
        explodeOffset: [0.32, 0.72, -0.25],
      },
    ],
    fallbackImage: '/src/assets/images/swarnim_circuit_macro_1797663342630.jpg',
    fallbackAlt: 'Macro photograph of a dark printed circuit board with soldered electronic components.',
    minDistance: 2.0,
    maxDistance: 8.8,
  },
];

export function getStudioModelById(id: StudioModelId): StudioModelDefinition {
  return STUDIO_MODELS.find((m) => m.id === id) ?? STUDIO_MODELS[0];
}
