import { useState } from 'react';
import { CONTACTS_LIST } from '../../data/contacts.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';
import ContactDialog from './ContactDialog.jsx';

const CONTACTS_LOADER_LOGS = [
  { text: '> ЗАПРОС К РЕЕСТРУ ПЕРЕМЕННЫХ И КОНТАКТОВ · 16:9 GrS...', status: '[ АРХИВ ]' },
  { text: '> ПРОВЕРКА УЧЁТНЫХ ЯЧЕЕК (1 АКТИВНАЯ · 5 РЕЗЕРВ)...', status: '[ СВЕРКА ]' },
  { text: '> КАЛИБРОВКА ОЦЕНОК ПРЕДСКАЗУЕМОСТИ И УГРОЗЫ...', status: '[ OK ]', tone: 'ok' },
  { text: '> ИЗОЛЯЦИЯ КАРТОТЕКИ ОТ СЕТЕВЫХ ПРОТОКОЛОВ ИББ...', status: '[ ЛОКАЛЬНО ]' },
  { text: '> РЕЕСТР ЛИЦ РАСШИФРОВАН И ГОТОВ К ПРОСМОТРУ.', status: '[ ГОТОВО ]', tone: 'ok' }
];

function handleChipPointerMove(event) {
  if (typeof window === 'undefined' || event.pointerType === 'touch') return;
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.matchMedia('(hover: none)').matches
  ) {
    return;
  }
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  const rx = ((0.5 - py) * 12).toFixed(2);
  const ry = ((px - 0.5) * 12).toFixed(2);

  el.style.setProperty('--rx', `${rx}deg`);
  el.style.setProperty('--ry', `${ry}deg`);
  el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
}

function handleChipPointerLeave(event) {
  const el = event.currentTarget;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
  el.style.setProperty('--mx', '50%');
  el.style.setProperty('--my', '50%');
}

export default function ContactsSection({ isLoaded, onLoaded }) {
  const [selected, setSelected] = useState(null);

  return (
    <section aria-labelledby="contacts-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>КАРТОТЕКА СВЯЗНЫХ, КУРАТОРОВ И ЦЕЛЕЙ · 16:9 GrS</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="ARUE" height={11} />
            <span>///</span>
            <span>CONTINGENCY // VARIABLES</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="contacts-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Реестр Лиц (Переменные)</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq is-bone" aria-hidden="true" />
              <span>ЗАПИСЕЙ: 1 + 5 РЕЗЕРВ</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="РАСШИФРОВКА РЕЕСТРА ЛИЦ · ПЕРЕМЕННЫЕ"
          subtitle="ИНДЕКСАЦИЯ КОНТАКТОВ, РИСКОВ И РЕЗЕРВНЫХ ЯЧЕЕК"
          mandoa="ARUE"
          logs={CONTACTS_LOADER_LOGS}
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="notice-strip">
        <strong>ПРИНЦИП УЧЁТА:</strong>
        Вексис работает без постоянных союзников и личных связей, оценивая встречных по предсказуемости, полезности и уровню риска. Пять резервных ячеек открыты для регистрации новых лиц сектора.
      </div>

      <div className="contacts-grid">
        {CONTACTS_LIST.map((person, idx) => (
          <div
            key={person.id}
            className={`contact-chip-wrap${person.isReserve ? ' is-reserve' : ''}`}
            onPointerEnter={
              person.isReserve
                ? undefined
                : e => {
                    if (e.pointerType !== 'touch') audioEngine.chipHover(idx);
                  }
            }
            onPointerMove={person.isReserve ? undefined : handleChipPointerMove}
            onPointerLeave={person.isReserve ? undefined : handleChipPointerLeave}
          >
            {/* Extruded metallic slab depth plates visible on 3D tilt */}
            {!person.isReserve && (
              <>
                <span className="chip-depth-layer layer-3" aria-hidden="true" />
                <span className="chip-depth-layer layer-2" aria-hidden="true" />
                <span className="chip-depth-layer layer-1" aria-hidden="true" />
              </>
            )}

            <ChamferBox
              size="md"
              className={`contact-shell${person.isReserve ? ' is-reserve' : ''}`}
            >
              <button
                type="button"
                className="contact-card"
                disabled={Boolean(person.isReserve)}
                onClick={() => {
                  if (person.isReserve) return;
                  audioEngine.ping(2);
                  setSelected(person);
                }}
              >
                {!person.isReserve && <div className="chip-glare" aria-hidden="true" />}

                {/* Left Matte Metal Clamp Bar with Sculpted 3D Rivets (tablet2.png) */}
                <div className="contact-clamp" aria-hidden="true">
                  <span className="clamp-rivet" />
                  <span className="clamp-mono">{person.monogram}</span>
                  <span className="clamp-rivet" />
                </div>

                <div className="contact-body">
                  <div>
                    <div className="contact-name">{person.name}</div>
                    <div className="contact-role">{person.faction}</div>
                  </div>

                  <div className="contact-protocol">
                    {person.protocol}
                  </div>

                  <p className="contact-summary">{person.summary}</p>

                  {!person.isReserve && (
                    <div className="contact-mini-bars">
                      <div className="cmb-cell">
                        КОМПЕТ.
                        <strong>{person.scores.competence}%</strong>
                      </div>
                      <div className="cmb-cell">
                        ПРЕДСКАЗ.
                        <strong>{person.scores.predictability}%</strong>
                      </div>
                      <div className="cmb-cell">
                        УГРОЗА
                        <strong style={person.scores.threat >= 70 ? { color: 'var(--alert-bright)' } : undefined}>
                          {person.scores.threat}%
                        </strong>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            </ChamferBox>
          </div>
        ))}
      </div>

          <ContactDialog contact={selected} onClose={() => setSelected(null)} />
        </>
      )}
    </section>
  );
}
