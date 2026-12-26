import { Canvas } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { useState } from 'react';
import { Gamepad2, Laptop, MousePointer2, OctagonAlert, Sparkles } from 'lucide-react';
import type { TraceNode } from '../content/investigation';
import { CameraRig, SceneLights } from './Shared3D';
import { SceneBoundary } from './SceneBoundary';

type NetworkSceneProps = {
  traceIndex: number;
  reducedMotion: boolean;
  onSelect: (node: TraceNode) => void;
  disabled: boolean;
};

const nodePositions: Record<TraceNode, [number, number, number]> = {
  tablet: [-4, 0.55, 0],
  game: [-1.4, 1.55, -0.4],
  advert: [-0.2, -0.25, 1.3],
  popup: [3.5, 1.2, 0],
};

const orderedNodes: TraceNode[] = ['tablet', 'game', 'advert', 'popup'];

function NetworkNode({
  node,
  traced,
  onSelect,
  disabled,
}: {
  node: TraceNode;
  traced: boolean;
  onSelect: (node: TraceNode) => void;
  disabled: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const colors: Record<TraceNode, string> = { tablet: '#3b82f6', game: '#10b981', advert: '#f59e0b', popup: '#ec4899' };
  const selectable = !disabled && node !== 'tablet';
  const active = traced || (selectable && hovered);

  return (
    <group
      position={nodePositions[node]}
      scale={active ? 1.09 : 1}
      onClick={(event) => { if (selectable) { event.stopPropagation(); onSelect(node); } }}
      onPointerOver={(event) => {
        if (selectable) {
          event.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
    >
      <mesh castShadow>
        {node === 'popup' ? <octahedronGeometry args={[0.8, 0]} /> : <boxGeometry args={[1.3, 1.1, 0.7]} />}
        <meshStandardMaterial color={colors[node]} emissive={active ? colors[node] : '#000000'} emissiveIntensity={active ? 0.35 : 0.08} />
      </mesh>
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.72, 0.9, 0.18, 6]} />
        <meshStandardMaterial color={traced ? '#fff2a3' : '#424c83'} />
      </mesh>
      {active && (
        <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.92, 1.1, 24]} />
          <meshBasicMaterial color="#fff2a3" />
        </mesh>
      )}
      <mesh position={[0, 0, 0.39]}><boxGeometry args={[0.64, 0.28, 0.04]} /><meshBasicMaterial color="#e7fbff" /></mesh>
    </group>
  );
}

function Network3D({ traceIndex, reducedMotion, onSelect, disabled, fallback }: NetworkSceneProps & { fallback: React.ReactNode }) {
  const cameraPositions: [number, number, number][] = [
    [-0.9, 7.6, 10.2],
    [0.2, 7.6, 10.1],
    [1.2, 7.5, 10.0],
  ];
  const cameraPos = cameraPositions[Math.min(traceIndex, cameraPositions.length - 1)];

  return (
    <SceneBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: cameraPos, fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop="demand"
        onPointerMissed={() => { document.body.style.cursor = ''; }}
      >
        <SceneLights />
        <CameraRig position={cameraPos} target={[0, 0.4, 0]} reducedMotion={reducedMotion} />
        <color attach="background" args={['#bae6fd']} />
        <mesh position={[0, -0.75, 0]} receiveShadow><boxGeometry args={[13, 0.3, 7.5]} /><meshStandardMaterial color="#4f46e5" /></mesh>
        <gridHelper args={[13, 20, '#818cf8', '#818cf8']} position={[0, -0.58, 0]} />
        <Line points={[nodePositions.tablet, nodePositions.game]} color={traceIndex > 0 || disabled ? '#fde047' : '#e0e7ff'} lineWidth={traceIndex > 0 || disabled ? 4.5 : 2.5} />
        <Line points={[nodePositions.game, nodePositions.advert]} color={traceIndex > 1 || (traceIndex === 1 && disabled) ? '#fde047' : '#e0e7ff'} lineWidth={traceIndex > 1 || (traceIndex === 1 && disabled) ? 4.5 : 2.5} />
        <Line points={[nodePositions.advert, nodePositions.popup]} color={traceIndex === 2 && disabled ? '#fde047' : '#e0e7ff'} lineWidth={traceIndex === 2 && disabled ? 4.5 : 2.5} />
        {orderedNodes.map((node, index) => (
          <NetworkNode
            key={node}
            node={node}
            traced={index === 0 || index < traceIndex + (disabled ? 1 : 0)}
            onSelect={onSelect}
            disabled={disabled}
          />
        ))}
      </Canvas>
    </SceneBoundary>
  );
}

function Network2D({ traceIndex }: Pick<NetworkSceneProps, 'traceIndex'>) {
  return (
    <svg className="scene-2d" viewBox="0 0 900 420" aria-hidden="true">
      <defs><pattern id="network-grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0v45" fill="none" stroke="#b4c1e4" strokeWidth="2" /></pattern></defs>
      <rect width="900" height="420" rx="24" fill="#c7e8ff" />
      <path d="M0 310 450 140 900 310v110H0Z" fill="url(#network-grid)" />
      <path d="m125 260 260-120M385 140l145 140M530 280l230-125" stroke="#fde047" strokeWidth="10" strokeLinecap="round" strokeDasharray={traceIndex > 0 ? '0' : '16 12'} />
      <g fill="#3b82f6"><path d="M90 215h90v90H90z" /><path d="M329 96h105v95H329z" fill="#10b981" /><path d="m493 231 95-15 15 95-95 15z" fill="#f59e0b" /><path d="m770 95 68 58-24 82-81 5-44-73z" fill="#ec4899" /></g>
      <g fill="#fff"><rect x="110" y="250" width="52" height="11" rx="5" /><path d="m350 160 20-30 20 30h-13v28h-14v-28z" /><circle cx="545" cy="265" r="22" fill="none" stroke="#fff" strokeWidth="8" /><path d="M770 135v40m0 20v4" stroke="#fff" strokeWidth="10" strokeLinecap="round" /></g>
    </svg>
  );
}

export function NetworkScene({ use3D, ...props }: NetworkSceneProps & { use3D: boolean }) {
  const fallback = <Network2D traceIndex={props.traceIndex} />;
  const labels: { node: TraceNode; label: string; sub: string; icon: React.ReactNode; className: string }[] = [
    { node: 'tablet', label: 'Sam’s tablet', sub: 'Starting device', icon: <Laptop />, className: 'node-tablet' },
    { node: 'game', label: 'Star Sketch game', sub: '4:01 · Normal', icon: <Gamepad2 />, className: 'node-game' },
    { node: 'advert', label: 'Free-coins advert', sub: '4:03 · Appeared', icon: <Sparkles />, className: 'node-advert' },
    { node: 'popup', label: 'Prize pop-up page', sub: '4:04 · Opened', icon: <OctagonAlert />, className: 'node-popup' },
  ];
  return (
    <section className="scene-frame network-scene" aria-label="Interactive network map">
      <div className="scene-frame__badge"><span className="status-dot" /> {use3D ? '3D NETWORK MAP' : '2D NETWORK MAP'} <span>CLUE VIEW</span></div>
      <div className="scene-canvas">{use3D ? <Network3D {...props} fallback={fallback} /> : fallback}</div>
      <div className="network-labels">
        {labels.map(({ node, label, sub, icon, className }, index) => {
          const selectable = node !== 'tablet';
          return (
            <button
              key={node}
              className={`network-node-label ${className} ${props.traceIndex > index - 1 && selectable ? 'is-traced' : ''}`}
              onClick={() => props.onSelect(node)}
              disabled={props.disabled || !selectable}
              aria-label={selectable ? `${label}, ${sub}. Trace this stop.` : `${label}, ${sub}`}
            >
              <span className="network-node-label__icon">{icon}</span>
              <span><strong>{label}</strong><small>{sub}</small></span>
              {selectable && !props.disabled && <MousePointer2 size={16} />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
