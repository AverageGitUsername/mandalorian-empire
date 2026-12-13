import { useState } from 'react';
import {
  DOSSIER_CHAPTERS,
  DOSSIER_META,
  DOSSIER_TIMELINE,
  ISB_CLEARANCE_CARD,
  PSYCH_VULNERABILITIES
} from '../../data/dossier.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';
import InlineDecrypt from './InlineDecrypt.jsx';
import RecorderDialog from './RecorderDialog.jsx';

const DOSSIER_LOADER_LOGS = [
  { text: '> ЗАПРОС К ЗАШИФРОВАННОМУ АРХИВУ ИББ · 19 ДБЯ...', status: '[ ПОДКЛЮЧЕНО ]' },
  { text: '> СВЕРКА КЛЮЧА ДОПУСКА VK-19BBY-MAMBA...', status: '[ ПОДТВЕРЖДЕНО ]', tone: 'ok' },
  { text: '> ДЕШИФРОВКА ПОЛЕВЫХ СЕГМЕНТОВ ВАР (22 → 19 ДБЯ)...', status: '[ ЧТЕНИЕ ]' },
  { text: '> ПОМЕЩЕНИЕ НЕУЧТЁННЫХ ФАКТОВ В КЛАСТЕР ЦЕНЗУРЫ...', status: '[ СКРЫТО ]' },
  { text: '> СИНХРОНИЗАЦИЯ РЕГИСТРАТОРА BUY’CE И ТАЙМЛАЙНА...', status: '[ ГОТОВО ]', tone: 'ok' }
];

export default function DossierSection({ isLoaded, onLoaded }) {
  const [recorderOpen, setRecorderOpen] = useState(false);

  return (
    <section className="dossier-wrap" aria-labelledby="dossier-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>АРХИВ ЛИЧНОГО ДЕЛА · ЭПОХА 19 ДБЯ</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="VEKSIS" height={11} />
            <span>///</span>
            <span>ARCHIVE // 22-19BBY</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="dossier-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Досье и Хроника</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq is-bone" aria-hidden="true" />
              <span>СТАТУС: ПЕРЕПОДПИСАНИЕ ДОГОВОРА</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="ДЕШИФРОВКА АРХИВА · ДОСЬЕ 19 ДБЯ"
          subtitle="КАНАЛ ИББ // ВСКРЫТИЕ ИСТОРИЧЕСКИХ СЕГМЕНТОВ"
          mandoa="VEKSIS"
          logs={DOSSIER_LOADER_LOGS}
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="dossier-meta-grid">
            {DOSSIER_META.map(card => (
              <div
                key={card.label}
                className={`dm-card${card.tone === 'cyan' ? ' is-bone' : card.tone === 'alert' ? ' is-alert' : ''}`}
              >
                <span className="dm-lbl">{card.label}</span>
                <span className="dm-val">{card.value}</span>
              </div>
            ))}
          </div>

          <div className="dossier-bento">
            <div className="dossier-articles">
              {DOSSIER_CHAPTERS.map(chapter => (
                <article className="dossier-block" key={chapter.id}>
                  <header className="dossier-heading">
                    <span className="stencil-tag is-dark" style={{ alignSelf: 'flex-start' }}>{chapter.tag}</span>
                    <h2 className="dossier-title">{chapter.title}</h2>
                  </header>

                  {chapter.paragraphs.map((segments, pIdx) => (
                    <p className="dossier-p" key={pIdx}>
                      {segments.map((seg, sIdx) =>
                        typeof seg === 'string' ? (
                          <span key={sIdx}>{seg}</span>
                        ) : (
                          <InlineDecrypt key={seg.id || sIdx} masked={seg.masked} revealed={seg.revealed} />
                        )
                      )}
                    </p>
                  ))}
                </article>
              ))}
            </div>

            <aside className="dossier-side">
              <div className="tech-panel timeline-panel">
                <div className="card-head">
                  <span>ХРОНИКА · 22 ДБЯ → 19 ДБЯ</span>
                  <span style={{ color: 'var(--ash-light)' }}>5 ВЕХ</span>
                </div>
                <div className="tl-list">
                  {DOSSIER_TIMELINE.map(item => (
                    <div className={`tl-item${item.critical ? ' is-critical' : ''}`} key={item.title}>
                      <div className="tl-date">{item.date}</div>
                      <div className="tl-title">{item.title}</div>
                      <p className="tl-desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <ChamferBox size="md" className="isb-card-shell" innerClassName="isb-card">
                <div className="isb-card-head">
                  <span className="stencil-tag">ДОПУСК ИББ</span>
                  <span className="micro-stamp">{ISB_CLEARANCE_CARD.code}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--bone)' }}>
                  {ISB_CLEARANCE_CARD.unit}
                </div>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.56, color: 'var(--ash-light)' }}>
                  {ISB_CLEARANCE_CARD.summary}
                </p>
                <div className="isb-metrics">
                  {ISB_CLEARANCE_CARD.metrics.map(m => (
                    <div className="isb-metric" key={m.lbl}>
                      <div className="isb-m-val">{m.val}</div>
                      <div className="isb-m-lbl">{m.lbl}</div>
                    </div>
                  ))}
                </div>
                <TacButton
                  active
                  onClick={() => {
                    audioEngine.click();
                    setRecorderOpen(true);
                  }}
                >
                  [ ▸ ЗАПИСИ РЕГИСТРАТОРА ШЛЕМА · 4 АКТА ]
                </TacButton>
              </ChamferBox>

              <div className="tech-panel psych-panel">
                <div className="card-head">
                  <span>ПСИХОПРОФИЛЬ И УЯЗВИМОСТИ · INTJ-T</span>
                  <span className="class-sq" aria-hidden="true" />
                </div>
                <div className="psych-list">
                  {PSYCH_VULNERABILITIES.map(item => (
                    <div className="psych-item" key={item.code}>
                      <div className="psych-item-head">
                        <span className="class-sq" aria-hidden="true" />
                        <span>{item.code} // {item.title}</span>
                      </div>
                      <p className="psych-item-desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </>
      )}

      <RecorderDialog open={recorderOpen} onClose={() => setRecorderOpen(false)} />
    </section>
  );
}
