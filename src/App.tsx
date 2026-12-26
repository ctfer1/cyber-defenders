import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { LoaderCircle, Volume2 } from 'lucide-react';
import { GameHeader } from './components/GameHeader';
import { SettingsDialog } from './components/Dialog';
import { clearProgress, defaultProgress, loadProgress, loadSettings, saveProgress, saveSettings } from './game/storage';
import { useGraphics } from './game/graphics';
import type { GameProgress, GameSettings, MissionId, Screen, SoundKind } from './game/types';
import { Home } from './pages/Home';

const PhishLesson = lazy(() => import('./pages/PhishLesson').then((module) => ({ default: module.PhishLesson })));
const Investigation = lazy(() => import('./pages/Investigation').then((module) => ({ default: module.Investigation })));
const Quiz = lazy(() => import('./pages/Quiz').then((module) => ({ default: module.Quiz })));

const soundNames: Record<SoundKind, string> = {
  select: 'soft inspection beep',
  correct: 'happy clue-found chime',
  complete: 'cheerful mission-complete melody',
  whoosh: 'gentle scanner whoosh',
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [progress, setProgress] = useState<GameProgress>(loadProgress);
  const [settings, setSettings] = useState<GameSettings>(loadSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [soundCaption, setSoundCaption] = useState('');
  const captionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const { use3D, canUse3D, graphicsNote } = useGraphics(settings);

  useEffect(() => saveProgress(progress), [progress]);
  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);
  useEffect(() => () => {
    if (captionTimer.current) clearTimeout(captionTimer.current);
    void audioContext.current?.close();
  }, []);

  const playSound = useCallback((kind: SoundKind) => {
    if (settings.muted) return;
    try {
      const context = audioContext.current ?? new AudioContext();
      audioContext.current = context;
      if (context.state === 'suspended') void context.resume();
      const frequencies: Record<SoundKind, number[]> = {
        select: [460],
        correct: [523, 659, 784],
        complete: [523, 659, 784, 1047],
        whoosh: [330, 440],
      };
      frequencies[kind].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const start = context.currentTime + index * 0.085;
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.055, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.18);
      });
      setSoundCaption(`Sound: ${soundNames[kind]}`);
      if (captionTimer.current) clearTimeout(captionTimer.current);
      captionTimer.current = setTimeout(() => setSoundCaption(''), 1800);
    } catch {
      setSoundCaption(`Sound caption: ${soundNames[kind]} (audio is unavailable)`);
    }
  }, [settings.muted]);

  function completeMission(mission: MissionId) {
    setProgress((current) => ({
      ...current,
      completed: { ...current.completed, [mission]: true },
      badges: current.badges.includes(mission) ? current.badges : [...current.badges, mission],
      skills: {
        messageSmarts: mission === 'phish' ? 1 : current.completed.phish ? 1 : current.skills.messageSmarts,
        clueTracking: mission === 'popup' ? 1 : current.completed.popup ? 1 : current.skills.clueTracking,
        safeResponses: mission === 'quiz' ? 1 : current.completed.quiz ? 1 : current.skills.safeResponses,
      },
    }));
  }

  function goHome() {
    setScreen('home');
  }

  function resetProgress() {
    clearProgress();
    setProgress(structuredClone(defaultProgress));
    setScreen('home');
  }

  return (
    <div className={`app ${settings.reducedMotion ? 'reduce-motion' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <GameHeader
        muted={settings.muted}
        onToggleMute={() => setSettings((current) => ({ ...current, muted: !current.muted }))}
        onOpenSettings={() => setSettingsOpen(true)}
        onHome={goHome}
        isHome={screen === 'home'}
      />
      {screen === 'home' && <Home progress={progress} onStart={setScreen} />}
      <Suspense fallback={<main id="main-content" className="loading-screen" role="status"><LoaderCircle /><h1>Opening your mission bay…</h1><p>Bit is getting everything ready.</p></main>}>
        {screen === 'phish' && <PhishLesson use3D={use3D} reducedMotion={settings.reducedMotion} onBack={goHome} onComplete={() => completeMission('phish')} playSound={playSound} />}
        {screen === 'popup' && <Investigation use3D={use3D} reducedMotion={settings.reducedMotion} onBack={goHome} onComplete={() => completeMission('popup')} playSound={playSound} />}
        {screen === 'quiz' && <Quiz onBack={goHome} onComplete={() => completeMission('quiz')} playSound={playSound} />}
      </Suspense>
      {soundCaption && <div className="sound-caption" role="status" aria-live="polite"><Volume2 size={16} /> {soundCaption}</div>}
      <SettingsDialog
        open={settingsOpen}
        settings={settings}
        onChange={setSettings}
        onClose={() => setSettingsOpen(false)}
        onReset={resetProgress}
        graphicsNote={graphicsNote}
        canUse3D={canUse3D}
      />
    </div>
  );
}
