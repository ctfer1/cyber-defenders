import { CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

export function Feedback({
  type,
  title,
  children,
  action,
}: {
  type: 'success' | 'try-again';
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className={`feedback feedback--${type}`} role="status" aria-live="polite">
      <span className="feedback__icon">{type === 'success' ? <CheckCircle2 /> : <Lightbulb />}</span>
      <div className="feedback__body">
        <h3>{title}</h3>
        <div className="feedback__text">{children}</div>
        {action && <div className="feedback__action">{action}</div>}
      </div>
      {type === 'success' && <Sparkles className="feedback__spark" aria-hidden="true" />}
    </section>
  );
}
