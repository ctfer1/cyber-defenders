import { ArrowLeft, Lightbulb, Target, X } from 'lucide-react';
import type { ReactNode } from 'react';

export function MissionLayout({
  title,
  goal,
  step,
  hint,
  hintOpen,
  onToggleHint,
  onBack,
  children,
}: {
  title: string;
  goal: string;
  step: string;
  hint: string;
  hintOpen: boolean;
  onToggleHint: () => void;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className="mission-shell">
      <div className="mission-toolbar">
        <button className="back-button" onClick={onBack}><ArrowLeft size={20} /> Back to base</button>
        <div className="mission-toolbar__title"><span className="pretend-tag">PRETEND MISSION</span><strong>{title}</strong></div>
        <button className={`hint-button ${hintOpen ? 'is-active' : ''}`} onClick={onToggleHint} aria-expanded={hintOpen} aria-controls="mission-hint">
          <Lightbulb size={20} /> Hint
        </button>
      </div>
      <section className="goal-strip" aria-label="Current mission goal">
        <span className="goal-strip__icon"><Target size={20} /></span>
        <div><span>YOUR CURRENT GOAL</span><strong>{goal}</strong></div>
        <span className="goal-strip__step">{step}</span>
      </section>
      {hintOpen && (
        <aside id="mission-hint" className="hint-panel" role="status">
          <Lightbulb size={22} /><div><strong>Bit’s hint</strong><p>{hint}</p></div>
          <button className="icon-button icon-button--small" onClick={onToggleHint} aria-label="Close hint"><X size={18} /></button>
        </aside>
      )}
      {children}
    </main>
  );
}
