import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { CameraPreset } from '@/src/types/studio';

interface CameraControllerProps {
  activePreset: CameraPreset;
  transitionTrigger: number;
  autoRotate: boolean;
  isSoftwareGl: boolean;
  minDistance: number;
  maxDistance: number;
  onUserInteractStart?: () => void;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

/**
 * OrbitControls paired with smoothly damped camera preset transitions.
 * Immediately cancels scripted transitions on manual pointer/touch interaction
 * so the camera never fights the visitor.
 */
export function CameraController({
  activePreset,
  transitionTrigger,
  autoRotate,
  isSoftwareGl,
  minDistance,
  maxDistance,
  onUserInteractStart,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const isTransitioning = useRef(true);
  const userInteracting = useRef(false);

  useEffect(() => {
    _targetPos.set(...activePreset.position);
    _targetLook.set(...activePreset.target);
    isTransitioning.current = true;
  }, [activePreset, transitionTrigger]);

  useFrame((_, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isTransitioning.current && !userInteracting.current) {
      const dt = Math.min(rawDelta, 0.05);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 6.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 6.8, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 6.8, dt);

      controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 6.8, dt);
      controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 6.8, dt);
      controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 6.8, dt);
      controls.update();

      const distPos = camera.position.distanceTo(_targetPos);
      const distLook = controls.target.distanceTo(_targetLook);
      if (distPos < 0.015 && distLook < 0.015) {
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!isSoftwareGl}
      dampingFactor={0.06}
      enablePan={false}
      minDistance={minDistance}
      maxDistance={maxDistance}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI * 0.495}
      autoRotate={autoRotate && !isSoftwareGl && !userInteracting.current}
      autoRotateSpeed={0.72}
      onStart={() => {
        userInteracting.current = true;
        isTransitioning.current = false;
        onUserInteractStart?.();
      }}
      onEnd={() => {
        userInteracting.current = false;
      }}
    />
  );
}
