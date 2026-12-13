import { useEffect, useRef } from 'react';
import { VAMBRACES, WEAPON_REGISTRY } from '../../data/armory.js';
import { BLACKBOX_FILES } from '../../data/blackbox.js';
import {
  CHARACTER_MOTIVES,
  DOSSIER_CHAPTERS,
  DOSSIER_TIMELINE,
  PSYCH_VULNERABILITIES
} from '../../data/dossier.js';
import { PROFILE_PASSPORT } from '../../data/profile.js';
import { SHIP_META, SHIP_NODES, SHIP_STASH_ITEMS } from '../../data/ship.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from './ChamferBox.jsx';

export default function FullSheetDialog({ open, onClose }) {
  const scrollRef = useRef(null);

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

  const jumpTo = id => {
    audioEngine.click();
    const el = scrollRef.current?.querySelector(`#${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-sheet-title"
      onClick={event => {
        if (event.target === event.currentTarget) {
          audioEngine.click();
          onClose();
        }
      }}
    >
      <ChamferBox size="lg" variant="bone" className="modal-shell is-sheet" innerClassName="modal-box full-sheet-box">
        <div className="modal-top">
          <div>
            <div className="modal-eyebrow">ЕДИНЫЙ ЛИСТ АНКЕТЫ /// EU / LEGENDS · 16:9 GrS</div>
            <h2 className="modal-title" id="full-sheet-title">
              Вексис Кир'ан («Кодаши») — Полная анкета
            </h2>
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

        <nav className="full-sheet-nav" aria-label="Разделы единой анкеты">
          <button type="button" className="full-sheet-tab" onClick={() => jumpTo('fs-passport')}>
            01. Паспорт
          </button>
          <button type="button" className="full-sheet-tab" onClick={() => jumpTo('fs-bio')}>
            02. Биография
          </button>
          <button type="button" className="full-sheet-tab" onClick={() => jumpTo('fs-motives')}>
            03. Мотивы и слабости
          </button>
          <button type="button" className="full-sheet-tab" onClick={() => jumpTo('fs-gear')}>
            04. Инвентарь и броня
          </button>
          <button type="button" className="full-sheet-tab" onClick={() => jumpTo('fs-ship')}>
            05. Борт HWK-290
          </button>
        </nav>

        <div className="full-sheet-scroll" ref={scrollRef}>
          {/* 01. PASSPORT */}
          <section className="full-sheet-sec" id="fs-passport">
            <h3 className="full-sheet-h3">01 // ПАСПОРТ И БИОМЕТРИЯ</h3>
            <div className="full-sheet-kv-grid">
              {[...PROFILE_PASSPORT.identity, ...PROFILE_PASSPORT.details].map(item => (
                <div className="full-sheet-kv" key={item.label}>
                  <span className="full-sheet-k">{item.label}</span>
                  <span className="full-sheet-v">{item.value}</span>
                </div>
              ))}
            </div>
            <p className="full-sheet-quote">Девиз: {PROFILE_PASSPORT.principle}</p>
          </section>

          {/* 02. FULL BIOGRAPHY */}
          <section className="full-sheet-sec" id="fs-bio">
            <h3 className="full-sheet-h3">02 // ПОЛНАЯ БИОГРАФИЯ (ДЕТСТВО → 16:9 GrS)</h3>
            <div className="full-sheet-chapters">
              {DOSSIER_CHAPTERS.map(ch => (
                <article className="full-sheet-chapter" key={ch.id}>
                  <h4 className="full-sheet-h4">{ch.title}</h4>
                  {ch.paragraphs.map((segs, pIdx) => (
                    <p className="full-sheet-p" key={pIdx}>
                      {segs.map((seg, sIdx) =>
                        typeof seg === 'string' ? (
                          <span key={sIdx}>{seg}</span>
                        ) : (
                          <span className="full-sheet-inline-note" key={seg.id || sIdx}>
                            {seg.revealed}
                          </span>
                        )
                      )}
                    </p>
                  ))}
                </article>
              ))}
            </div>

            <h4 className="full-sheet-h4" style={{ marginTop: '14px' }}>Ключевые вехи хронологии</h4>
            <ul className="full-sheet-list">
              {DOSSIER_TIMELINE.map(item => (
                <li key={item.date}>
                  <strong>[{item.date}] {item.title}:</strong> {item.desc}
                </li>
              ))}
            </ul>
          </section>

          {/* 03. MOTIVES & VULNERABILITIES */}
          <section className="full-sheet-sec" id="fs-motives">
            <h3 className="full-sheet-h3">03 // МОТИВЫ, ПРИНЦИПЫ И УЯЗВИМОСТИ</h3>
            <div className="full-sheet-two-col">
              <div>
                <h4 className="full-sheet-h4">Мотивы и границы</h4>
                <ul className="full-sheet-list">
                  {CHARACTER_MOTIVES.map(m => (
                    <li key={m.code}>
                      <strong>{m.title}:</strong> {m.desc}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="full-sheet-h4">Уязвимости и слабости</h4>
                <ul className="full-sheet-list">
                  {PSYCH_VULNERABILITIES.map(v => (
                    <li key={v.code}>
                      <strong>{v.title}:</strong> {v.desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 04. FULL INVENTORY & ARMOR */}
          <section className="full-sheet-sec" id="fs-gear">
            <h3 className="full-sheet-h3">04 // ПОЛНЫЙ ИНВЕНТАРЬ, БРОНЯ И БОЕКОМПЛЕКТ</h3>
            <div className="full-sheet-gear-list">
              {WEAPON_REGISTRY.map(w => (
                <div className="full-sheet-gear-item" key={w.id}>
                  <div className="full-sheet-gear-top">
                    <strong>{w.name}</strong>
                    <span className="micro-stamp">
                      {w.isStash ? 'СХРОН БОРТА' : 'В ОСНОВНОЙ ВЫКЛАДКЕ'} · {w.category}
                    </span>
                  </div>
                  <div className="full-sheet-specs-line">
                    {w.specs.map(s => `${s.k}: ${s.v}`).join(' · ')}
                  </div>
                  <p className="full-sheet-p">{w.note}</p>
                </div>
              ))}
            </div>

            <h4 className="full-sheet-h4" style={{ marginTop: '14px' }}>Модули наручей</h4>
            <ul className="full-sheet-list">
              <li>
                <strong>Правый наруч:</strong>{' '}
                {VAMBRACES.right.modules.map(m => `${m.title} (${m.charge}) — ${m.desc}`).join(' | ')}
              </li>
              <li>
                <strong>Левый наруч:</strong>{' '}
                {VAMBRACES.left.modules.map(m => `${m.title} (${m.charge}) — ${m.desc}`).join(' | ')}
              </li>
            </ul>

            <h4 className="full-sheet-h4" style={{ marginTop: '14px' }}>Боекомплект, расходники и тайники</h4>
            <ul className="full-sheet-list">
              {SHIP_STASH_ITEMS.map(st => (
                <li key={st.id}>
                  <strong>{st.name}:</strong> {st.detail}
                </li>
              ))}
              <li>
                <strong>Тайники на планетах (Абафар и Салукемай):</strong> {BLACKBOX_FILES[3].paragraphs.join(' ')}
              </li>
            </ul>
          </section>

          {/* 05. SHIP */}
          <section className="full-sheet-sec" id="fs-ship">
            <h3 className="full-sheet-h3">05 // ТРАНСПОРТ · {SHIP_META.hull}</h3>
            <p className="full-sheet-p">
              <strong>ТТХ:</strong> {SHIP_META.dimensions} <strong>Обшивка:</strong> {SHIP_META.coating}.{' '}
              <strong>Регистрация:</strong> {SHIP_META.registry}.
            </p>
            <ul className="full-sheet-list">
              {SHIP_NODES.map(n => (
                <li key={n.id}>
                  <strong>{n.num}. {n.name} ({n.status}):</strong> {n.summary}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </ChamferBox>
    </div>
  );
}
