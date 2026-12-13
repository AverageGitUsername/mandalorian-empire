import { useEffect, useRef, useState } from 'react';
import holoMambaImg from '../../assets/holo-mamba.jpg';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox } from './ChamferBox.jsx';
import KarTaBeskar from './KarTaBeskar.jsx';
import MandoaGlyphs from './MandoaGlyphs.jsx';
import SegmentedBar from './SegmentedBar.jsx';

export default function SectionLoader({
  title,
  subtitle,
  mandoa = 'VEKSIS',
  logs = [],
  tone = 'bone',
  durationMs = 2600,
  onComplete
}) {
  const [progress, setProgress] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const startTime = performance.now();
    const totalLogs = Math.max(1, logs.length);
    let lastStage = 0;
    let finished = false;
    let rafId = 0;

    const tick = now => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      const pct = Math.round(ratio * 100);
      setProgress(pct);

      const stage = Math.min(totalLogs, Math.floor(ratio * totalLogs) + 1);
      if (stage > lastStage) {
        lastStage = stage;
        setVisibleCount(stage);
        if (stage > 1 && stage <= totalLogs) {
          audioEngine.ping(stage - 1);
        }
      }

      if (ratio >= 1 && !finished) {
        finished = true;
        audioEngine.decrypt(true);
        setTimeout(() => {
          if (onCompleteRef.current) onCompleteRef.current();
        }, 120);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [durationMs, logs.length]);

  useEffect(() => {
    const blockKeys = event => {
      if (event.key === 'Enter' || event.key === ' ' || event.code === 'Space' || event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener('keydown', blockKeys, true);
    return () => window.removeEventListener('keydown', blockKeys, true);
  }, []);

  const swallowPointer = event => {
    event.preventDefault();
    event.stopPropagation();
  };

  const isAlert = tone === 'alert';

  return (
    <div
      className={`section-loader-wrap${isAlert ? ' is-alert' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`${title}: идёт загрузка и дешифровка`}
      onClick={swallowPointer}
      onMouseDown={swallowPointer}
      onPointerDown={swallowPointer}
      onDoubleClick={swallowPointer}
      onContextMenu={swallowPointer}
    >
      <div className="sl-emblem-bg" aria-hidden="true">
        <div className="sl-emblem-coin">
          <img
            src={holoMambaImg}
            alt=""
            className="sl-emblem-img"
            draggable={false}
          />
        </div>
      </div>

      <ChamferBox
        size="lg"
        variant={isAlert ? 'alert' : 'bone'}
        className="section-loader-shell"
        innerClassName="section-loader-box"
      >
        <div className="card-head">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span className={`class-sq${isAlert ? '' : ' is-bone'}`} aria-hidden="true" />
            <KarTaBeskar size={12} />
            <span>{title}</span>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <MandoaGlyphs text={mandoa} height={11} />
            <span>{progress}%</span>
          </span>
        </div>

        <div className="sl-subtitle">{subtitle}</div>

        <div className="sl-logs">
          {logs.slice(0, visibleCount).map((entry, idx) => (
            <div className="sl-log-row" key={idx}>
              <span>{entry.text}</span>
              <span className={`sl-log-tag${isAlert ? ' is-alert' : entry.tone === 'ok' ? ' is-ok' : ''}`}>
                {entry.status}
              </span>
            </div>
          ))}
        </div>

        <div className="sl-progress-block">
          <div className="boot-progress-lbl">
            <span>ДЕШИФРОВКА КОНТУРА РАЗДЕЛА</span>
            <span>{progress}%</span>
          </div>
          <SegmentedBar
            value={progress}
            tone={isAlert ? 'alert' : 'bone'}
            segments={24}
          />
        </div>

        <div className="sl-lock-notice">
          ИДЁТ ДЕШИФРОВКА · ВВОД ЗАБЛОКИРОВАН (ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ЧЕРЕЗ ВЕРХНЮЮ ДЕКУ)
        </div>
      </ChamferBox>
    </div>
  );
}
