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
  { text: '> ЗАПРОС К ЗАШИФРОВАННОМУ АРХИВУ ИББ · 16:9 GrS...', status: '[ ПОДКЛЮЧЕНО ]' },
  { text: '> СВЕРКА КЛЮЧА ДОПУСКА VK-1609-RIM...', status: '[ ПОДТВЕРЖДЕНО ]', tone: 'ok' },
  { text: '> ДЕШИФРОВКА СЕГМЕНТОВ ВНЕШНЕГО КОЛЬЦА (ДО 16:4 GrS)...', status: '[ ЧТЕНИЕ ]' },
  { text: '> ПОМЕЩЕНИЕ НЕУЧТЁННЫХ ФАКТОВ В КЛАСТЕР ЦЕНЗУРЫ...', status: '[ СКРЫТО ]' },
  { text: '> СИНХРОНИЗАЦИЯ РЕГИСТРАТОРА BUY’CE И ХРОНИКИ...', status: '[ ГОТОВ ]', tone: 'ok' }
];

const RECORDER_WAVE_BARS = [24, 52, 38, 76, 44, 88, 62, 30, 68, 92, 54, 40, 82, 46, 64, 34, 72, 48, 30, 56];

export default function DossierSection({ isLoaded, onLoaded }) {
  const [recorderOpen, setRecorderOpen] = useState(false);

  return (
    <section className="dossier-wrap" aria-labelledby="dossier-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>АРХИВ ЛИЧНОГО ДЕЛА · 16:9 GrS</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="VEKSIS" height={11} />
            <span>///</span>
            <span>ARCHIVE // 13-16 GRS</span>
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
              <span>СТАТУС: КОНТРАКТ ИББ · ПОИСК ВЫХОДА</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="ДЕШИФРОВКА АРХИВА · ДОСЬЕ 16:9 GrS"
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
            <div className="dossier-ledger">
              <div className="dossier-ledger-bar">
                <span>ЛИЧНЫЙ КОНТУР // VK-1609-RIM · ПОЛНАЯ БИОГРАФИЯ</span>
                <span>06 ГЛАВ · ДО 0–16:9 GrS</span>
              </div>

              {DOSSIER_CHAPTERS.map((chapter, idx) => {
                const entryNum = String(idx + 1).padStart(2, '0');
                const subTag = chapter.tag.replace(/^АРХИВ\s*\/\/\s*\d+\s*·\s*/i, '');
                const cleanTitle = chapter.title.replace(/^\d+\.\s*/, '');
                const isCritical = chapter.id === 'fracture';

                return (
                  <article
                    className={`dossier-entry${isCritical ? ' is-critical' : ''}`}
                    key={chapter.id}
                  >
                    <div className="dossier-entry-idx">
                      <span className="dossier-entry-num">{entryNum}</span>
                      <span className="dossier-entry-tag">{subTag}</span>
                    </div>

                    <div className="dossier-entry-content">
                      <h2 className="dossier-title">{cleanTitle}</h2>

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
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="dossier-side">
              <div className="dossier-side-block timeline-block">
                <div className="dossier-side-head">
                  <span>ХРОНИКА · 13:5 → 16:9 GrS</span>
                  <span className="micro-stamp">5 ВЕХ</span>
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
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <span className="stencil-tag">ДОПУСК ИББ</span>
                    <MandoaGlyphs text="KADED" height={10} />
                  </span>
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

                <div className="recorder-cassette-box">
                  <div className="recorder-cassette-top">
                    <span>РЕГИСТРАТОР BUY’CE · КАССЕТА 01–04</span>
                    <span className="micro-stamp">АУДИО/ЛОГ</span>
                  </div>
                  <div className="recorder-wave-preview" aria-hidden="true">
                    {RECORDER_WAVE_BARS.map((h, i) => (
                      <span
                        key={i}
                        className={`rwp-bar${i === 5 || i === 9 || i === 12 ? ' is-peak' : ''}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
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

              <div className="dossier-side-block psych-block">
                <div className="dossier-side-head">
                  <span>ПСИХОПРОФИЛЬ · УЯЗВИМОСТИ</span>
                  <span className="class-sq" aria-hidden="true" />
                </div>
                <div className="psych-list">
                  {PSYCH_VULNERABILITIES.map(item => (
                    <div className="psych-row" key={item.code}>
                      <div className="psych-item-head">
                        <span className="psych-code">{item.code}</span>
                        <span>{item.title}</span>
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
