import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  Eye,
  Inbox,
  Mail,
  MailCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Feedback } from '../components/Feedback';
import { MissionLayout } from '../components/MissionLayout';
import { Robot } from '../components/Robot';
import { mailMessages, phishLesson } from '../content/lesson';
import type { GameSound } from '../game/types';
import type { MailScenePhase } from '../scenes/MailRoomScene';
import { MailRoomScene } from '../scenes/MailRoomScene';

export function PhishLesson({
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
  const [phase, setPhase] = useState<MailScenePhase>('story');
  const [messageIndex, setMessageIndex] = useState(0);
  const [answer, setAnswer] = useState<'safe' | 'suspicious' | null>(null);
  const [answered, setAnswered] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const mailPanelRef = useRef<HTMLElement>(null);
  const recapHeadingRef = useRef<HTMLHeadingElement>(null);
  const message = mailMessages[messageIndex];

  useEffect(() => {
    if (phase === 'practice' && messageIndex > 0) mailPanelRef.current?.focus({ preventScroll: true });
    if (phase === 'recap') recapHeadingRef.current?.focus({ preventScroll: true });
  }, [messageIndex, phase]);

  const goals: Record<MailScenePhase, string> = {
    story: 'Meet Bit and find out why the mail room needs help.',
    demo: 'Learn the three message checks: expected, pressure and private requests.',
    practice: answered ? 'Read why your choice fits, then continue.' : `Inspect message ${messageIndex + 1} of 6. Choose safe or suspicious.`,
    recap: 'Review your new message-checking habits.',
  };

  const steps: Record<MailScenePhase, string> = {
    story: 'BRIEFING · 1 OF 4', demo: 'DEMONSTRATION · 2 OF 4', practice: `PRACTICE · ${messageIndex + 1} OF 6`, recap: 'RECAP · 4 OF 4',
  };

  const hint = phase === 'practice'
    ? message.hint
    : phase === 'demo'
      ? 'Say the three checks aloud: “Expected? Pushing me? Asking for private things?”'
      : phase === 'recap'
        ? 'If a message feels strange, you do not have to decide alone. Save it and ask a trusted adult.'
        : 'Phishing is a message trick. Your job is not to catch a criminal; it is simply to notice clues and pause.';

  function inspectMessage() {
    mailPanelRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    mailPanelRef.current?.focus({ preventScroll: true });
  }

  function choose(verdict: 'safe' | 'suspicious') {
    if (answered) return;
    setAnswer(verdict);
    if (verdict === message.verdict) {
      setAnswered(true);
      setHintOpen(false);
      playSound('correct');
    } else {
      setHintOpen(true);
      playSound('select');
    }
  }

  function nextMessage() {
    setAnswer(null);
    setAnswered(false);
    setHintOpen(false);
    playSound('whoosh');
    if (messageIndex === mailMessages.length - 1) {
      setPhase('recap');
      onComplete();
      playSound('complete');
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      setMessageIndex((index) => index + 1);
    }
  }

  function restart() {
    setPhase('story');
    setMessageIndex(0);
    setAnswer(null);
    setAnswered(false);
    setHintOpen(false);
  }

  return (
    <MissionLayout
      title={phishLesson.title}
      goal={goals[phase]}
      step={steps[phase]}
      hint={hint}
      hintOpen={hintOpen}
      onToggleHint={() => setHintOpen((open) => !open)}
      onBack={onBack}
    >
      <div className={`lesson-stage lesson-stage--${phase}`}>
        <MailRoomScene
          use3D={use3D}
          phase={phase}
          messageIndex={messageIndex}
          sortedVerdict={answered ? message.verdict : null}
          reducedMotion={reducedMotion}
          onInspect={inspectMessage}
          onSort={choose}
        />
        {phase === 'story' && (
          <section className="briefing-panel">
            <span className="panel-eyebrow"><Inbox size={17} /> INCOMING TRANSMISSION</span>
            <h1>{phishLesson.storyTitle}</h1>
            {phishLesson.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="bit-note"><Robot className="bit-note__robot" /><div><strong>BIT SAYS</strong><p>“You don’t need to know every trick. We’ll look for clues together.”</p></div></div>
            <Button onClick={() => { setPhase('demo'); playSound('whoosh'); }} iconAfter={<ArrowRight size={19} />}>Show me how</Button>
          </section>
        )}
        {phase === 'demo' && (
          <section className="briefing-panel demo-panel">
            <span className="panel-eyebrow"><Eye size={17} /> BIT’S DEMONSTRATION</span>
            <h1>{phishLesson.demoTitle}</h1>
            <p>Before you sort a message, ask three small questions.</p>
            <ol className="demo-checks">
              {phishLesson.demo.map((check, index) => <li key={check.title}><span>0{index + 1}</span><div><strong>{check.title}</strong><p>{check.text}</p></div></li>)}
            </ol>
            <div className="mini-example"><AlertTriangle size={20} /><p><strong>Example clue:</strong> “Hurry! Send your password!” pushes you <em>and</em> asks for a private key.</p></div>
            <Button onClick={() => { setPhase('practice'); playSound('whoosh'); }} icon={<Mail size={19} />} iconAfter={<ArrowRight size={19} />}>Inspect first message</Button>
          </section>
        )}
        {phase === 'practice' && (
          <section className="mail-inspector" ref={mailPanelRef} tabIndex={-1} aria-labelledby="mail-inspector-title">
            <div className="mail-progress">
              <span><Inbox size={17} /> MESSAGE {messageIndex + 1} / {mailMessages.length}</span>
              <div className="message-dots" aria-label={`${messageIndex + 1} of 6 messages`}>
                {mailMessages.map((item, index) => <span key={item.id} className={index < messageIndex || (index === messageIndex && answered) ? 'is-done' : index === messageIndex ? 'is-current' : ''}>{index < messageIndex || (index === messageIndex && answered) ? <Check size={11} /> : index + 1}</span>)}
              </div>
            </div>
            <div className="mail-paper">
              <div className="mail-paper__top"><span className="mail-avatar"><UserRound /></span><div><h2 id="mail-inspector-title">{message.subject}</h2><p>From: <strong>{message.sender}</strong></p></div><span className="mail-time"><Clock3 size={14} /> {message.time}</span></div>
              <div className="mail-address"><span>From address</span><code>{message.address}</code></div>
              <div className="case-note"><Eye size={17} /><p><strong>Case note:</strong> {message.expected}</p></div>
              <p className="mail-body">{message.body}</p>
              <div className="invented-note">All names and addresses are invented for this mission.</div>
            </div>
            {!answered && (
              <div className="sorting-controls">
                <h3><CircleHelp size={19} /> Which sorting bay fits this message?</h3>
                <div className="sorting-buttons">
                  <button className={`sort-button sort-button--safe ${answer === 'safe' ? 'is-selected' : ''}`} onClick={() => choose('safe')} aria-pressed={answer === 'safe'}><span><ShieldCheck /></span><span><strong>Looks safe</strong><small>No warning clues found</small></span><CheckCircle2 /></button>
                  <button className={`sort-button sort-button--suspicious ${answer === 'suspicious' ? 'is-selected' : ''}`} onClick={() => choose('suspicious')} aria-pressed={answer === 'suspicious'}><span><AlertTriangle /></span><span><strong>Looks suspicious</strong><small>Pause and check with an adult</small></span><ChevronRight /></button>
                </div>
              </div>
            )}
            {answer && !answered && (
              <Feedback type="try-again" title="Good try — take another look!" action={<Button variant="soft" icon={<RotateCcw size={17} />} onClick={() => { setAnswer(null); setHintOpen(true); }}>Try again</Button>}>
                <p>{message.hint}</p><p>You can choose either bay again. There is no penalty for trying.</p>
              </Feedback>
            )}
            {answered && (
              <Feedback type="success" title={`Yes — this one is ${message.verdict}!`} action={<Button onClick={nextMessage} iconAfter={<ArrowRight size={18} />}>{messageIndex === 5 ? 'See lesson recap' : 'Next message'}</Button>}>
                <p>{message.explanation}</p>
                <ul className="observed-clues">{message.clues.map((clue) => <li key={clue}><CheckCheck size={16} />{clue}</li>)}</ul>
              </Feedback>
            )}
          </section>
        )}
      </div>
      {phase === 'recap' && (
        <section className="mission-recap">
          <div className="mission-recap__badge"><span><MailCheck /></span><div><span className="eyebrow">BADGE EARNED</span><h2>Mail Detective</h2><p>6 messages carefully sorted</p></div><Sparkles /></div>
          <div className="mission-recap__content"><span className="panel-eyebrow"><Award size={18} /> MISSION RECAP</span><h1 ref={recapHeadingRef} tabIndex={-1}>You know how to spot a phish.</h1><p>Being a defender does not mean getting every answer right straight away. It means pausing and checking.</p><ul className="recap-list">{phishLesson.recap.map((item) => <li key={item}><CheckCircle2 />{item}</li>)}</ul></div>
          <div className="recap-actions"><Button variant="soft" icon={<RotateCcw size={18} />} onClick={restart}>Practise again</Button><Button onClick={onBack} iconAfter={<ArrowRight size={18} />}>Collect badge & return to base</Button></div>
        </section>
      )}
    </MissionLayout>
  );
}
