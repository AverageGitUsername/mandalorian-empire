import { useEffect, useState } from 'react';
import { RECORDER_ACTS } from '../../data/dossier.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';

export default function RecorderDialog({ open, onClose }) {
  const [actIdx, setActIdx] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActIdx(i => (i + 1) % RECORDER_ACTS.length);
      } else if (event.key === 'ArrowLeft') {
        setActIdx(i => (i - 1 + RECORDER_ACTS.length) % RECORDER_ACTS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const act = RECORDER_ACTS[actIdx];

  const selectAct = idx => {
    audioEngine.ping(idx);
    setActIdx(idx);
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recorder-title"
      onClick={event => {
        if (event.target === event.currentTarget) {
          audioEngine.click();
          onClose();
        }
      }}
    >
      <ChamferBox size="lg" variant={act.critical ? 'alert' : 'bone'} className="modal-shell is-wide" innerClassName="modal-box">
        <div className="modal-top">
          <div>
            <div className="modal-eyebrow">БОРТОВОЙ РЕГИСТРАТОР BUY’CE /// АУДИО-МНЕМОАРХИВ</div>
            <h2 className="modal-title" id="recorder-title">Записи регистратора шлема</h2>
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

        <div className="recorder-tabs" role="tablist">
          {RECORDER_ACTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === actIdx}
              className={`recorder-tab${idx === actIdx ? ' active' : ''}`}
              onClick={() => selectAct(idx)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="recorder-telemetry">
          <div className="rec-tel-cell">
            <span className="rec-tel-k">ЛОКАЦИЯ / ГОД</span>
            <span className="rec-tel-v">{act.location}</span>
          </div>
          <div className={`rec-tel-cell${act.critical ? ' is-alert' : ''}`}>
            <span className="rec-tel-k">УРОВЕНЬ РИСКА</span>
            <span className="rec-tel-v" style={act.critical ? { color: 'var(--alert-bright)' } : undefined}>
              {act.risk}
            </span>
          </div>
          <div className={`rec-tel-cell${act.critical ? ' is-alert' : ''}`}>
            <span className="rec-tel-k">ОТКЛОНЕНИЕ ОТ ПЛАНА</span>
            <span className="rec-tel-v" style={act.critical ? { color: 'var(--alert-bright)' } : undefined}>
              {act.deviation}
            </span>
          </div>
        </div>

        <div className="recorder-story">
          <h3 style={{ fontFamily: 'var(--font-condensed)', color: 'var(--bone)', fontSize: '1.14rem', textTransform: 'uppercase' }}>
            {act.title}
          </h3>
          {act.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="recorder-footer">
          <span className="micro-stamp">ЗАПИСЬ {actIdx + 1} ИЗ {RECORDER_ACTS.length} · BUY’CE-REC</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <TacButton disabled={actIdx === 0} onClick={() => selectAct(actIdx - 1)}>
              [ ◄ ПРЕД. ]
            </TacButton>
            <TacButton disabled={actIdx === RECORDER_ACTS.length - 1} onClick={() => selectAct(actIdx + 1)}>
              [ СЛЕД. ► ]
            </TacButton>
          </div>
        </div>
      </ChamferBox>
    </div>
  );
}
