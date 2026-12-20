import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createCarbonFiberTexture, highlightEmissive } from '../materials';

interface DroneModelProps {
  exploded: number;
  selectedComponentId: string | null;
  demoMode: string;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
}

const ARM_CONFIGS: ReadonlyArray<{
  id: string;
  x: number;
  z: number;
  angle: number;
  dir: number;
}> = [
  { id: 'fl', x: -1.32, z: 1.32, angle: Math.PI / 4, dir: 1 },
  { id: 'fr', x: 1.32, z: 1.32, angle: -Math.PI / 4, dir: -1 },
  { id: 'bl', x: -1.32, z: -1.32, angle: -Math.PI / 4, dir: -1 },
  { id: 'br', x: 1.32, z: -1.32, angle: Math.PI / 4, dir: 1 },
];

/**
 * Original procedural quadcopter drone with composite PBR geometry,
 * reversible exploded-view separation, clickable component selection,
 * and conceptual motion demonstration.
 */
export function DroneModel({
  exploded,
  selectedComponentId,
  demoMode,
  reducedMotion,
  onSelectComponent,
}: DroneModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const upperDeckRef = useRef<THREE.Group>(null);
  const fcRef = useRef<THREE.Group>(null);
  const sensorRef = useRef<THREE.Group>(null);
  const batteryRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.Group>(null);
  const skidsRef = useRef<THREE.Group>(null);
  const motorRefs = useRef<Array<THREE.Group | null>>([]);
  const propRefs = useRef<Array<THREE.Group | null>>([]);
  const propSpinRefs = useRef<Array<THREE.Group | null>>([]);
  const explodeProgress = useRef(exploded);
  const demoTime = useRef(0);

  const carbonMap = useMemo(() => createCarbonFiberTexture(5), []);

  const chassisGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.56, -0.78);
    shape.lineTo(0.56, -0.78);
    shape.lineTo(0.76, -0.45);
    shape.lineTo(0.76, 0.45);
    shape.lineTo(0.56, 0.78);
    shape.lineTo(-0.56, 0.78);
    shape.lineTo(-0.76, 0.45);
    shape.lineTo(-0.76, -0.45);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 2,
    });
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
  }, []);

  const bladeGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.06, -0.68);
    shape.quadraticCurveTo(-0.09, -0.15, -0.045, 0.0);
    shape.quadraticCurveTo(-0.09, 0.15, -0.06, 0.68);
    shape.lineTo(0.05, 0.68);
    shape.quadraticCurveTo(0.085, 0.18, 0.045, 0.0);
    shape.quadraticCurveTo(0.085, -0.18, 0.05, -0.68);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
    });
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      carbonMap.dispose();
      chassisGeo.dispose();
      bladeGeo.dispose();
    };
  }, [carbonMap, chassisGeo, bladeGeo]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    explodeProgress.current = THREE.MathUtils.damp(
      explodeProgress.current,
      exploded,
      7.5,
      dt
    );
    const e = explodeProgress.current;

    // Separate structural layers cleanly without overlap
    if (upperDeckRef.current) upperDeckRef.current.position.y = 0.68 + e * 0.5;
    if (fcRef.current) fcRef.current.position.y = 0.8 + e * 1.15;
    if (sensorRef.current) {
      sensorRef.current.position.y = 0.88 + e * 1.35;
      sensorRef.current.position.z = -0.46 - e * 0.4;
    }
    if (batteryRef.current) batteryRef.current.position.y = 0.37 - e * 0.32;
    if (cameraRef.current) {
      cameraRef.current.position.z = 0.72 + e * 0.65;
      cameraRef.current.position.y = 0.36 - e * 0.08;
    }
    if (skidsRef.current) skidsRef.current.position.y = -e * 0.16;

    ARM_CONFIGS.forEach((arm, idx) => {
      const mGroup = motorRefs.current[idx];
      const pGroup = propRefs.current[idx];
      const spinGroup = propSpinRefs.current[idx];
      const nx = Math.sign(arm.x);
      const nz = Math.sign(arm.z);
      if (mGroup) {
        mGroup.position.set(arm.x + nx * e * 0.32, 0.72 + e * 0.28, arm.z + nz * e * 0.32);
      }
      if (pGroup) {
        pGroup.position.set(arm.x + nx * e * 0.32, 0.9 + e * 1.05, arm.z + nz * e * 0.32);
      }
      if (spinGroup) {
        const shouldSpin = !reducedMotion && demoMode !== 'idle' && e < 0.05;
        if (shouldSpin) {
          spinGroup.rotation.y += dt * 16 * arm.dir;
        }
      }
    });

    // Conceptual root motion demonstrations
    if (rootRef.current) {
      let targetY = 0;
      let targetRx = 0;
      let targetRz = 0;
      let targetRy = 0;

      if (!reducedMotion && demoMode !== 'idle') {
        demoTime.current += dt;
        const t = demoTime.current;
        if (demoMode === 'hover') {
          targetY = 0.42 + Math.sin(t * 1.6) * 0.16;
        } else if (demoMode === 'pitch') {
          targetY = 0.38;
          targetRx = Math.sin(t * 1.3) * 0.16;
        } else if (demoMode === 'roll') {
          targetY = 0.38;
          targetRz = Math.sin(t * 1.3) * 0.18;
        } else if (demoMode === 'yaw') {
          targetY = 0.38;
          targetRy = t * 0.65;
        }
      } else {
        demoTime.current = 0;
      }

      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 5, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRx, 5, dt);
      rootRef.current.rotation.z = THREE.MathUtils.damp(rootRef.current.rotation.z, targetRz, 5, dt);
      if (demoMode === 'yaw' && !reducedMotion) {
        rootRef.current.rotation.y = targetRy;
      } else {
        rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, 0, 5, dt);
      }
    }
  });

  const airframeHL = highlightEmissive(selectedComponentId === 'airframe');
  const motorHL = highlightEmissive(selectedComponentId === 'motor');
  const propHL = highlightEmissive(selectedComponentId === 'propeller');
  const fcHL = highlightEmissive(selectedComponentId === 'flight-controller');
  const battHL = highlightEmissive(selectedComponentId === 'battery', '#D4AF67');
  const sensorHL = highlightEmissive(selectedComponentId === 'sensor');
  const camHL = highlightEmissive(selectedComponentId === 'camera');

  const stopSelect = (id: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onSelectComponent(id);
  };

  return (
    <group ref={rootRef}>
      {/* Lower Core Chassis & Four Diagonal Structural Arms */}
      <group position={[0, 0.54, 0]} onClick={stopSelect('airframe')}>
        <mesh geometry={chassisGeo} castShadow receiveShadow>
          <meshStandardMaterial
            map={carbonMap}
            color="#262f3d"
            roughness={0.55}
            metalness={0.28}
            {...airframeHL}
          />
        </mesh>

        {/* Gold Anodized Corner Standoffs */}
        {[
          [-0.48, -0.58],
          [0.48, -0.58],
          [-0.48, 0.58],
          [0.48, 0.58],
        ].map(([sx, sz], i) => (
          <mesh key={i} position={[sx, 0.08, sz]} castShadow>
            <cylinderGeometry args={[0.032, 0.032, 0.14, 16]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.88} roughness={0.24} />
          </mesh>
        ))}

        {/* Diagonal Structural Arms */}
        {ARM_CONFIGS.map((arm) => (
          <group
            key={arm.id}
            position={[arm.x * 0.54, 0.05, arm.z * 0.54]}
            rotation={[0, arm.angle, 0]}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.14, 0.068, 1.48]} />
              <meshStandardMaterial
                map={carbonMap}
                color="#202834"
                roughness={0.5}
                metalness={0.35}
                {...airframeHL}
              />
            </mesh>
            {/* Cyan accent strip along arm top */}
            <mesh position={[0, 0.038, 0]}>
              <boxGeometry args={[0.025, 0.008, 1.1]} />
              <meshStandardMaterial
                color="#7AD8F3"
                emissive="#7AD8F3"
                emissiveIntensity={0.32}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Upper Structural Deck */}
      <group ref={upperDeckRef} position={[0, 0.68, 0]} onClick={stopSelect('airframe')}>
        <mesh geometry={chassisGeo} scale={[0.92, 0.85, 0.92]} castShadow receiveShadow>
          <meshStandardMaterial
            map={carbonMap}
            color="#2a3444"
            roughness={0.48}
            metalness={0.32}
            {...airframeHL}
          />
        </mesh>
      </group>

      {/* Flight Controller Enclosure */}
      <group ref={fcRef} position={[0, 0.8, 0.02]} onClick={stopSelect('flight-controller')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.14, 0.56]} />
          <meshStandardMaterial
            color="#151f2d"
            roughness={0.42}
            metalness={0.45}
            {...fcHL}
          />
        </mesh>
        <mesh position={[0, 0.075, 0]}>
          <boxGeometry args={[0.38, 0.018, 0.38]} />
          <meshStandardMaterial color="#3c4c63" metalness={0.78} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.088, 0.19]}>
          <boxGeometry args={[0.16, 0.01, 0.02]} />
          <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.7} />
        </mesh>
      </group>

      {/* Top Sensor Dome Module */}
      <group ref={sensorRef} position={[0, 0.88, -0.46]} onClick={stopSelect('sensor')}>
        <mesh castShadow>
          <cylinderGeometry args={[0.17, 0.19, 0.14, 24]} />
          <meshStandardMaterial
            color="#202a38"
            metalness={0.72}
            roughness={0.28}
            {...sensorHL}
          />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.04, 24]} />
          <meshPhysicalMaterial
            color="#0c1d28"
            roughness={0.1}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <torusGeometry args={[0.175, 0.012, 10, 32]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>

      {/* Removable Battery Enclosure */}
      <group ref={batteryRef} position={[0, 0.37, -0.04]} onClick={stopSelect('battery')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.68, 0.24, 0.92]} />
          <meshStandardMaterial
            color="#1c2533"
            roughness={0.62}
            metalness={0.18}
            {...battHL}
          />
        </mesh>
        {/* Gold terminal band */}
        <mesh position={[0, 0, -0.465]}>
          <boxGeometry args={[0.38, 0.09, 0.02]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.9} roughness={0.25} />
        </mesh>
        {/* Retaining strap */}
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.72, 0.26, 0.12]} />
          <meshStandardMaterial color="#10151d" roughness={0.85} metalness={0.05} />
        </mesh>
      </group>

      {/* Forward Optical Camera Gimbal */}
      <group ref={cameraRef} position={[0, 0.36, 0.72]} onClick={stopSelect('camera')}>
        {/* Gimbal bracket */}
        <mesh position={[0, 0.1, -0.06]} castShadow>
          <boxGeometry args={[0.22, 0.12, 0.16]} />
          <meshStandardMaterial color="#2c3748" metalness={0.75} roughness={0.32} />
        </mesh>
        {/* Camera body */}
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.24, 0.22]} />
          <meshStandardMaterial
            color="#18212e"
            metalness={0.65}
            roughness={0.34}
            {...camHL}
          />
        </mesh>
        {/* Optical lens barrel */}
        <mesh position={[0, 0, 0.13]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.1, 0.1, 24]} />
          <meshStandardMaterial color="#38475c" metalness={0.88} roughness={0.2} />
        </mesh>
        {/* Gold lens accent ring */}
        <mesh position={[0, 0, 0.18]}>
          <torusGeometry args={[0.088, 0.008, 10, 28]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Glass lens element */}
        <mesh position={[0, 0, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.072, 0.072, 0.014, 24]} />
          <meshPhysicalMaterial
            color="#0b2e3d"
            metalness={0.15}
            roughness={0.06}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Four Brushless Motor Assemblies */}
      {ARM_CONFIGS.map((arm, idx) => (
        <group
          key={`motor-${arm.id}`}
          ref={(el) => {
            motorRefs.current[idx] = el;
          }}
          position={[arm.x, 0.72, arm.z]}
          onClick={stopSelect('motor')}
        >
          {/* Base mount */}
          <mesh position={[0, -0.07, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.19, 0.05, 24]} />
            <meshStandardMaterial color="#253041" metalness={0.72} roughness={0.34} />
          </mesh>
          {/* Motor bell */}
          <mesh castShadow>
            <cylinderGeometry args={[0.15, 0.15, 0.16, 24]} />
            <meshStandardMaterial
              color="#475870"
              metalness={0.9}
              roughness={0.22}
              {...motorHL}
            />
          </mesh>
          {/* Copper/gold stator band */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.153, 0.153, 0.04, 24]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.9} roughness={0.26} />
          </mesh>
          {/* Rotor shaft */}
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.032, 0.032, 0.08, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      ))}

      {/* Four Twin-Blade Spinning Propellers */}
      {ARM_CONFIGS.map((arm, idx) => (
        <group
          key={`prop-${arm.id}`}
          ref={(el) => {
            propRefs.current[idx] = el;
          }}
          position={[arm.x, 0.9, arm.z]}
          onClick={stopSelect('propeller')}
        >
          <group
            ref={(el) => {
              propSpinRefs.current[idx] = el;
            }}
          >
            {/* Spinner hub nut */}
            <mesh castShadow>
              <coneGeometry args={[0.058, 0.09, 18]} />
              <meshStandardMaterial color="#D4AF67" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Twin airfoil blades */}
            <mesh geometry={bladeGeo} castShadow>
              <meshStandardMaterial
                color="#1c222b"
                roughness={0.44}
                metalness={0.22}
                {...propHL}
              />
            </mesh>
            {/* Subtle cyan tip markers */}
            <mesh position={[0, 0.005, 0.64]}>
              <boxGeometry args={[0.095, 0.018, 0.055]} />
              <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.28} />
            </mesh>
            <mesh position={[0, 0.005, -0.64]}>
              <boxGeometry args={[0.095, 0.018, 0.055]} />
              <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.28} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Grounded Landing Skids (Flush at y = 0) */}
      <group ref={skidsRef} onClick={stopSelect('airframe')}>
        {[-0.62, 0.62].map((sx) => (
          <group key={sx} position={[sx, 0, 0]}>
            {/* Horizontal base rail resting flush on y = 0 */}
            <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.03, 0.03, 1.56, 14]} />
              <meshStandardMaterial color="#2a3545" roughness={0.48} metalness={0.62} />
            </mesh>
            {/* Rubber end caps */}
            {[-0.78, 0.78].map((sz) => (
              <mesh key={sz} position={[0, 0.03, sz]}>
                <sphereGeometry args={[0.034, 12, 12]} />
                <meshStandardMaterial color="#12161d" roughness={0.9} metalness={0.05} />
              </mesh>
            ))}
            {/* Twin vertical support struts */}
            {[-0.4, 0.4].map((sz) => (
              <mesh
                key={sz}
                position={[sx > 0 ? -0.06 : 0.06, 0.28, sz]}
                rotation={[0, 0, sx > 0 ? 0.22 : -0.22]}
                castShadow
              >
                <cylinderGeometry args={[0.024, 0.028, 0.52, 12]} />
                <meshStandardMaterial color="#37465c" roughness={0.4} metalness={0.72} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
