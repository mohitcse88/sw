import { useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createRadialShadowTexture } from './materials';

interface SceneLightingProps {
  isSoftwareGl: boolean;
}

/**
 * Balanced dark-studio PBR lighting rig using a procedural RoomEnvironment
 * for authentic metallic/glass reflections, warm/cool contrast, tight shadows,
 * and a grounded turntable floor surface with soft radial contact shadow.
 */
export function SceneLighting({ isSoftwareGl }: SceneLightingProps) {
  const { gl, scene } = useThree();
  const shadowTex = useMemo(() => createRadialShadowTexture(), []);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.fog = new THREE.Fog('#070B12', 11, 24);
    pmrem.dispose();

    return () => {
      scene.environment = null;
      scene.fog = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  useEffect(() => {
    return () => {
      shadowTex.dispose();
    };
  }, [shadowTex]);

  return (
    <>
      <color attach="background" args={['#070B12']} />

      {/* Warm/cool hemisphere ambient contrast */}
      <hemisphereLight args={['#b8d4ef', '#121720', 1.02]} />

      {/* Primary warm studio key light */}
      <directionalLight
        position={[5.8, 8.6, 5.2]}
        intensity={2.6}
        color="#fff3e2"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />

      {/* Cool cyan rim/back separation light */}
      <directionalLight
        position={[-5.4, 4.6, -5.2]}
        intensity={1.35}
        color="#7AD8F3"
      />

      {/* Subtle gold grazing side fill for metallic edges */}
      <directionalLight
        position={[4.6, 2.2, -4.4]}
        intensity={0.72}
        color="#F4CF93"
      />

      {/* Subtle cool overhead soft fill for top-down preset clarity */}
      <directionalLight position={[0, 7.5, -1.5]} intensity={0.42} color="#d6e8ff" />

      {/* Studio floor plane + subtle brushed turntable ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.006, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#070B12" roughness={0.78} metalness={0.22} />
      </mesh>

      {/* Soft grounded radial contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <planeGeometry args={[5.6, 5.6]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </mesh>

      {/* Architectural subtle reference turntable rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[1.64, 1.662, 72]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.07} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[2.18, 2.215, 72]} />
        <meshBasicMaterial color="#7AD8F3" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[2.68, 2.695, 72]} />
        <meshBasicMaterial color="#D4AF67" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </>
  );
}
