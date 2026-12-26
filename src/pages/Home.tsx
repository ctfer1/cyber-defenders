import {
  ArrowRight,
  Award,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileSearch,
  HeartHandshake,
  LockKeyhole,
  MailSearch,
  Map,
  MonitorCog,
  Network,
  Play,
  Radar,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Siren,
  Trophy,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Robot } from '../components/Robot';
import type { GameProgress, MissionId } from '../game/types';

type HubTab = 'missions' | 'progress' | 'upcoming';

const activeMissions: {
  id: MissionId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bitLine: string;
  skill: string;
  icon: React.ReactNode;
  className: string;
}[] = [
  {
    id: 'phish',
    number: '01',
    title: 'Spot the Phish',
    subtitle: '3D MAIL ROOM TRAINING',
    description: 'Inspect six pretend messages and sort safe notes from sneaky tricks.',
    bitLine: 'Ready for the mail room? We’ll spot clues together.',
    skill: 'Message smarts',
    icon: <MailSearch />,
    className: 'focus-deck--mail',
  },
  {
    id: 'popup',
    number: '02',
    title: 'The Mystery Pop-up',
    subtitle: 'CLUE LAB INVESTIGATION',
    description: 'Examine three clues on Sam’s tablet, trace the trail and pick a safe plan.',
    bitLine: 'Let’s investigate calmly — look at the clues before tapping.',
    skill: 'Clue tracking',
    icon: <FileSearch />,
    className: 'focus-deck--clue',
  },
  {
    id: 'quiz',
    number: '03',
    title: 'Defender Challenge',
    subtitle: '5-QUESTION QUIZ',
    description: 'Try five friendly situations with a helpful explanation after every choice.',
    bitLine: 'Five quick puzzles, zero timers. Take all the time you need!',
    skill: 'Safe responses',
    icon: <BrainCircuit />,
    className: 'focus-deck--quiz',
  },
];

const comingSoon = [
  { title: 'Network Navigators', description: 'Follow information as it travels between devices.', skill: 'Networking', icon: <Network /> },
  { title: 'Malware Museum', description: 'Learn how protective tools spot troublesome software.', skill: 'Malware', icon: <Shield /> },
  { title: 'Device Shield', description: 'Build strong habits with updates, locks and backups.', skill: 'Device protection', icon: <MonitorCog /> },
  { title: 'Signal Watch', description: 'Practise noticing unusual changes on a safe monitor.', skill: 'Security monitoring', icon: <Radar /> },
  { title: 'Rescue Team', description: 'Make a calm plan with a team of trusted helpers.', skill: 'Incident response', icon: <Siren /> },
];

const badgeInfo = [
  { id: 'phish' as const, name: 'Mail Detective', detail: 'Sorted all six messages', icon: <MailSearch /> },
  { id: 'popup' as const, name: 'Clue Tracker', detail: 'Solved the pop-up trail', icon: <FileSearch /> },
  { id: 'quiz' as const, name: 'Cyber Smart', detail: 'Finished the 5-question quiz', icon: <BrainCircuit /> },
];

export function Home({ progress, onStart }: { progress: GameProgress; onStart: (mission: MissionId) => void }) {
  const completedCount = Object.values(progress.completed).filter(Boolean).length;
  const nextMission = activeMissions.find((mission) => !progress.completed[mission.id]) ?? activeMissions[0];
  const [activeTab, setActiveTab] = useState<HubTab>('missions');
  const [selectedId, setSelectedId] = useState<MissionId>(nextMission.id);

  useEffect(() => {
    setSelectedId(nextMission.id);
  }, [nextMission.id]);

  const selectedMission = activeMissions.find((mission) => mission.id === selectedId) ?? nextMission;
  const selectedComplete = progress.completed[selectedMission.id];
  const percent = Math.round((completedCount / 3) * 100);
  const levelName = completedCount === 3 ? 'Nova Defender' : completedCount > 0 ? 'Clue Explorer' : 'Rookie Defender';

  return (
    <main id="main-content" className="home-shell home-shell--single">
      <div className="hub-bar">
        <div className="hub-bar__title">
          <h1>Small clues. <span>Big defending.</span></h1>
          <p>One mission at a time with Bit · No timers or penalties.</p>
        </div>
        <div className="hub-tabs" role="tablist" aria-label="Home base sections">
          <button
            id="tab-missions"
            role="tab"
            aria-selected={activeTab === 'missions'}
            aria-controls="panel-missions"
            className={`hub-tab ${activeTab === 'missions' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('missions')}
          >
            <Map size={17} />
            <span>Missions</span>
            <em>{completedCount}/3</em>
          </button>
          <button
            id="tab-progress"
            role="tab"
            aria-selected={activeTab === 'progress'}
            aria-controls="panel-progress"
            className={`hub-tab ${activeTab === 'progress' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            <Trophy size={17} />
            <span>Badges & Skills</span>
            <em>{progress.badges.length}/3</em>
          </button>
          <button
            id="tab-upcoming"
            role="tab"
            aria-selected={activeTab === 'upcoming'}
            aria-controls="panel-upcoming"
            className={`hub-tab ${activeTab === 'upcoming' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            <LockKeyhole size={17} />
            <span>Coming Soon</span>
            <em>5</em>
          </button>
        </div>
      </div>

      {activeTab === 'missions' && (
        <section id="panel-missions" role="tabpanel" aria-labelledby="tab-missions" className="single-stage">
          <nav className="mission-switcher" aria-label="Choose a mission">
            {activeMissions.map((mission) => {
              const complete = progress.completed[mission.id];
              const active = mission.id === selectedMission.id;
              return (
                <button
                  key={mission.id}
                  type="button"
                  className={`mission-pill ${active ? 'is-active' : ''} ${complete ? 'is-complete' : ''}`}
                  aria-pressed={active}
                  onClick={() => setSelectedId(mission.id)}
                >
                  <span className="mission-pill__num">{complete ? <CheckCircle2 size={16} /> : mission.number}</span>
                  <span className="mission-pill__text">
                    <strong>{mission.title}</strong>
                    <small>{complete ? 'Complete' : mission.skill}</small>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className={`focus-deck ${selectedMission.className}`}>
            <div className="focus-deck__guide">
              <span className="hero-kicker"><span className="status-dot" /> NOVA CONTROL · {levelName.toUpperCase()}</span>
              <div className="focus-speech">
                <span>Bit says</span>
                <strong>{completedCount === 3 ? 'All 3 missions complete! Pick any mission to replay.' : selectedMission.bitLine}</strong>
              </div>
              <div className="focus-robot-wrap">
                <Robot mood={completedCount === 3 ? 'celebrate' : 'happy'} />
                <div className="robot-platform" aria-hidden="true"><span /><Star fill="currentColor" /></div>
              </div>
              <div className="focus-stats">
                <span><Trophy size={15} /> {progress.badges.length}/3 badges</span>
                <span><HeartHandshake size={15} /> Learn at your pace</span>
              </div>
            </div>

            <article className="focus-card">
              <div className="focus-card__top">
                <span className="pretend-tag">PRETEND MISSION · {selectedMission.number} OF 03</span>
                {selectedComplete && <span className="mission-card__complete"><CheckCircle2 size={15} /> COMPLETE</span>}
              </div>
              <div className="focus-card__header">
                <span className="mission-card__art">{selectedMission.icon}<span className="art-orbit" /></span>
                <div>
                  <span className="mission-card__subtitle">{selectedMission.subtitle}</span>
                  <h2>{selectedMission.title}</h2>
                </div>
              </div>
              <p className="focus-card__desc">{selectedMission.description}</p>
              <div className="focus-card__meta">
                <span><Clock3 size={16} /> 5–10 min</span>
                <span><Sparkles size={16} /> Skill: {selectedMission.skill}</span>
              </div>
              <div className="focus-card__cta">
                <Button
                  onClick={() => onStart(selectedMission.id)}
                  icon={selectedComplete ? <ArrowRight size={19} /> : <Play size={19} fill="currentColor" />}
                  iconAfter={<ChevronRight size={19} />}
                >
                  {selectedComplete ? 'Replay mission' : selectedMission.id === 'quiz' ? 'Start challenge' : 'Start mission'}
                </Button>
              </div>
            </article>
          </div>
        </section>
      )}

      {activeTab === 'progress' && (
        <section id="panel-progress" role="tabpanel" aria-labelledby="tab-progress" className="single-stage">
          <div className="progress-panel">
            <div className="progress-panel__header">
              <div className="progress-ring" style={{ '--progress': `${percent * 3.6}deg` } as React.CSSProperties}>
                <div><strong>{percent}%</strong><small>trained</small></div>
              </div>
              <div>
                <span className="eyebrow">DEFENDER PROFILE</span>
                <h2>{levelName}</h2>
                <p>{completedCount === 3 ? 'All training missions complete!' : `${3 - completedCount} mission${3 - completedCount === 1 ? '' : 's'} until Nova Defender`}</p>
              </div>
              {completedCount === 3 && <div className="all-badges-note"><Award size={18} /> All 3 badges earned!</div>}
            </div>

            <div className="progress-panel__grid">
              <div>
                <h3 className="sub-label">Your badges ({progress.badges.length}/3)</h3>
                <div className="badge-list">
                  {badgeInfo.map((badge) => {
                    const earned = progress.badges.includes(badge.id);
                    return (
                      <div className={`badge-item ${earned ? 'is-earned' : ''}`} key={badge.id}>
                        <span className="badge-item__medal">{earned ? badge.icon : <LockKeyhole />}</span>
                        <div><strong>{badge.name}</strong><small>{earned ? badge.detail : 'Finish mission to unlock'}</small></div>
                        {earned ? <CheckCircle2 className="badge-check" /> : <span className="badge-lock-text">LOCKED</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="sub-label">Skills tracker</h3>
                <div className="skill-list skill-list--stacked">
                  <SkillRow icon={<MailSearch />} label="Message smarts" detail="Spot phishing clues" value={progress.skills.messageSmarts} />
                  <SkillRow icon={<FileSearch />} label="Clue tracking" detail="Connect what happened" value={progress.skills.clueTracking} />
                  <SkillRow icon={<ShieldCheck />} label="Safe responses" detail="Pause and get help" value={progress.skills.safeResponses} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'upcoming' && (
        <section id="panel-upcoming" role="tabpanel" aria-labelledby="tab-upcoming" className="single-stage">
          <div className="upcoming-panel">
            <div className="upcoming-panel__top">
              <div>
                <span className="eyebrow">MORE TRAINING AHEAD</span>
                <h2>Locked mission bays</h2>
              </div>
              <span className="coming-soon-label">COMING SOON</span>
            </div>
            <div className="locked-grid">
              {comingSoon.map((mission, index) => (
                <article className="locked-card" key={mission.title} aria-label={`${mission.title}, coming soon, locked`}>
                  <div className="locked-card__top">
                    <span className="locked-card__icon">{mission.icon}</span>
                    <LockKeyhole className="locked-card__lock" />
                    <span className="locked-card__bay">BAY 0{index + 4}</span>
                  </div>
                  <span>{mission.skill}</span>
                  <h3>{mission.title}</h3>
                  <p>{mission.description}</p>
                  <div className="locked-card__status"><LockKeyhole size={14} /> COMING SOON</div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="home-footer home-footer--compact">
        <span><ShieldCheck size={16} /> Pause. Ask. Tell a trusted adult.</span>
        <span><Shield size={16} /> Pretend missions only · Saved on this device · No tracking</span>
      </footer>
    </main>
  );
}

function SkillRow({ icon, label, detail, value }: { icon: React.ReactNode; label: string; detail: string; value: number }) {
  return (
    <div className="skill-row">
      <span className="skill-row__icon">{icon}</span>
      <div>
        <div className="skill-row__label"><strong>{label}</strong><span>{value ? 'LEARNED ✓' : 'NOT YET'}</span></div>
        <small>{detail}</small>
        <div className="skill-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={1} aria-valuenow={value} aria-valuetext={value ? 'Learned' : 'Not learned yet'}>
          <span style={{ width: value ? '100%' : '5%' }} />
        </div>
      </div>
    </div>
  );
}
