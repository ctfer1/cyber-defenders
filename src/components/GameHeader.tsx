import { Settings, ShieldCheck, Volume2, VolumeX } from 'lucide-react';

export function GameHeader({
  muted,
  onToggleMute,
  onOpenSettings,
  onHome,
  isHome,
}: {
  muted: boolean;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onHome: () => void;
  isHome: boolean;
}) {
  const brand = (
    <>
      <span className="brand__mark"><ShieldCheck size={25} strokeWidth={2.6} /></span>
      <span className="brand__words"><strong>Cyber Defenders</strong><small>LEARN · SPOT · PROTECT</small></span>
    </>
  );

  return (
    <header className="game-header">
      <div className="game-header__inner">
        {isHome ? (
          <div className="brand" aria-label="Cyber Defenders">{brand}</div>
        ) : (
          <button className="brand brand--button" onClick={onHome} aria-label="Cyber Defenders home">{brand}</button>
        )}
        <div className="header-status"><span className="status-dot" /> Training station online</div>
        <div className="header-actions">
          <button className="icon-button" onClick={onToggleMute} aria-label={muted ? 'Turn sound on' : 'Mute sound'} title={muted ? 'Turn sound on' : 'Mute sound'}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <button className="icon-button" onClick={onOpenSettings} aria-label="Open settings" title="Settings"><Settings /></button>
        </div>
      </div>
    </header>
  );
}
