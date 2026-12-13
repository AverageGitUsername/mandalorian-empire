import { useEffect } from 'react';
import { HOTKEY_HINTS } from '../../data/navigation.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from './ChamferBox.jsx';

export default function HotkeysDialog({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onEsc = event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hotkeys-title"
      onClick={event => {
        if (event.target === event.currentTarget) {
          audioEngine.click();
          onClose();
        }
      }}
    >
      <ChamferBox size="lg" variant="bone" className="modal-shell is-compact" innerClassName="modal-box">
        <div className="modal-top">
          <div>
            <div className="modal-eyebrow">ИНТЕРФЕЙС BUY’CE · КЛАВИАТУРНОЕ УПРАВЛЕНИЕ</div>
            <h2 className="modal-title" id="hotkeys-title">Горячие клавиши</h2>
          </div>
          <TacButton
            onClick={() => {
              audioEngine.click();
              onClose();
            }}
          >
            [X] ЗАКРЫТЬ
          </TacButton>
        </div>

        <div className="hk-list">
          {HOTKEY_HINTS.map(item => (
            <div className="hk-row" key={item.keys}>
              <kbd className="hk-keys">{item.keys}</kbd>
              <span className="hk-desc">{item.desc}</span>
            </div>
          ))}
        </div>
      </ChamferBox>
    </div>
  );
}
