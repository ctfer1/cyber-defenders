import {
  ArrowRight,
  Award,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Feedback } from '../components/Feedback';
import { MissionLayout } from '../components/MissionLayout';
import { Robot } from '../components/Robot';
import { quizQuestions } from '../content/quiz';
import type { GameSound } from '../game/types';

export function Quiz({ onBack, onComplete, playSound }: { onBack: () => void; onComplete: () => void; playSound: GameSound }) {
  const [phase, setPhase] = useState<'briefing' | 'questions' | 'recap'>('briefing');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [choiceId, setChoiceId] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = quizQuestions[questionIndex];

  useEffect(() => {
    if (phase !== 'briefing') headingRef.current?.focus({ preventScroll: true });
  }, [phase, questionIndex]);
  const selectedChoice = question.choices.find((choice) => choice.id === choiceId);

  const goal = phase === 'briefing'
    ? 'Get ready for five everyday online safety situations.'
    : phase === 'recap'
      ? 'Review your five defender habits.'
      : correct
        ? 'Read the explanation, then continue.'
        : `Question ${questionIndex + 1}: choose the safest answer.`;
  const step = phase === 'briefing' ? 'CHALLENGE BRIEFING' : phase === 'recap' ? 'CHALLENGE COMPLETE' : `QUESTION ${questionIndex + 1} OF 5`;
  const hint = phase === 'questions' ? question.hint : phase === 'briefing'
    ? 'Look for answers that protect private information, slow down pressure and include a trusted adult.'
    : 'You can replay the quiz whenever you want. Practising builds strong habits.';

  function choose(id: string) {
    if (correct) return;
    setChoiceId(id);
    if (id === question.correctId) {
      setCorrect(true);
      setHintOpen(false);
      playSound('correct');
    } else {
      setHintOpen(true);
      playSound('select');
    }
  }

  function next() {
    setChoiceId(null);
    setCorrect(false);
    setHintOpen(false);
    if (questionIndex === quizQuestions.length - 1) {
      setPhase('recap');
      onComplete();
      playSound('complete');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setQuestionIndex((index) => index + 1);
      playSound('whoosh');
    }
  }

  function restart() {
    setPhase('briefing');
    setQuestionIndex(0);
    setChoiceId(null);
    setCorrect(false);
    setHintOpen(false);
  }

  return (
    <MissionLayout title="Defender Challenge" goal={goal} step={step} hint={hint} hintOpen={hintOpen} onToggleHint={() => setHintOpen((open) => !open)} onBack={onBack}>
      {phase === 'briefing' && (
        <div className="quiz-briefing">
          <div className="quiz-briefing__art"><div className="quiz-orbit"><BrainCircuit /><span>?</span><span>✓</span><span>!</span></div><Robot mood="celebrate" /></div>
          <section className="briefing-panel"><span className="panel-eyebrow"><Star size={17} /> FINAL TRAINING SIGNAL</span><h1>Five situations.<br />One smart defender: you.</h1><p>Bit has found five everyday online safety puzzles. Use everything you practised in the mail room and clue lab.</p><div className="quiz-how"><div><span>1</span><p><strong>Choose an answer.</strong> Take all the time you need.</p></div><div><span>2</span><p><strong>Read why.</strong> Every answer comes with a friendly explanation.</p></div><div><span>3</span><p><strong>Try again if needed.</strong> No points, pressure or penalties.</p></div></div><div className="bit-note bit-note--compact"><Lightbulb /><p>Wrong answers are not failures. They are clues about what to learn next.</p></div><Button onClick={() => { setPhase('questions'); playSound('whoosh'); }} iconAfter={<ArrowRight size={18} />}>Start question 1</Button></section>
        </div>
      )}

      {phase === 'questions' && (
        <div className="quiz-stage quiz-stage--focused">
          <div className="quiz-top-progress" aria-label={`Question ${questionIndex + 1} of 5`}>
            <div className="quiz-top-progress__dots">
              {quizQuestions.map((item, index) => (
                <span key={item.id} className={index < questionIndex || (index === questionIndex && correct) ? 'is-done' : index === questionIndex ? 'is-current' : ''}>
                  {index < questionIndex || (index === questionIndex && correct) ? <Check size={14} /> : index + 1}
                </span>
              ))}
            </div>
            <div className="quiz-progress-track"><span style={{ width: `${((questionIndex + (correct ? 1 : 0)) / 5) * 100}%` }} /></div>
          </div>
          <section className="question-card" aria-labelledby="question-title">
            <div className="question-topic"><BrainCircuit size={18} /><span>{question.topic}</span><span className="pretend-tag">PRETEND MISSION</span></div>
            <div className="question-scenario"><span>HERE’S THE SITUATION</span><p>{question.scenario}</p></div>
            <h1 id="question-title" ref={headingRef} tabIndex={-1}>{question.question}</h1>
            <div className="answer-list">
              {question.choices.map((choice, index) => {
                const isSelected = choiceId === choice.id;
                return <button key={choice.id} className={`answer-choice ${isSelected ? 'is-selected' : ''} ${isSelected && correct ? 'is-correct' : isSelected ? 'is-wrong' : ''}`} onClick={() => choose(choice.id)} disabled={correct} aria-pressed={isSelected}><span className="choice-letter">{String.fromCharCode(65 + index)}</span><strong>{choice.text}</strong>{isSelected && correct ? <CheckCircle2 /> : isSelected ? <CircleHelp /> : <ChevronRight />}</button>;
              })}
            </div>
            {selectedChoice && (
              <Feedback type={correct ? 'success' : 'try-again'} title={correct ? 'That’s the safest choice!' : 'Thanks for trying — here’s a clue.'} action={correct ? <Button onClick={next} iconAfter={<ArrowRight size={18} />}>{questionIndex === 4 ? 'See challenge recap' : 'Next question'}</Button> : <Button variant="soft" icon={<RotateCcw size={17} />} onClick={() => { setChoiceId(null); setHintOpen(true); }}>Try another answer</Button>}>
                <p>{selectedChoice.feedback}</p>
                {!correct && <p className="answer-hint"><Lightbulb size={17} /><strong>Hint:</strong> {question.hint}</p>}
                {correct && <div className="answer-explanation"><ShieldCheck size={20} /><p><strong>Why it matters:</strong> {question.explanation}</p></div>}
              </Feedback>
            )}
          </section>
        </div>
      )}

      {phase === 'recap' && (
        <section className="mission-recap quiz-recap">
          <div className="quiz-celebration"><div className="celebration-stars" aria-hidden="true"><Star /><Sparkles /><Star /></div><div className="mission-recap__badge"><span><BrainCircuit /></span><div><span className="eyebrow">BADGE EARNED</span><h2>Cyber Smart</h2><p>5 safety ideas explored</p></div><Award /></div><Robot mood="celebrate" /><h1 ref={headingRef} tabIndex={-1}>Your defender habits are growing!</h1><p>You finished every question and took time to learn from each answer.</p></div>
          <div className="quiz-takeaways"><h2>Your five defender reminders</h2><ol>{quizQuestions.map((item, index) => <li key={item.id}><span>0{index + 1}</span><div><strong>{item.topic}</strong><p>{item.takeaway}</p></div><CheckCircle2 /></li>)}</ol></div>
          <div className="recap-actions"><Button variant="soft" icon={<RotateCcw size={18} />} onClick={restart}>Try the quiz again</Button><Button onClick={onBack} iconAfter={<ArrowRight size={18} />}>Collect badge & return to base</Button></div>
        </section>
      )}
    </MissionLayout>
  );
}
