export type MissionId = 'phish' | 'popup' | 'quiz';

export type GameProgress = {
  version: 1;
  completed: Record<MissionId, boolean>;
  badges: MissionId[];
  skills: {
    messageSmarts: number;
    clueTracking: number;
    safeResponses: number;
  };
};

export type GraphicsMode = 'auto' | '2d';

export type GameSettings = {
  muted: boolean;
  reducedMotion: boolean;
  graphics: GraphicsMode;
};

export type Screen = 'home' | MissionId;

export type SoundKind = 'select' | 'correct' | 'complete' | 'whoosh';

export type GameSound = (kind: SoundKind) => void;
