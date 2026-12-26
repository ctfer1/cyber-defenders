import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export function CameraRig({
  position,
  target,
  reducedMotion,
}: {
  position: [number, number, number];
  target: [number, number, number];
  reducedMotion: boolean;
}) {
  const { camera, invalidate } = useThree();
  const destination = useMemo(() => new THREE.Vector3(...position), [position[0], position[1], position[2]]);
  const lookTarget = useMemo(() => new THREE.Vector3(...target), [target[0], target[1], target[2]]);
  const currentLook = useRef(new THREE.Vector3(...target));

  useEffect(() => {
    if (reducedMotion) {
      camera.position.copy(destination);
      currentLook.current.copy(lookTarget);
      camera.lookAt(lookTarget);
    }
    invalidate();
  }, [camera, destination, invalidate, lookTarget, reducedMotion]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const posDistance = camera.position.distanceTo(destination);
    const lookDistance = currentLook.current.distanceTo(lookTarget);
    if (posDistance > 0.015 || lookDistance > 0.015) {
      const factor = 1 - Math.exp(-Math.min(delta, 0.1) * 4.2);
      camera.position.lerp(destination, factor);
      currentLook.current.lerp(lookTarget, factor);
      camera.lookAt(currentLook.current);
      invalidate();
    } else {
      camera.position.copy(destination);
      currentLook.current.copy(lookTarget);
      camera.lookAt(lookTarget);
    }
  });

  return null;
}

export function Robot3D({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.1, 0]}>
        <boxGeometry args={[0.72, 0.85, 0.5]} />
        <meshStandardMaterial color="#14d4c4" roughness={0.45} />
      </mesh>
      <mesh castShadow position={[0, 1.85, 0]}>
        <boxGeometry args={[1.12, 0.72, 0.64]} />
        <meshStandardMaterial color="#ffffff" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.86, 0.335]}>
        <boxGeometry args={[0.85, 0.4, 0.05]} />
        <meshStandardMaterial color="#1e1650" />
      </mesh>
      <mesh position={[-0.2, 1.86, 0.37]}><sphereGeometry args={[0.06, 12, 12]} /><meshBasicMaterial color="#5effea" /></mesh>
      <mesh position={[0.2, 1.86, 0.37]}><sphereGeometry args={[0.06, 12, 12]} /><meshBasicMaterial color="#5effea" /></mesh>
      <mesh position={[0, 1.43, 0.29]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.22, 0.22, 0.04]} /><meshStandardMaterial color="#ffd000" emissive="#f59e0b" emissiveIntensity={0.22} /></mesh>
      <mesh position={[0, 2.39, 0]}><cylinderGeometry args={[0.025, 0.025, 0.34, 8]} /><meshStandardMaterial color="#3b2c7a" /></mesh>
      <mesh position={[0, 2.58, 0]}><sphereGeometry args={[0.095, 12, 12]} /><meshStandardMaterial color="#ffbe0b" emissive="#f59e0b" emissiveIntensity={0.35} /></mesh>
      <mesh position={[-0.52, 1.12, 0]} rotation={[0, 0, -0.2]}><capsuleGeometry args={[0.12, 0.58, 4, 8]} /><meshStandardMaterial color="#ff5da2" /></mesh>
      <mesh position={[0.52, 1.12, 0]} rotation={[0, 0, 0.2]}><capsuleGeometry args={[0.12, 0.58, 4, 8]} /><meshStandardMaterial color="#ff5da2" /></mesh>
    </group>
  );
}

export function SceneLights() {
  return (
    <>
      <ambientLight intensity={1.7} />
      <hemisphereLight args={['#dff8ff', '#8172b5', 1.3]} />
      <directionalLight position={[4, 8, 6]} intensity={2.2} color="#fff8e9" />
      <directionalLight position={[-5, 4, -2]} intensity={0.8} color="#9feee5" />
    </>
  );
}
