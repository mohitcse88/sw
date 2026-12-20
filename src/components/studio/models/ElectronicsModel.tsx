import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createPcbTexture, highlightEmissive } from '../materials';

interface ElectronicsModelProps {
  exploded: number;
  selectedComponentId: string | null;
  demoMode: string;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
}

/**
 * Conceptual embedded electronics board built with procedural PCB copper traces,
 * separable exploded layers, clickable hardware blocks, and animated conceptual signal flow.
 */
export function ElectronicsModel({
  exploded,
  selectedComponentId,
  demoMode,
  reducedMotion,
  onSelectComponent,
}: ElectronicsModelProps) {
  const pcbRef = useRef<THREE.Group>(null);
  const mcuRef = useRef<THREE.Group>(null);
  const sensorRef = useRef<THREE.Group>(null);
  const connRef = useRef<THREE.Group>(null);
  const powerRef = useRef<THREE.Group>(null);
  const commRef = useRef<THREE.Group>(null);
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const explodeProgress = useRef(exploded);
  const signalT = useRef(0);

  const pcbMap = useMemo(() => createPcbTexture(), []);

  useEffect(() => {
    return () => {
      pcbMap.dispose();
    };
  }, [pcbMap]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    explodeProgress.current = THREE.MathUtils.damp(
      explodeProgress.current,
      exploded,
      7.5,
      dt
    );
    const e = explodeProgress.current;

    if (pcbRef.current) pcbRef.current.position.y = 0.14 - e * 0.08;
    if (mcuRef.current) mcuRef.current.position.y = 0.25 + e * 0.85;
    if (sensorRef.current) {
      sensorRef.current.position.set(-1.18 - e * 0.28, 0.26 + e * 0.65, -0.4 - e * 0.15);
    }
    if (connRef.current) {
      connRef.current.position.set(1.22 + e * 0.35, 0.27 + e * 0.45, 0.56 + e * 0.25);
    }
    if (powerRef.current) {
      powerRef.current.position.set(-0.92 - e * 0.25, 0.26 + e * 0.52, 0.58 + e * 0.25);
    }
    if (commRef.current) {
      commRef.current.position.set(1.06 + e * 0.32, 0.26 + e * 0.72, -0.54 - e * 0.25);
    }

    // Conceptual Signal Flow pulses (Sensor Input -> Processing -> Connector Output)
    const showFlow = demoMode === 'signal-flow' && !reducedMotion && e < 0.12;
    if (pulse1Ref.current && pulse2Ref.current) {
      pulse1Ref.current.visible = showFlow;
      pulse2Ref.current.visible = showFlow;
      if (showFlow) {
        signalT.current = (signalT.current + dt * 0.75) % 1;
        const p1 = signalT.current;
        pulse1Ref.current.position.set(
          THREE.MathUtils.lerp(-1.12, -0.1, p1),
          0.26,
          THREE.MathUtils.lerp(-0.4, 0, p1)
        );
        const p2 = (signalT.current + 0.5) % 1;
        pulse2Ref.current.position.set(
          THREE.MathUtils.lerp(0.1, 1.16, p2),
          0.26,
          THREE.MathUtils.lerp(0, 0.56, p2)
        );
      }
    }
  });

  const pcbHL = highlightEmissive(selectedComponentId === 'pcb');
  const mcuHL = highlightEmissive(selectedComponentId === 'microcontroller');
  const sensorHL = highlightEmissive(selectedComponentId === 'sensor-module');
  const connHL = highlightEmissive(selectedComponentId === 'connector', '#D4AF67');
  const pwrHL = highlightEmissive(selectedComponentId === 'power-management', '#D4AF67');
  const commHL = highlightEmissive(selectedComponentId === 'communication-module');

  const stopSelect = (id: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onSelectComponent(id);
  };

  return (
    <group>
      {/* Four Brass Corner Standoffs Flush at y = 0 */}
      {[
        [-1.38, -0.9],
        [1.38, -0.9],
        [-1.38, 0.9],
        [1.38, 0.9],
      ].map(([sx, sz], i) => (
        <mesh key={i} position={[sx, 0.07, sz]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.14, 6]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.9} roughness={0.26} />
        </mesh>
      ))}

      {/* PCB Substrate */}
      <group ref={pcbRef} position={[0, 0.14, 0]} onClick={stopSelect('pcb')}>
        <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.08, 2.2]} />
          <meshStandardMaterial
            map={pcbMap}
            roughness={0.44}
            metalness={0.18}
            {...pcbHL}
          />
        </mesh>
      </group>

      {/* Central Microcontroller Package */}
      <group ref={mcuRef} position={[0, 0.25, 0]} onClick={stopSelect('microcontroller')}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.09, 0.72]} />
          <meshStandardMaterial color="#181f29" roughness={0.38} metalness={0.25} {...mcuHL} />
        </mesh>
        {/* Brushed metal lid accent */}
        <mesh position={[0, 0.048, 0]}>
          <boxGeometry args={[0.52, 0.01, 0.52]} />
          <meshStandardMaterial color="#3c495e" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Metallic pin strips on four sides */}
        {[
          [0, 0.39, 0.56, 0.08],
          [0, -0.39, 0.56, 0.08],
          [0.39, 0, 0.08, 0.56],
          [-0.39, 0, 0.08, 0.56],
        ].map(([px, pz, sx, sz], i) => (
          <mesh key={i} position={[px, -0.025, pz]}>
            <boxGeometry args={[sx, 0.03, sz]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Sensor Module */}
      <group ref={sensorRef} position={[-1.18, 0.26, -0.4]} onClick={stopSelect('sensor-module')}>
        <mesh castShadow>
          <boxGeometry args={[0.48, 0.14, 0.44]} />
          <meshStandardMaterial color="#233142" roughness={0.45} metalness={0.4} {...sensorHL} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.03, 20]} />
          <meshPhysicalMaterial color="#0b2836" roughness={0.08} metalness={0.12} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.078, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.11, 0.012, 8, 24]} />
          <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* Connector Interface (USB-C housing + shrouded pin header) */}
      <group ref={connRef} position={[1.22, 0.27, 0.56]} onClick={stopSelect('connector')}>
        <mesh castShadow>
          <boxGeometry args={[0.42, 0.18, 0.56]} />
          <meshStandardMaterial color="#7e8d9e" metalness={0.9} roughness={0.22} {...connHL} />
        </mesh>
        <mesh position={[0.21, 0, 0]}>
          <boxGeometry args={[0.04, 0.09, 0.34]} />
          <meshStandardMaterial color="#0e131b" roughness={0.7} />
        </mesh>
        {/* Gold header pins */}
        {[-0.18, -0.09, 0, 0.09, 0.18].map((pz) => (
          <mesh key={pz} position={[-0.3, 0.06, pz]}>
            <cylinderGeometry args={[0.014, 0.014, 0.16, 8]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.94} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Power Management Rail (Inductor + Capacitors + Regulator) */}
      <group ref={powerRef} position={[-0.92, 0.26, 0.58]} onClick={stopSelect('power-management')}>
        <mesh position={[-0.14, 0.04, 0]} castShadow>
          <boxGeometry args={[0.3, 0.2, 0.3]} />
          <meshStandardMaterial color="#2f3642" roughness={0.5} metalness={0.48} {...pwrHL} />
        </mesh>
        {[[0.18, -0.09], [0.18, 0.14]].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 0.07, cz]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.26, 20]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.86} roughness={0.24} {...pwrHL} />
          </mesh>
        ))}
      </group>

      {/* Wireless Communication Module (RF Shield Can + Antenna Trace) */}
      <group ref={commRef} position={[1.06, 0.26, -0.54]} onClick={stopSelect('communication-module')}>
        <mesh castShadow>
          <boxGeometry args={[0.66, 0.14, 0.48]} />
          <meshStandardMaterial color="#8795a6" metalness={0.92} roughness={0.22} {...commHL} />
        </mesh>
        <mesh position={[0.42, -0.02, 0]}>
          <boxGeometry args={[0.16, 0.08, 0.26]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.35} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0.074, 0]}>
          <boxGeometry args={[0.44, 0.01, 0.02]} />
          <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Animated Conceptual Signal Flow Pulses */}
      <mesh ref={pulse1Ref} visible={false}>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshStandardMaterial
          color="#7AD8F3"
          emissive="#7AD8F3"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={pulse2Ref} visible={false}>
        <sphereGeometry args={[0.042, 12, 12]} />
        <meshStandardMaterial
          color="#F4CF93"
          emissive="#F4CF93"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
