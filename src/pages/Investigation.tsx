import {
  AppWindow,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Eye,
  FileSearch,
  Fingerprint,
  History,
  Lightbulb,
  Monitor,
  MousePointer2,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Feedback } from '../components/Feedback';
import { MissionLayout } from '../components/MissionLayout';
import { Robot } from '../components/Robot';
import { clues, investigation, investigationOutcome, responseChoices, traceSteps } from '../content/investigation';
import type { ClueId, TraceNode } from '../content/investigation';
import type { GameSound } from '../game/types';
import { NetworkScene } from '../scenes/NetworkScene';

type InvestigationPhase = 'story' | 'demo' | 'clues' | 'trace' | 'response' | 'recap';

export function Investigation({
  use3D,
  reducedMotion,
  onBack,
  onComplete,
  playSound,
}: {
  use3D: boolean;
  reducedMotion: boolean;
  onBack: () => void;
  onComplete: () => void;
  playSound: GameSound;
}) {
  const [phase, setPhase] = useState<InvestigationPhase>('story');
  const [selectedClueId, setSelectedClueId] = useState<ClueId | null>(null);
  const [openedClues, setOpenedClues] = useState<ClueId[]>([]);
  const [traceIndex, setTraceIndex] = useState(0);
  const [traceFeedback, setTraceFeedback] = useState<{ correct: boolean; text: string } | null>(null);
  const [responseId, setResponseId] = useState<string | null>(null);
  const [responseCorrect, setResponseCorrect] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const selectedClue = clues.find((clue) => clue.id === selectedClueId);
  const selectedResponse = responseChoices.find((choice) => choice.id === responseId);

  const goals: Record<InvestigationPhase, string> = {
    story: 'Find out what happened to Sam’s tablet.',
    demo: 'Learn how investigators use small clues to tell a story.',
    clues: openedClues.length === 3 ? 'All clues examined. Trace the order of events next.' : `Examine all 3 clues. ${3 - openedClues.length} still to inspect.`,
    trace: traceSteps[traceIndex]?.prompt ?? 'Trail complete. Choose what happened next.',
    response: responseCorrect ? 'Read the safe response, then see the outcome.' : 'Choose the safest response to the pop-up.',
    recap: 'Review how clues helped you solve the mystery.',
  };
  const stepLabels: Record<InvestigationPhase, string> = { story: 'BRIEFING · 1 OF 5', demo: 'DEMONSTRATION · 2 OF 5', clues: `CLUES · ${openedClues.length} OF 3`, trace: `TRACE · STEP ${traceIndex + 1} OF 3`, response: 'RESPONSE · 4 OF 5', recap: 'RECAP · 5 OF 5' };

  const hint = phase === 'clues'
    ? selectedClue?.hint ?? 'Choose each labelled object on the investigation bench. Its case notes will open beside it.'
    : phase === 'trace'
      ? traceSteps[traceIndex]?.hint ?? 'Follow the arrows from the ordinary game to the unusual page.'
      : phase === 'response'
        ? 'Do not use a button made by the suspicious pop-up. Pause and bring in a trusted helper.'
        : phase === 'recap'
          ? 'A good response starts with stopping further changes and telling someone what you noticed.'
          : 'Investigators do not guess. They look at changes, write down the order of events and ask for help.';

  function openClue(id: ClueId) {
    setSelectedClueId(id);
    setOpenedClues((opened) => opened.includes(id) ? opened : [...opened, id]);
    playSound('select');
  }

  function selectTrace(node: TraceNode) {
    if (node === 'tablet' || traceFeedback?.correct) return;
    const step = traceSteps[traceIndex];
    if (node === step.target) {
      setTraceFeedback({ correct: true, text: step.success });
      playSound('correct');
    } else {
      setTraceFeedback({ correct: false, text: `Not quite. ${step.hint}` });
      setHintOpen(true);
      playSound('select');
    }
  }

  function continueTrace() {
    setTraceFeedback(null);
    setHintOpen(false);
    if (traceIndex === 2) {
      setPhase('response');
    } else {
      setTraceIndex((index) => index + 1);
    }
    playSound('whoosh');
  }

  function chooseResponse(id: string) {
    if (responseCorrect) return;
    const choice = responseChoices.find((item) => item.id === id);
    setResponseId(id);
    if (choice?.correct) {
      setResponseCorrect(true);
      setHintOpen(false);
      playSound('correct');
    } else {
      setHintOpen(true);
      playSound('select');
    }
  }

  function finish() {
    setPhase('recap');
    onComplete();
    playSound('complete');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function restart() {
    setPhase('story');
    setSelectedClueId(null);
    setOpenedClues([]);
    setTraceIndex(0);
    setTraceFeedback(null);
    setResponseId(null);
    setResponseCorrect(false);
    setHintOpen(false);
  }

  return (
    <MissionLayout title={investigation.title} goal={goals[phase]} step={stepLabels[phase]} hint={hint} hintOpen={hintOpen} onToggleHint={() => setHintOpen((open) => !open)} onBack={onBack}>
      {(phase === 'story' || phase === 'demo') && (
        <div className="investigation-intro">
          <section className="incident-visual" aria-label="Pretend paused tablet with an unusual pop-up">
            <div className="lab-status"><span className="status-dot" /> CLUE LAB · SCREEN PAUSED SAFELY</div>
            <div className="tablet-illustration">
              <div className="tablet-screen"><div className="stars-canvas"><span>✦</span><span>✧</span><span>✦</span><div className="drawing-orbit" /></div><div className="fake-popup"><span>!</span><strong>FREE STAR COINS!</strong><p>Your tablet is in danger!</p><div>CLEAN NOW</div><small>Pretend pop-up · Do not tap</small></div></div>
            </div>
            <div className="paused-note"><Eye /> Bit froze this pretend screen so we can inspect it without tapping anything.</div>
          </section>
          <section className="briefing-panel">
            <span className="panel-eyebrow"><FileSearch size={17} /> CASE FILE 002</span>
            <h1>{phase === 'story' ? 'The mystery begins.' : investigation.demoTitle}</h1>
            {phase === 'story' ? investigation.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : (
              <>
                <p>{investigation.demo}</p>
                <div className="investigation-demo-steps"><div><span>1</span><Monitor /><strong>Screen</strong><small>What does it say?</small></div><div><span>2</span><History /><strong>History</strong><small>What came before?</small></div><div><span>3</span><AppWindow /><strong>Changes</strong><small>What is new?</small></div></div>
                <div className="bit-note bit-note--compact"><Robot className="bit-note__robot" /><div><strong>BIT SAYS</strong><p>“Clues are puzzle pieces. We collect them before we choose an answer.”</p></div></div>
              </>
            )}
            <Button onClick={() => { setPhase(phase === 'story' ? 'demo' : 'clues'); playSound('whoosh'); }} icon={phase === 'demo' ? <Search size={18} /> : undefined} iconAfter={<ArrowRight size={18} />}>{phase === 'story' ? 'Learn to investigate' : 'Examine the clues'}</Button>
          </section>
        </div>
      )}

      {phase === 'clues' && (
        <div className="clue-stage">
          <section className="clue-bench" aria-labelledby="clue-bench-title">
            <div className="clue-bench__heading"><span><Fingerprint /></span><div><span className="eyebrow">INVESTIGATION BENCH</span><h2 id="clue-bench-title">Choose an object to inspect</h2></div><span>{openedClues.length}/3</span></div>
            <div className="clue-objects">
              {clues.map((clue, index) => {
                const opened = openedClues.includes(clue.id);
                return (
                  <button key={clue.id} className={`clue-object clue-object--${clue.id} ${selectedClueId === clue.id ? 'is-selected' : ''} ${opened ? 'is-opened' : ''}`} onClick={() => openClue(clue.id)} aria-pressed={selectedClueId === clue.id}>
                    {opened && <span className="clue-object__done"><Check size={15} /> EXAMINED</span>}
                    <span className="clue-object__number">0{index + 1}</span>
                    <span className="clue-object__art" aria-hidden="true">{clue.id === 'popup' ? <div className="mini-monitor"><Monitor /><span>!</span></div> : clue.id === 'history' ? <div className="mini-book"><BookOpen /><i /><i /><i /></div> : <div className="mini-apps"><AppWindow /><AppWindow /><AppWindow /><span>+1</span></div>}</span>
                    <span className="clue-object__label"><small>{clue.label}</small><strong>{clue.title}</strong><span><MousePointer2 size={15} /> {opened ? 'View notes again' : clue.objectLabel}</span></span>
                  </button>
                );
              })}
            </div>
            <div className="bench-surface" aria-hidden="true" />
          </section>
          <section className={`clue-notes ${selectedClue ? 'has-clue' : ''}`} aria-live="polite">
            {selectedClue ? (
              <>
                <span className="panel-eyebrow"><ClipboardCheck size={17} /> {selectedClue.label} · CASE NOTES</span>
                <h2>{selectedClue.title}</h2>
                <div className="observation-card"><strong>WHAT WE OBSERVE</strong><p>{selectedClue.observation}</p></div>
                <div className="detail-note"><Search size={18} /><p>{selectedClue.detail}</p></div>
                <div className="meaning-note"><Lightbulb size={20} /><div><strong>What this tells us</strong><p>{selectedClue.meaning}</p></div></div>
                <span className="evidence-stamp"><CheckCircle2 size={17} /> CLUE RECORDED</span>
              </>
            ) : (
              <div className="empty-clue"><Robot mood="thinking" /><h2>Ready for your first clue?</h2><p>Select one of the three labelled objects. There is no wrong order.</p><span><MousePointer2 /> Click, tap or press Enter on an object.</span></div>
            )}
          </section>
          <div className="stage-footer"><span>{openedClues.length === 3 ? <><CheckCircle2 /> All three clue cards are complete.</> : <><CircleHelp /> Each object adds one piece to the story.</>}</span><Button disabled={openedClues.length < 3} onClick={() => { setPhase('trace'); playSound('whoosh'); }} iconAfter={<ArrowRight size={18} />}>Trace what happened</Button></div>
        </div>
      )}

      {phase === 'trace' && (
        <div className="trace-stage">
          <NetworkScene use3D={use3D} traceIndex={traceIndex} reducedMotion={reducedMotion} onSelect={selectTrace} disabled={traceFeedback?.correct === true} />
          <section className="trace-panel">
            <span className="panel-eyebrow"><History size={17} /> CONNECT THE CLUES</span>
            <h1>Follow the trail.</h1>
            <p>Choose the stops in the order they happened. The map will light up your path.</p>
            <div className="trace-step-count">{traceSteps.map((_, index) => <span key={index} className={index < traceIndex || (index === traceIndex && traceFeedback?.correct) ? 'is-done' : index === traceIndex ? 'is-current' : ''}>{index < traceIndex || (index === traceIndex && traceFeedback?.correct) ? <Check size={15} /> : index + 1}</span>)}</div>
            <div className="trace-prompt"><span>0{traceIndex + 1}</span><div><small>YOUR NEXT TRACE</small><strong>{traceSteps[traceIndex].prompt.replace(/^Step \d: /, '')}</strong></div></div>
            {!traceFeedback && <div className="trace-instruction"><MousePointer2 /><p>Use the labelled map buttons above. Choose a place to connect it to the trail.</p></div>}
            {traceFeedback && (
              <Feedback type={traceFeedback.correct ? 'success' : 'try-again'} title={traceFeedback.correct ? 'Clue connected!' : 'That piece fits somewhere else.'} action={traceFeedback.correct ? <Button onClick={continueTrace} iconAfter={<ArrowRight size={18} />}>{traceIndex === 2 ? 'Choose a safe response' : 'Trace the next stop'}</Button> : <Button variant="soft" icon={<RotateCcw size={17} />} onClick={() => setTraceFeedback(null)}>Try again</Button>}>
                <p>{traceFeedback.text}</p>
              </Feedback>
            )}
          </section>
        </div>
      )}

      {phase === 'response' && (
        <div className="response-stage">
          <section className="response-brief"><span className="panel-eyebrow"><ShieldCheck size={17} /> INCIDENT RESPONSE</span><Robot mood="thinking" /><h1>The clues are connected.<br />What should Sam do?</h1><div className="trace-summary"><span>Star Sketch</span><ChevronRight /><span>Free-coins advert</span><ChevronRight /><span>Prize pop-up</span></div><p>An <strong>incident response</strong> is a calm plan for what to do after something unusual happens.</p></section>
          <section className="response-choices" aria-label="Choose a safe response">
            {responseChoices.map((choice, index) => (
              <button key={choice.id} className={`response-choice ${responseId === choice.id ? 'is-selected' : ''} ${responseCorrect && responseId === choice.id ? 'is-correct' : ''}`} onClick={() => chooseResponse(choice.id)} disabled={responseCorrect} aria-pressed={responseId === choice.id}><span className="choice-letter">{String.fromCharCode(65 + index)}</span><strong>{choice.text}</strong>{responseCorrect && responseId === choice.id ? <CheckCircle2 /> : <ChevronRight />}</button>
            ))}
            {selectedResponse && (
              <Feedback type={responseCorrect ? 'success' : 'try-again'} title={responseCorrect ? 'That is safe defending!' : 'Pause and try another plan.'} action={responseCorrect ? <Button onClick={finish} iconAfter={<ArrowRight size={18} />}>See the result</Button> : <Button variant="soft" icon={<RotateCcw size={17} />} onClick={() => setResponseId(null)}>Try again</Button>}>
                <p>{selectedResponse.feedback}</p>
              </Feedback>
            )}
          </section>
        </div>
      )}

      {phase === 'recap' && (
        <section className="mission-recap investigation-recap">
          <div className="mission-recap__badge"><span><FileSearch /></span><div><span className="eyebrow">BADGE EARNED</span><h2>Clue Tracker</h2><p>Mystery solved with 3 clues</p></div><Sparkles /></div>
          <div className="outcome-grid"><div className="mission-recap__content"><span className="panel-eyebrow"><Award size={18} /> SAFE OUTCOME</span><h1>Sam asked for help.<br />The tablet is safe again.</h1><ul className="recap-list">{investigationOutcome.map((item) => <li key={item}><CheckCircle2 />{item}</li>)}</ul></div><aside className="case-closed"><ShieldCheck /><span>CASE CLOSED</span><h3>You investigated like a pro.</h3><ol><li><span>1</span>Observe without tapping.</li><li><span>2</span>Connect the clues in order.</li><li><span>3</span>Pause and tell a trusted adult.</li></ol></aside></div>
          <div className="recap-actions"><Button variant="soft" icon={<RotateCcw size={18} />} onClick={restart}>Investigate again</Button><Button onClick={onBack} iconAfter={<ArrowRight size={18} />}>Collect badge & return to base</Button></div>
        </section>
      )}
    </MissionLayout>
  );
}
