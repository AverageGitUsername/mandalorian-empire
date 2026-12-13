import { useState } from 'react';
import { OPERATIONS_KPI, OPERATIONS_LIST } from '../../data/operations.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';

const OPS_LOADER_LOGS = [
  { text: '> ЗАПРОС К ЖУРНАЛУ БОЕВЫХ ВЫХОДОВ (AAR) · 13:5–16:9 GrS...', status: '[ АРХИВ ]' },
  { text: '> ПОДГРУЗКА ТЕЛЕМЕТРИИ КОНТРАКТОВ КОЛЬЦА И ИББ...', status: '[ 14 ВЫХОДОВ ]' },
  { text: '> СВЕРКА БАЛЛИСТИКИ И ОТКЛОНЕНИЙ ОТ РАСЧЁТА...', status: '[ 4.2% ]', tone: 'ok' },
  { text: '> ИЗВЛЕЧЕНИЕ РАЗБОРОВ ОТКЛОНЕНИЙ (КОДАШИ)...', status: '[ ПРОТОКОЛ ]' },
  { text: '> ИНДЕКСАЦИЯ ЗАВЕРШЕНА. ЖУРНАЛ ГОТОВ.', status: '[ ГОТОВО ]', tone: 'ok' }
];

export default function OperationsSection({ isLoaded, onLoaded }) {
  const [openId, setOpenId] = useState(null);

  const toggleOp = id => {
    audioEngine.click();
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section aria-labelledby="ops-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>ХРОНИКА ПОЛЕВЫХ ВЫХОДОВ · РАЗБОР ОТКЛОНЕНИЙ</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="KOT" height={11} />
            <span>///</span>
            <span>AAR // AFTER-ACTION</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="ops-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Разборы Операций</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq is-bone" aria-hidden="true" />
              <span>ОТЧЁТНОСТЬ: КОЛЬЦО → ИББ</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="ПОДГРУЗКА ЖУРНАЛА ОПЕРАЦИЙ · AAR"
          subtitle="ПОСТ-АНАЛИЗ ВЫХОДОВ И НЕУЧТЁННЫХ ПЕРЕМЕННЫХ"
          mandoa="KOT"
          logs={OPS_LOADER_LOGS}
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="kpi-grid">
        {OPERATIONS_KPI.map(kpi => (
          <div className={`kpi-card${kpi.alert ? ' is-alert' : ''}`} key={kpi.label}>
            <div className="kpi-lbl" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {kpi.alert && <span className="class-sq" aria-hidden="true" />}
              <span>{kpi.label}</span>
            </div>
            <div className="kpi-val">{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="notice-strip">
        <strong>ПОЛЕВОЙ РЕГЛАМЕНТ:</strong>
        Каждый выход разбирается независимо от результата. Цель журнала — не отчёт перед куратором, а исключение неучтённых переменных перед следующим контрактом.
      </div>

      <div className="ops-list">
        {OPERATIONS_LIST.map(op => {
          const isOpen = openId === op.id;
          return (
            <article
              key={op.id}
              className={`op-entry${isOpen ? ' is-open' : ''}`}
            >
              <button
                type="button"
                className="op-hd"
                aria-expanded={isOpen}
                onClick={() => toggleOp(op.id)}
              >
                <span className="op-code">{op.code}</span>
                <span className="op-title">{op.title}</span>
                <span className="op-era">{op.era}</span>
                <span className={`op-status${op.isFail ? ' is-fail' : ''}`}>
                  <span className={`class-sq${op.isFail ? '' : ' is-ok'}`} aria-hidden="true" />
                  <span>{op.status}</span>
                </span>
                <svg
                  className="w-chevron"
                  style={isOpen ? { transform: 'rotate(180deg)', color: 'var(--bone)' } : undefined}
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </button>

              <div className="op-body-wrap">
                <div className="op-body-overflow">
                  <div className="op-body">
                    <div className="op-telemetry">
                      {op.telemetry.map(cell => (
                        <div className="op-tel-cell" key={cell.k}>
                          <span className="rec-tel-k">{cell.k}</span>
                          <span className="rec-tel-v">{cell.v}</span>
                        </div>
                      ))}
                    </div>

                    <div className="op-detail-grid">
                      <div className="op-prose">
                        {op.summary.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      <div className="vex-review-box">
                        <div className="vrb-head">[ РАЗБОР ОШИБОК / НЕУЧТЁННЫЕ ПЕРЕМЕННЫЕ ]</div>
                        <p className="vrb-text">{op.selfReview}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
          </div>
        </>
      )}
    </section>
  );
}
