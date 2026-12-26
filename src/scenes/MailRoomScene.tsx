import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import { ArrowDown, Mail, MousePointer2 } from 'lucide-react';
import type { MessageVerdict } from '../content/lesson';
import { SceneBoundary } from './SceneBoundary';
import { CameraRig, Robot3D, SceneLights } from './Shared3D';

export type MailScenePhase = 'story' | 'demo' | 'practice' | 'recap';

type MailRoomProps = {
  phase: MailScenePhase;
  messageIndex: number;
  sortedVerdict: MessageVerdict | null;
  reducedMotion: boolean;
  onInspect: () => void;
  onSort?: (verdict: MessageVerdict) => void;
};

function Envelope({
  position,
  active,
  onClick,
}: {
  position: [number, number, number];
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const glow = hovered || active;
  return (
    <group
      position={position}
      rotation={[-0.08, -0.18, 0]}
      onClick={(event) => { event.stopPropagation(); onClick(); }}
      onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      <mesh castShadow scale={glow ? 1.06 : 1}>
        <boxGeometry args={[2.15, 1.35, 0.18]} />
        <meshStandardMaterial color={glow ? '#fff9c9' : '#ffffff'} emissive={glow ? '#ffd656' : '#000000'} emissiveIntensity={glow ? 0.25 : 0} />
      </mesh>
      <mesh position={[0, 0.03, 0.105]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.04, 1.04, 0.025]} />
        <meshStandardMaterial color="#dce9ff" />
      </mesh>
      <mesh position={[0, -0.17, 0.13]}>
        <boxGeometry args={[2.04, 0.65, 0.04]} />
        <meshStandardMaterial color={glow ? '#fff9c9' : '#ffffff'} />
      </mesh>
      <mesh position={[0, -0.1, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.04, 24]} />
        <meshStandardMaterial color="#ec4899" emissive="#db2777" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

function SortingBin({
  x,
  color,
  mark,
  highlighted,
  interactive,
  onSelect,
}: {
  x: number;
  color: string;
  mark: 'check' | 'alert';
  highlighted: boolean;
  interactive: boolean;
  onSelect?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const active = highlighted || (interactive && hovered);
  return (
    <group
      position={[x, 0.75, -0.35]}
      scale={active ? 1.08 : 1}
      onClick={(event) => {
        if (!interactive || !onSelect) return;
        event.stopPropagation();
        onSelect();
      }}
      onPointerOver={(event) => {
        if (!interactive) return;
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[1.5, 1.15, 1.5]} />
        <meshStandardMaterial color={color} emissive={active ? color : '#000000'} emissiveIntensity={active ? 0.35 : 0} />
      </mesh>
      <mesh position={[0, 0.61, 0]}>
        <boxGeometry args={[1.68, 0.15, 1.65]} />
        <meshStandardMaterial color={active ? '#fff3a8' : color} />
      </mesh>
      <mesh position={[0, 0.12, 0.77]}>
        {mark === 'check' ? <torusGeometry args={[0.27, 0.07, 8, 24]} /> : <octahedronGeometry args={[0.32, 0]} />}
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function MailRoom3D({
  phase,
  messageIndex,
  sortedVerdict,
  reducedMotion,
  onInspect,
  onSort,
  fallback,
}: MailRoomProps & { fallback: React.ReactNode }) {
  const cameraPosition: [number, number, number] = phase === 'practice'
    ? sortedVerdict === 'safe'
      ? [-1.3, 4.1, 8.6]
      : sortedVerdict === 'suspicious'
        ? [1.3, 4.1, 8.6]
        : [0, 4.1, 8.4]
    : phase === 'recap'
      ? [6.2, 5.2, 9.8]
      : [0, 5.2, 10.8];

  const cameraTarget: [number, number, number] = phase === 'practice' && sortedVerdict
    ? [sortedVerdict === 'safe' ? -2.2 : 2.2, 1.1, 0]
    : [0, 1.1, 0];

  const envelopePosition: [number, number, number] = phase === 'practice' && sortedVerdict === 'safe'
    ? [-4.2, 2.35, -0.35]
    : phase === 'practice' && sortedVerdict === 'suspicious'
      ? [4.2, 2.35, -0.35]
      : [0, 2.1, 0.45];

  const canSortInScene = phase === 'practice' && sortedVerdict === null && Boolean(onSort);

  return (
    <SceneBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: cameraPosition, fov: 42, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop="demand"
        onPointerMissed={() => { document.body.style.cursor = ''; }}
      >
        <SceneLights />
        <CameraRig position={cameraPosition} target={cameraTarget} reducedMotion={reducedMotion} />
        <color attach="background" args={['#bce3ff']} />
        <fog attach="fog" args={['#bce3ff', 15, 27]} />
        <mesh position={[0, -0.13, 0]} receiveShadow><boxGeometry args={[15, 0.25, 12]} /><meshStandardMaterial color="#5b46e8" /></mesh>
        <mesh position={[0, 4.3, -4]}><boxGeometry args={[15, 8.5, 0.3]} /><meshStandardMaterial color="#eef2ff" /></mesh>
        <mesh position={[-7.3, 4, 0]}><boxGeometry args={[0.3, 8, 8]} /><meshStandardMaterial color="#ddd6fe" /></mesh>
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.68, 2.86, 48]} /><meshBasicMaterial color="#45f7df" /></mesh>
        <mesh position={[0, 1.2, -2.9]}><boxGeometry args={[5.3, 0.24, 1.15]} /><meshStandardMaterial color="#ffffff" /></mesh>
        {[...Array(6)].map((_, index) => (
          <group key={index} position={[-2.05 + (index % 3) * 2.05, 2.05 + Math.floor(index / 3) * 1.5, -3.62]}>
            <mesh>
              <boxGeometry args={[1.6, 1.15, 0.25]} />
              <meshStandardMaterial
                color={index < messageIndex || (index === messageIndex && sortedVerdict !== null)
                  ? '#2dd4bf'
                  : index === messageIndex && phase === 'practice'
                    ? '#ffd43b'
                    : '#93c5fd'}
              />
            </mesh>
            <mesh position={[0, 0, 0.16]}><boxGeometry args={[1.15, 0.1, 0.06]} /><meshStandardMaterial color="#4338ca" /></mesh>
          </group>
        ))}
        <mesh position={[0, 0.45, 0.45]} castShadow><cylinderGeometry args={[1.25, 1.5, 0.8, 8]} /><meshStandardMaterial color="#3b1d96" /></mesh>
        <mesh position={[0, 0.92, 0.45]}><cylinderGeometry args={[2, 1.8, 0.22, 8]} /><meshStandardMaterial color="#38f2d8" emissive="#06b6d4" emissiveIntensity={0.18} /></mesh>
        <Envelope position={envelopePosition} active={phase === 'practice'} onClick={onInspect} />
        <SortingBin
          x={-4.3}
          color="#10b981"
          mark="check"
          highlighted={sortedVerdict === 'safe'}
          interactive={canSortInScene}
          onSelect={() => onSort?.('safe')}
        />
        <SortingBin
          x={4.3}
          color="#ec4899"
          mark="alert"
          highlighted={sortedVerdict === 'suspicious'}
          interactive={canSortInScene}
          onSelect={() => onSort?.('suspicious')}
        />
        <Robot3D position={[-3.15, 0, 2.2]} />
        <mesh position={[3.3, 2.5, -2.5]} rotation={[0, -0.4, 0]}><boxGeometry args={[1.8, 1.2, 0.12]} /><meshStandardMaterial color="#1e1650" /></mesh>
        <mesh position={[3.3, 2.5, -2.42]} rotation={[0, -0.4, 0]}><planeGeometry args={[1.55, 0.9]} /><meshBasicMaterial color="#5efce8" /></mesh>
      </Canvas>
    </SceneBoundary>
  );
}

function MailRoom2D({ phase, messageIndex, sortedVerdict }: Pick<MailRoomProps, 'phase' | 'messageIndex' | 'sortedVerdict'>) {
  const envelopeTransform = phase === 'practice' && sortedVerdict === 'safe'
    ? 'translate(90 150) rotate(-8)'
    : phase === 'practice' && sortedVerdict === 'suspicious'
      ? 'translate(545 148) rotate(8)'
      : 'translate(315 178) rotate(-5)';
  return (
    <svg className="scene-2d" viewBox="0 0 800 420" aria-hidden="true">
      <rect width="800" height="420" rx="24" fill="#c7e8ff" />
      <path d="M0 315 400 230 800 315v105H0Z" fill="#6353e8" />
      <path d="M90 40h350v190H90z" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="8" />
      {[...Array(6)].map((_, index) => (
        <g key={index} transform={`translate(${115 + (index % 3) * 105} ${65 + Math.floor(index / 3) * 83})`}>
          <rect
            width="85"
            height="62"
            rx="7"
            fill={index < messageIndex || (index === messageIndex && sortedVerdict !== null)
              ? '#34d399'
              : index === messageIndex && phase === 'practice'
                ? '#ffd43b'
                : '#93c5fd'}
          />
          <path d="M15 38h55" stroke="#4338ca" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx="400" cy="345" rx="130" ry="32" fill="#312e81" opacity=".28" />
      <path d="m280 290 120-55 120 55-22 78H298Z" fill="#3b1d96" />
      <ellipse cx="400" cy="287" rx="122" ry="45" fill="#45f7df" />
      <g transform={envelopeTransform}>
        <rect width="170" height="105" rx="8" fill="#fff3b0" stroke="#7c3aed" strokeWidth="6" />
        <path d="m5 5 80 60L165 5" fill="#e0f2fe" stroke="#818cf8" strokeWidth="4" />
        <circle cx="85" cy="72" r="14" fill="#ec4899" />
      </g>
      <g transform="translate(590 256)"><path d="M0 20 90 0v120L0 140Z" fill="#ec4899" /><path d="M45 45v36m0 15v5" stroke="#fff" strokeWidth="10" strokeLinecap="round" /></g>
      <g transform="translate(125 259)"><path d="M0 0 90 20v120L0 120Z" fill="#10b981" /><circle cx="47" cy="67" r="25" fill="none" stroke="#fff" strokeWidth="8" /></g>
      <g transform="translate(555 52)"><rect width="72" height="67" rx="22" fill="#fff" stroke="#3b1d96" strokeWidth="5" /><rect x="11" y="19" width="50" height="27" rx="10" fill="#1e1650" /><circle cx="27" cy="33" r="4.5" fill="#5effea" /><circle cx="45" cy="33" r="4.5" fill="#5effea" /><path d="M36 52V75" stroke="#3b1d96" strokeWidth="5" /><circle cx="36" cy="2" r="7" fill="#ffbe0b" /></g>
    </svg>
  );
}

export function MailRoomScene(props: MailRoomProps & { use3D: boolean }) {
  const { use3D, phase, sortedVerdict } = props;
  const fallback = <MailRoom2D phase={phase} messageIndex={props.messageIndex} sortedVerdict={sortedVerdict} />;
  return (
    <section className="scene-frame mail-scene" aria-label="Interactive mail room; use the labelled controls to inspect and sort each message">
      <div className="scene-frame__badge"><span className="status-dot" /> {use3D ? '3D MAIL ROOM' : '2D MAIL ROOM'} <span>CAM 0{phase === 'practice' ? '2' : phase === 'recap' ? '3' : '1'}</span></div>
      <div className="scene-canvas">{use3D ? <MailRoom3D {...props} fallback={fallback} /> : fallback}</div>
      <div className="scene-bin-label scene-bin-label--safe">✓ SAFE DELIVERY</div>
      <div className="scene-bin-label scene-bin-label--suspicious">! SUSPICIOUS CHECK</div>
      {phase === 'practice' && (
        <button className="scene-object-button" onClick={props.onInspect}>
          <MousePointer2 size={18} /><span>Inspect message {props.messageIndex + 1}</span><ArrowDown size={17} />
        </button>
      )}
      <div className="scene-caption">
        <Mail size={17} />
        <span>
          {phase === 'practice'
            ? sortedVerdict
              ? `Message sorted into the ${sortedVerdict} bay!`
              : 'Read the message, then choose a sorting bay (or click a 3D bin).'
            : 'Bit’s mail scanner checks every delivery carefully.'}
        </span>
      </div>
    </section>
  );
}
