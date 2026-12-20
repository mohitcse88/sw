import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createCarbonFiberTexture, highlightEmissive } from '../materials';

interface RobotModelProps {
  selectedComponentId: string | null;
  demoMode: string;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
}

/**
 * Original procedural humanoid robot with articulated parent-child limb hierarchies
 * (neck/head, shoulder -> upper arm -> elbow -> lower arm -> hand).
 * Grounded cleanly on a brushed steel circular plinth at y = 0.
 */
export function RobotModel({
  selectedComponentId,
  demoMode,
  reducedMotion,
  onSelectComponent,
}: RobotModelProps) {
  const headRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const demoTime = useRef(0);

  const carbonMap = useMemo(() => createCarbonFiberTexture(3), []);

  useEffect(() => {
    return () => {
      carbonMap.dispose();
    };
  }, [carbonMap]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    demoTime.current += dt;
    const t = demoTime.current;

    let headYaw = 0;
    let rShoulderX = 0.06;
    let rShoulderZ = -0.08;
    let rElbowX = -0.14;
    let lShoulderX = 0.06;
    let lElbowX = -0.14;

    if (!reducedMotion && demoMode === 'head-scan') {
      headYaw = Math.sin(t * 1.1) * 0.45;
    } else if (!reducedMotion && demoMode === 'arm-gesture') {
      headYaw = 0.14;
      rShoulderX = -0.85 + Math.sin(t * 1.4) * 0.22;
      rShoulderZ = -0.22;
      rElbowX = -0.82 + Math.cos(t * 1.4) * 0.16;
      lShoulderX = 0.14;
      lElbowX = -0.28;
    } else if (!reducedMotion) {
      // Restrained idle poise keeping mechanical joints grounded and realistic
      headYaw = Math.sin(t * 0.45) * 0.06;
      rShoulderX = 0.06 + Math.sin(t * 0.7) * 0.02;
      lShoulderX = 0.06 + Math.sin(t * 0.7 + 0.5) * 0.02;
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.damp(headRef.current.rotation.y, headYaw, 5, dt);
    }
    if (rightShoulderRef.current) {
      rightShoulderRef.current.rotation.x = THREE.MathUtils.damp(
        rightShoulderRef.current.rotation.x,
        rShoulderX,
        5,
        dt
      );
      rightShoulderRef.current.rotation.z = THREE.MathUtils.damp(
        rightShoulderRef.current.rotation.z,
        rShoulderZ,
        5,
        dt
      );
    }
    if (rightElbowRef.current) {
      rightElbowRef.current.rotation.x = THREE.MathUtils.damp(
        rightElbowRef.current.rotation.x,
        rElbowX,
        5,
        dt
      );
    }
    if (leftShoulderRef.current) {
      leftShoulderRef.current.rotation.x = THREE.MathUtils.damp(
        leftShoulderRef.current.rotation.x,
        lShoulderX,
        5,
        dt
      );
    }
    if (leftElbowRef.current) {
      leftElbowRef.current.rotation.x = THREE.MathUtils.damp(
        leftElbowRef.current.rotation.x,
        lElbowX,
        5,
        dt
      );
    }
  });

  const visionHL = highlightEmissive(selectedComponentId === 'vision-sensors');
  const jointsHL = highlightEmissive(selectedComponentId === 'mechanical-joints');
  const actHL = highlightEmissive(selectedComponentId === 'actuators', '#D4AF67');
  const ctrlHL = highlightEmissive(selectedComponentId === 'control-system');
  const frameHL = highlightEmissive(selectedComponentId === 'structural-frame');

  const stopSelect = (id: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onSelectComponent(id);
  };

  return (
    <group>
      {/* Low Brushed Plinth Ring Flush at y = 0 */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[0.92, 0.96, 0.06, 48]} />
        <meshStandardMaterial color="#182230" metalness={0.68} roughness={0.38} />
      </mesh>

      {/* Legs & Feet Seated Flush on Plinth Top (y = 0.06) */}
      {[-0.22, 0.22].map((lx) => (
        <group key={lx} position={[lx, 0.06, 0]}>
          {/* Articulated Foot */}
          <mesh
            position={[0, 0.05, 0.07]}
            castShadow
            receiveShadow
            onClick={stopSelect('structural-frame')}
          >
            <boxGeometry args={[0.2, 0.1, 0.36]} />
            <meshStandardMaterial color="#253142" metalness={0.65} roughness={0.36} {...frameHL} />
          </mesh>
          {/* Ankle Joint */}
          <mesh
            position={[0, 0.14, 0]}
            rotation={[0, 0, Math.PI / 2]}
            onClick={stopSelect('mechanical-joints')}
          >
            <cylinderGeometry args={[0.072, 0.072, 0.18, 20]} />
            <meshStandardMaterial color="#4a5a70" metalness={0.88} roughness={0.22} {...jointsHL} />
          </mesh>
          {/* Lower Leg / Shin */}
          <mesh
            position={[0, 0.38, 0]}
            castShadow
            receiveShadow
            onClick={stopSelect('structural-frame')}
          >
            <boxGeometry args={[0.19, 0.44, 0.21]} />
            <meshStandardMaterial color="#8b97a6" metalness={0.78} roughness={0.32} {...frameHL} />
          </mesh>
          <mesh position={[0, 0.38, 0.11]} onClick={stopSelect('structural-frame')}>
            <boxGeometry args={[0.11, 0.28, 0.025]} />
            <meshStandardMaterial map={carbonMap} color="#262f3b" roughness={0.5} metalness={0.25} />
          </mesh>
          {/* Knee Actuator Joint */}
          <mesh
            position={[0, 0.62, 0]}
            rotation={[0, 0, Math.PI / 2]}
            onClick={stopSelect('actuators')}
          >
            <cylinderGeometry args={[0.088, 0.088, 0.22, 22]} />
            <meshStandardMaterial color="#3c4c63" metalness={0.88} roughness={0.24} {...actHL} />
          </mesh>
          <mesh position={[lx > 0 ? 0.115 : -0.115, 0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.068, 0.01, 10, 24]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.92} roughness={0.22} />
          </mesh>
          {/* Upper Leg / Thigh */}
          <mesh
            position={[0, 0.86, 0]}
            castShadow
            receiveShadow
            onClick={stopSelect('structural-frame')}
          >
            <boxGeometry args={[0.21, 0.42, 0.23]} />
            <meshStandardMaterial color="#7d8999" metalness={0.76} roughness={0.34} {...frameHL} />
          </mesh>
        </group>
      ))}

      {/* Pelvis Housing */}
      <mesh position={[0, 1.12, 0]} castShadow receiveShadow onClick={stopSelect('structural-frame')}>
        <boxGeometry args={[0.66, 0.22, 0.34]} />
        <meshStandardMaterial map={carbonMap} color="#232c3a" roughness={0.52} metalness={0.3} {...frameHL} />
      </mesh>

      {/* Waist Spine Cylinder */}
      <mesh position={[0, 1.29, 0]} castShadow onClick={stopSelect('mechanical-joints')}>
        <cylinderGeometry args={[0.16, 0.18, 0.16, 20]} />
        <meshStandardMaterial color="#39475c" metalness={0.85} roughness={0.28} {...jointsHL} />
      </mesh>

      {/* Main Torso & Layered Armor */}
      <group position={[0, 1.59, 0]}>
        {/* Internal dark core */}
        <mesh castShadow receiveShadow onClick={stopSelect('structural-frame')}>
          <boxGeometry args={[0.72, 0.52, 0.38]} />
          <meshStandardMaterial map={carbonMap} color="#202936" roughness={0.52} metalness={0.32} {...frameHL} />
        </mesh>
        {/* Brushed titanium chest plate */}
        <mesh position={[0, 0.04, 0.04]} castShadow onClick={stopSelect('structural-frame')}>
          <boxGeometry args={[0.78, 0.38, 0.36]} />
          <meshStandardMaterial color="#8f9bab" metalness={0.8} roughness={0.28} {...frameHL} />
        </mesh>
        {/* Central Control System Core Enclosure */}
        <mesh position={[0, -0.02, 0.225]} onClick={stopSelect('control-system')}>
          <boxGeometry args={[0.24, 0.22, 0.045]} />
          <meshStandardMaterial color="#131c29" metalness={0.62} roughness={0.36} {...ctrlHL} />
        </mesh>
        {/* Subtle cyan core indicator line */}
        <mesh position={[0, -0.02, 0.252]} onClick={stopSelect('control-system')}>
          <boxGeometry args={[0.14, 0.022, 0.01]} />
          <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.85} />
        </mesh>
      </group>

      {/* Articulated Neck & Head */}
      <group ref={headRef} position={[0, 1.88, 0]}>
        {/* Neck actuator collar */}
        <mesh position={[0, 0.08, 0]} castShadow onClick={stopSelect('mechanical-joints')}>
          <cylinderGeometry args={[0.1, 0.12, 0.16, 20]} />
          <meshStandardMaterial color="#3c4a5e" metalness={0.86} roughness={0.24} {...jointsHL} />
        </mesh>
        {/* Head Helmet Shell */}
        <mesh position={[0, 0.3, 0]} castShadow onClick={stopSelect('structural-frame')}>
          <boxGeometry args={[0.34, 0.36, 0.34]} />
          <meshStandardMaterial color="#96a2b2" metalness={0.82} roughness={0.26} {...frameHL} />
        </mesh>
        {/* Curved Dark Glass Vision Visor */}
        <mesh position={[0, 0.3, 0.165]} onClick={stopSelect('vision-sensors')}>
          <boxGeometry args={[0.29, 0.22, 0.04]} />
          <meshPhysicalMaterial
            color="#07111a"
            metalness={0.2}
            roughness={0.08}
            clearcoat={1}
            {...visionHL}
          />
        </mesh>
        {/* Dual Optical Camera Rings */}
        {[-0.07, 0.07].map((ex) => (
          <mesh
            key={ex}
            position={[ex, 0.3, 0.19]}
            rotation={[Math.PI / 2, 0, 0]}
            onClick={stopSelect('vision-sensors')}
          >
            <cylinderGeometry args={[0.032, 0.032, 0.015, 20]} />
            <meshStandardMaterial color="#7AD8F3" emissive="#7AD8F3" emissiveIntensity={0.65} />
          </mesh>
        ))}
        {/* Ear Actuator Discs */}
        {[-0.18, 0.18].map((ax) => (
          <mesh
            key={ax}
            position={[ax, 0.3, 0]}
            rotation={[0, 0, Math.PI / 2]}
            onClick={stopSelect('actuators')}
          >
            <cylinderGeometry args={[0.075, 0.075, 0.045, 20]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.9} roughness={0.24} {...actHL} />
          </mesh>
        ))}
      </group>

      {/* Left Arm Hierarchy */}
      <group ref={leftShoulderRef} position={[-0.49, 1.72, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow onClick={stopSelect('mechanical-joints')}>
          <cylinderGeometry args={[0.105, 0.105, 0.18, 22]} />
          <meshStandardMaterial color="#3c4c63" metalness={0.88} roughness={0.24} {...jointsHL} />
        </mesh>
        <mesh position={[-0.05, -0.22, 0]} castShadow onClick={stopSelect('structural-frame')}>
          <boxGeometry args={[0.15, 0.36, 0.16]} />
          <meshStandardMaterial color="#8793a3" metalness={0.78} roughness={0.3} {...frameHL} />
        </mesh>
        <group ref={leftElbowRef} position={[-0.05, -0.44, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow onClick={stopSelect('actuators')}>
            <cylinderGeometry args={[0.08, 0.08, 0.17, 20]} />
            <meshStandardMaterial color="#38475c" metalness={0.88} roughness={0.25} {...actHL} />
          </mesh>
          <mesh position={[0, -0.21, 0]} castShadow onClick={stopSelect('structural-frame')}>
            <boxGeometry args={[0.135, 0.34, 0.145]} />
            <meshStandardMaterial map={carbonMap} color="#26303d" roughness={0.48} metalness={0.28} {...frameHL} />
          </mesh>
          <mesh position={[0, -0.44, 0]} castShadow onClick={stopSelect('structural-frame')}>
            <boxGeometry args={[0.11, 0.14, 0.08]} />
            <meshStandardMaterial color="#8793a3" metalness={0.78} roughness={0.32} />
          </mesh>
        </group>
      </group>

      {/* Right Arm Hierarchy (Mirrored, animated in Arm Gesture demo) */}
      <group ref={rightShoulderRef} position={[0.49, 1.72, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow onClick={stopSelect('mechanical-joints')}>
          <cylinderGeometry args={[0.105, 0.105, 0.18, 22]} />
          <meshStandardMaterial color="#3c4c63" metalness={0.88} roughness={0.24} {...jointsHL} />
        </mesh>
        <mesh position={[0.05, -0.22, 0]} castShadow onClick={stopSelect('structural-frame')}>
          <boxGeometry args={[0.15, 0.36, 0.16]} />
          <meshStandardMaterial color="#8793a3" metalness={0.78} roughness={0.3} {...frameHL} />
        </mesh>
        <group ref={rightElbowRef} position={[0.05, -0.44, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow onClick={stopSelect('actuators')}>
            <cylinderGeometry args={[0.08, 0.08, 0.17, 20]} />
            <meshStandardMaterial color="#38475c" metalness={0.88} roughness={0.25} {...actHL} />
          </mesh>
          <mesh position={[0, -0.21, 0]} castShadow onClick={stopSelect('structural-frame')}>
            <boxGeometry args={[0.135, 0.34, 0.145]} />
            <meshStandardMaterial map={carbonMap} color="#26303d" roughness={0.48} metalness={0.28} {...frameHL} />
          </mesh>
          <mesh position={[0, -0.44, 0]} castShadow onClick={stopSelect('structural-frame')}>
            <boxGeometry args={[0.11, 0.14, 0.08]} />
            <meshStandardMaterial color="#8793a3" metalness={0.78} roughness={0.32} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
