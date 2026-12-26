import { useMemo } from 'react';
import type { GameSettings } from './types';

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export function checkGraphics() {
  let webgl = false;
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    webgl = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl = false;
  }
  const lowPowerDevice = (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2)
    || ((navigator as NavigatorWithMemory).deviceMemory ?? 8) <= 2;
  return { webgl, lowPowerDevice };
}

export function useGraphics(settings: GameSettings) {
  return useMemo(() => {
    const capability = checkGraphics();
    const canUse3D = capability.webgl && !capability.lowPowerDevice;
    const use3D = canUse3D && settings.graphics === 'auto';
    const graphicsNote = !capability.webgl
      ? 'WebGL is unavailable, so the accessible 2D scenes are active.'
      : capability.lowPowerDevice
        ? 'This looks like a lower-power device. Lightweight 2D scenes are active.'
        : settings.graphics === '2d'
          ? 'Lightweight 2D scenes are active. You can switch to 3D at any time.'
          : 'Low-poly 3D scenes are active. Fixed viewpoints keep exploring easy.';
    return { use3D, canUse3D, graphicsNote };
  }, [settings.graphics]);
}
