import type { GameProgress, GameSettings, MissionId } from './types';

const PROGRESS_KEY = 'cyber-defenders-progress-v1';
const SETTINGS_KEY = 'cyber-defenders-settings-v1';

export const defaultProgress: GameProgress = {
  version: 1,
  completed: { phish: false, popup: false, quiz: false },
  badges: [],
  skills: { messageSmarts: 0, clueTracking: 0, safeResponses: 0 },
};

export function loadProgress(): GameProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return structuredClone(defaultProgress);
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    if (parsed.version !== 1 || !parsed.completed || !Array.isArray(parsed.badges)) {
      return structuredClone(defaultProgress);
    }
    return {
      version: 1,
      completed: {
        phish: parsed.completed.phish === true,
        popup: parsed.completed.popup === true,
        quiz: parsed.completed.quiz === true,
      },
      badges: parsed.badges.filter((badge): badge is MissionId =>
        badge === 'phish' || badge === 'popup' || badge === 'quiz',
      ),
      skills: {
        messageSmarts: parsed.skills?.messageSmarts === 1 ? 1 : 0,
        clueTracking: parsed.skills?.clueTracking === 1 ? 1 : 0,
        safeResponses: parsed.skills?.safeResponses === 1 ? 1 : 0,
      },
    };
  } catch {
    return structuredClone(defaultProgress);
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // The game still works if browser storage is unavailable.
  }
}

export function loadSettings(): GameSettings {
  const systemReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { muted: false, reducedMotion: systemReducedMotion, graphics: 'auto' };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      muted: parsed.muted === true,
      reducedMotion: typeof parsed.reducedMotion === 'boolean'
        ? parsed.reducedMotion
        : systemReducedMotion,
      graphics: parsed.graphics === '2d' ? '2d' : 'auto',
    };
  } catch {
    return { muted: false, reducedMotion: systemReducedMotion, graphics: 'auto' };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Preferences simply reset next visit if storage is unavailable.
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Nothing else is stored or sent anywhere.
  }
}
