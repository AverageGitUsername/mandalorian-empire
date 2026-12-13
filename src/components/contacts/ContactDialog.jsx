import { useEffect } from 'react';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';

export default function ContactDialog({ contact, onClose }) {
  useEffect(() => {
    if (!contact) return undefined;
    const onEsc = event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [contact, onClose]);

  if (!contact) return null;

  const { scores } = contact;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={event => {
        if (event.target === event.currentTarget) {
          audioEngine.click();
          onClose();
        }
      }}
    >
      <ChamferBox size="lg" variant="bone" className="modal-shell is-holo-crt" innerClassName="modal-box">
        <div className="modal-top">
          <div>
            <div className="modal-eyebrow">КАРТОТЕКА ПЕРЕМЕННЫХ /// {contact.faction}</div>
            <h2 className="modal-title" id="contact-modal-title">{contact.name}</h2>
            <div className="modal-sub">{contact.role}</div>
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

        <div className="contact-modal-grid">
          <div className="contact-modal-portrait">
            <span className="reg-cross tl" aria-hidden="true" />
            <span className="reg-cross tr" aria-hidden="true" />
            <span className="reg-cross bl" aria-hidden="true" />
            <span className="reg-cross br" aria-hidden="true" />
            <span className="cmp-monogram">{contact.monogram}</span>
            <span className="micro-stamp">{contact.id.toUpperCase()}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="stat-row">
              <div className="stat-lbl">
                <span>Компетентность</span>
                <span className="stat-val">{scores.competence}%</span>
              </div>
              <SegmentedBar value={scores.competence} tone="bone" compact />
            </div>

            <div className="stat-row">
              <div className="stat-lbl">
                <span>Предсказуемость</span>
                <span className="stat-val">{scores.predictability}%</span>
              </div>
              <SegmentedBar value={scores.predictability} tone="ok" compact />
            </div>

            <div className="stat-row">
              <div className="stat-lbl">
                <span>Уровень угрозы</span>
                <span className="stat-val">{scores.threat}%</span>
              </div>
              <SegmentedBar value={scores.threat} tone={scores.threat >= 70 ? 'alert' : 'ash'} compact />
            </div>

            <div className="contact-protocol">
              ПРОТОКОЛ ВЗАИМОДЕЙСТВИЯ: {contact.protocol}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="data-lbl">ОБЪЕКТИВНАЯ СПРАВКА /// {contact.synergy}</div>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.65, color: 'var(--text)' }}>
            {contact.bio}
          </p>
        </div>

        <div className="vex-review-box" style={{ maxWidth: '100%' }}>
          <div className="vrb-head">[ ЛИЧНАЯ ОЦЕНКА ВЕКСА · СТРАТЕГ ]</div>
          <p className="vrb-text">{contact.vexAssessment}</p>
        </div>
      </ChamferBox>
    </div>
  );
}
