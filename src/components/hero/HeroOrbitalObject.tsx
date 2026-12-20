import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { HeroObjectConfig } from '@/src/types/hero';

interface HeroOrbitalObjectProps {
  config: HeroObjectConfig;
  transitionKey: number;
  transitionDirection: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isPaused: boolean;
  disableMotion: boolean;
}

const _targetMetalColor = new THREE.Color();
const _targetAccentColor = new THREE.Color();
const _targetEmissiveColor = new THREE.Color();
const _targetCoreTint = new THREE.Color();

/**
 * Sets up procedural RoomEnvironment IBL reflections directly on scene.environment
 * so brushed titanium and anodized gold rings catch realistic studio highlights.
 */
export function HeroStudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.04);
    const previousEnv = scene.environment;
    scene.environment = envTarget.texture;
    pmrem.dispose();
    room.dispose();

    return () => {
      scene.environment = previousEnv;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * Multi-part procedural PBR engineering artifact mounted inside the hero's open atmospheric depth zone.
 * Smoothly morphs silhouette geometry, shared PBR material palette, and damped rotational momentum per slide.
 */
export function HeroOrbitalObject({
  config,
  transitionKey,
  transitionDirection,
  pointerRef,
  isPaused,
  disableMotion,
}: HeroOrbitalObjectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const transitionImpulseRef = useRef(0);
  const lastKeyRef = useRef(transitionKey);
  const clockRef = useRef(0);

  // Shared PBR materials morph seamlessly across slide transitions and dispose cleanly on unmount
  const materials = useMemo(() => {
    return {
      metal: new THREE.MeshStandardMaterial({
        color: '#8d9bae',
        metalness: 0.88,
        roughness: 0.28,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: '#d4af67',
        metalness: 0.94,
        roughness: 0.22,
      }),
      emissive: new THREE.MeshStandardMaterial({
        color: '#7ad8f3',
        emissive: '#7ad8f3',
        emissiveIntensity: 0.95,
        metalness: 0.2,
        roughness: 0.2,
      }),
      beacon: new THREE.MeshStandardMaterial({
        color: '#7ad8f3',
        emissive: '#7ad8f3',
        emissiveIntensity: 1.3,
        toneMapped: false,
      }),
      core: new THREE.MeshPhysicalMaterial({
        color: '#0b2536',
        metalness: 0.25,
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
    };
  }, []);

  // Initialize shared material palette immediately on first mount
  useEffect(() => {
    materials.metal.color.set(config.metalColor);
    materials.accent.color.set(config.accentColor);
    materials.emissive.color.set(config.emissiveColor);
    materials.emissive.emissive.set(config.emissiveColor);
    materials.beacon.color.set(config.emissiveColor);
    materials.beacon.emissive.set(config.emissiveColor);
    materials.core.color.set(config.coreTint);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      materials.metal.dispose();
      materials.accent.dispose();
      materials.emissive.dispose();
      materials.beacon.dispose();
      materials.core.dispose();
    };
  }, [materials]);

  // Trigger a crisp physical spin/scale settle on slide transitions
  useEffect(() => {
    if (lastKeyRef.current === transitionKey) return;
    lastKeyRef.current = transitionKey;
    if (!disableMotion) {
      transitionImpulseRef.current = transitionDirection >= 0 ? 1 : -1;
    }
  }, [transitionKey, transitionDirection, disableMotion]);

  // Procedural beveled hexagonal frame geometry for the Engineering & Innovation preset
  const hexFrameGeo = useMemo(() => {
    const outerR = 1.48;
    const innerR = 1.24;
    const shape = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = Math.cos(a) * outerR;
      const y = Math.sin(a) * outerR;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const hole = new THREE.Path();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const x = Math.cos(a) * innerR;
      const y = Math.sin(a) * innerR;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    hole.closePath();
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      hexFrameGeo.dispose();
    };
  }, [hexFrameGeo]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const active = !isPaused && !disableMotion;

    if (active) {
      clockRef.current += dt;
    }
    const t = clockRef.current;

    if (Math.abs(transitionImpulseRef.current) > 0.002) {
      transitionImpulseRef.current *= Math.exp(-3.4 * dt);
    } else {
      transitionImpulseRef.current = 0;
    }
    const impulse = transitionImpulseRef.current;

    // Smooth material color-temperature morph per slide (zero GC allocations)
    const lerpAlpha = Math.min(1, dt * 4.5);
    _targetMetalColor.set(config.metalColor);
    _targetAccentColor.set(config.accentColor);
    _targetEmissiveColor.set(config.emissiveColor);
    _targetCoreTint.set(config.coreTint);

    materials.metal.color.lerp(_targetMetalColor, lerpAlpha);
    materials.accent.color.lerp(_targetAccentColor, lerpAlpha);
    materials.emissive.color.lerp(_targetEmissiveColor, lerpAlpha);
    materials.emissive.emissive.lerp(_targetEmissiveColor, lerpAlpha);
    materials.emissive.emissiveIntensity = THREE.MathUtils.damp(
      materials.emissive.emissiveIntensity,
      0.85 + Math.abs(impulse) * 1.15,
      5,
      dt
    );
    materials.beacon.color.lerp(_targetEmissiveColor, lerpAlpha);
    materials.beacon.emissive.lerp(_targetEmissiveColor, lerpAlpha);
    materials.core.color.lerp(_targetCoreTint, lerpAlpha);

    // Damped root tilt following mouse pointer + subtle hover buoyancy + transition scale settle
    if (rootRef.current) {
      const px = disableMotion ? 0 : pointerRef.current.x;
      const py = disableMotion ? 0 : pointerRef.current.y;

      const targetRx = config.tiltX + py * 0.24 + impulse * 0.16;
      const targetRy = config.tiltY + px * 0.34 + impulse * 0.65;
      const targetY = active ? Math.sin(t * 0.85) * 0.09 : 0;
      const targetScale = 1 - Math.abs(impulse) * 0.12;

      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRx, 4.5, dt);
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRy, 4.2, dt);
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 3.8, dt);

      const s = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, dt);
      rootRef.current.scale.setScalar(s);
    }

    const spinRate = active ? config.spinSpeed + Math.abs(impulse) * 1.35 : 0;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * spinRate * 0.55;
      outerRingRef.current.rotation.x = THREE.MathUtils.damp(
        outerRingRef.current.rotation.x,
        config.preset === 'orbital' ? 0.58 : config.preset === 'hexnode' ? 0.12 : 0.22,
        4,
        dt
      );
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * spinRate * 0.88;
      midRingRef.current.rotation.x = THREE.MathUtils.damp(
        midRingRef.current.rotation.x,
        config.preset === 'orbital' ? -0.95 : 1.15,
        4,
        dt
      );
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * spinRate * 1.2;
      innerRingRef.current.rotation.z -= dt * spinRate * 0.5;
    }
    if (beaconRef.current && active) {
      beaconRef.current.rotation.z += dt * spinRate * 1.65;
    }
    if (coreRef.current && active) {
      coreRef.current.rotation.y += dt * spinRate * 0.4;
    }
  });

  const isHex = config.preset === 'hexnode';
  const isOrbital = config.preset === 'orbital';

  return (
    <group ref={rootRef} scale={1}>
      {/* Outer Primary Frame — Machined Ring or Extruded Hex Frame */}
      <group ref={outerRingRef}>
        {isHex ? (
          <mesh geometry={hexFrameGeo} material={materials.metal} />
        ) : (
          <mesh material={materials.metal}>
            <torusGeometry args={[1.45, 0.055, 20, 72]} />
          </mesh>
        )}

        {/* Six/Four Cardinal Anodized Detent Pins */}
        {(isHex ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3]).map((idx, _, arr) => {
          const a = (idx / arr.length) * Math.PI * 2;
          const r = isHex ? 1.38 : 1.45;
          return (
            <mesh
              key={idx}
              position={[Math.cos(a) * r, Math.sin(a) * r, 0]}
              rotation={[0, 0, a]}
              material={materials.accent}
            >
              <cylinderGeometry args={[0.042, 0.042, 0.22, 12]} />
            </mesh>
          );
        })}

        {/* Orbiting Precision Beacon Node */}
        <group ref={beaconRef}>
          <mesh position={[isHex ? 1.62 : 1.68, 0, 0]} material={materials.beacon}>
            <sphereGeometry args={[0.068, 16, 16]} />
          </mesh>
          <mesh
            position={[isHex ? 1.62 : 1.68, 0, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.accent}
          >
            <torusGeometry args={[0.12, 0.012, 8, 24]} />
          </mesh>
        </group>
      </group>

      {/* Secondary Counter-Rotating Gimbal Ring */}
      <group ref={midRingRef}>
        <mesh material={materials.accent}>
          <torusGeometry args={[isOrbital ? 1.18 : 1.08, 0.036, 16, 64]} />
        </mesh>
        {/* Two subtle emissive arc markers */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * (isOrbital ? 1.18 : 1.08), 0, 0]}
            material={materials.emissive}
          >
            <boxGeometry args={[0.055, 0.22, 0.055]} />
          </mesh>
        ))}
      </group>

      {/* Inner Precision Stabilization Ring */}
      <group ref={innerRingRef}>
        <mesh material={materials.metal}>
          <torusGeometry args={[0.74, 0.024, 14, 48]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.emissive}>
          <torusGeometry args={[0.74, 0.012, 10, 48]} />
        </mesh>
      </group>

      {/* Central Optical Core Assembly */}
      <group>
        <mesh ref={coreRef} material={materials.core}>
          <icosahedronGeometry args={[0.38, isOrbital ? 3 : 2]} />
        </mesh>
        {/* Inner glowing precision filament core */}
        <mesh material={materials.emissive}>
          <octahedronGeometry args={[0.2, 0]} />
        </mesh>
        {/* Equatorial collar ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.accent}>
          <torusGeometry args={[0.45, 0.018, 12, 42]} />
        </mesh>
      </group>
    </group>
  );
}
