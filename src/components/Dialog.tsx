import { MonitorCheck, RotateCcw, Settings2, Volume2, X, Zap, ZapOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { GameSettings } from '../game/types';
import { Button } from './Button';

export function SettingsDialog({
  open,
  settings,
  onChange,
  onClose,
  onReset,
  graphicsNote,
  canUse3D,
}: {
  open: boolean;
  settings: GameSettings;
  onChange: (settings: GameSettings) => void;
  onClose: () => void;
  onReset: () => void;
  graphicsNote: string;
  canUse3D: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) setConfirmReset(false);
  }, [open]);

  return (
    <dialog ref={dialogRef} className="settings-dialog" onCancel={onClose} onClose={onClose} aria-labelledby="settings-title">
      <div className="dialog-heading">
        <span className="dialog-heading__icon"><Settings2 /></span>
        <div><span className="eyebrow">YOUR CONTROL PANEL</span><h2 id="settings-title">Settings</h2></div>
        <button className="icon-button" onClick={onClose} aria-label="Close settings" autoFocus><X /></button>
      </div>
      {!confirmReset ? (
        <>
          <div className="setting-row">
            <span className="setting-row__icon"><Volume2 /></span>
            <div><strong>Sound effects</strong><p>Soft beeps with visible sound captions.</p></div>
            <button
              className={`toggle ${!settings.muted ? 'is-on' : ''}`}
              role="switch"
              aria-checked={!settings.muted}
              aria-label="Sound effects"
              onClick={() => onChange({ ...settings, muted: !settings.muted })}
            ><span /></button>
          </div>
          <div className="setting-row">
            <span className="setting-row__icon"><Zap /></span>
            <div><strong>Reduced motion</strong><p>Stops floating effects and camera glides.</p></div>
            <button
              className={`toggle ${settings.reducedMotion ? 'is-on' : ''}`}
              role="switch"
              aria-checked={settings.reducedMotion}
              aria-label="Reduced motion"
              onClick={() => onChange({ ...settings, reducedMotion: !settings.reducedMotion })}
            ><span /></button>
          </div>
          <div className="graphics-setting">
            <div className="setting-row setting-row--stacked">
              <span className="setting-row__icon"><MonitorCheck /></span>
              <div><strong>Scene graphics</strong><p>{graphicsNote}</p></div>
            </div>
            <div className="segmented" aria-label="Scene graphics">
              <button
                className={settings.graphics === 'auto' ? 'is-selected' : ''}
                aria-pressed={settings.graphics === 'auto'}
                disabled={!canUse3D}
                onClick={() => onChange({ ...settings, graphics: 'auto' })}
              ><Zap size={17} /> 3D scenes</button>
              <button
                className={settings.graphics === '2d' ? 'is-selected' : ''}
                aria-pressed={settings.graphics === '2d'}
                onClick={() => onChange({ ...settings, graphics: '2d' })}
              ><ZapOff size={17} /> 2D mode</button>
            </div>
          </div>
          <div className="privacy-note"><strong>Private by design.</strong> Progress stays in this browser. No account, ads or tracking.</div>
          <div className="reset-row"><Button variant="soft" icon={<RotateCcw size={18} />} onClick={() => setConfirmReset(true)}>Reset all progress</Button></div>
        </>
      ) : (
        <div className="reset-confirm">
          <span className="reset-confirm__icon"><RotateCcw /></span>
          <h3>Start with a fresh mission map?</h3>
          <p>This clears completed missions, badges and skills on this device. Your sound and graphics settings will stay the same.</p>
          <div className="dialog-actions">
            <Button variant="soft" onClick={() => setConfirmReset(false)}>Keep my progress</Button>
            <Button onClick={() => { onReset(); setConfirmReset(false); }}>Yes, reset progress</Button>
          </div>
        </div>
      )}
    </dialog>
  );
}
