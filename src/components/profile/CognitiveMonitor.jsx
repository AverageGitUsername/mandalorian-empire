import { useRef, useState } from 'react';
import { COGNITIVE_BASE_BARS } from '../../data/profile.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { useElementVisible, useRafLoop } from '../../utils/useVisibilityPause.js';
import { TacButton } from '../layout/ChamferBox.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';

export default function CognitiveMonitor({ active, decryptedCount, totalBlackbox }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const phaseRef = useRef(0);
  const [stressActive, setStressActive] = useState(false);

  const visible = useElementVisible(containerRef);
  const isAnimating = active && visible;

  const baseTension = Math.max(38, 74 - decryptedCount * 7);
  const tensionPct = stressActive ? 97 : baseTension;
  const tensionTone = stressActive ? 'alert' : decryptedCount > 0 ? 'bone' : 'ash';

  const tensionVerdict = stressActive
    ? 'ПОТЕРЯ КОНТРОЛЯ · АДРЕНАЛИНОВЫЙ ПИК'
    : decryptedCount === totalBlackbox && totalBlackbox > 0
      ? 'ПЛАН Б РАЗВЁРНУТ · КОНТУР ВСКРЫТ'
      : decryptedCount > 0
        ? `КОНТУР ЧАСТИЧНО ОТКРЫТ (${decryptedCount}/${totalBlackbox})`
        : 'СКРЫТОЕ ДАВЛЕНИЕ · КОНТУР ЗАШИФРОВАН';

  const triggerStressTest = () => {
    if (stressActive) return;
    setStressActive(true);
    audioEngine.alertPulse();
    setTimeout(() => {
      setStressActive(false);
    }, 3600);
  };

  useRafLoop(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 420;
    const height = canvas.clientHeight || 76;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(44, 42, 38, 0.8)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    for (let gx = 40; gx < width; gx += 40) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }
    ctx.stroke();

    phaseRef.current += stressActive ? 0.24 : 0.065;
    const ph = phaseRef.current;

    ctx.beginPath();
    ctx.lineWidth = 1.8;
    // Surgical optical cyan curve, shifting to military crimson during stress spike
    ctx.strokeStyle = stressActive ? '#d44d42' : '#4ec5e6';

    const amp = stressActive ? height * 0.36 : Math.max(8, height * (0.21 - decryptedCount * 0.015));

    for (let x = 0; x <= width; x += 2) {
      const nx = x / width;
      let yOffset = Math.sin(nx * 14 + ph) * (amp * 0.45) + Math.cos(nx * 29 - ph * 0.7) * (amp * 0.2);
      if (stressActive) {
        const spike = Math.sin(nx * 54 + ph * 2.2) * Math.cos(nx * 23 - ph);
        yOffset += spike * amp * 0.65;
      } else {
        const pulseWindow = (nx * 3 + ph * 0.14) % 1;
        if (pulseWindow > 0.44 && pulseWindow < 0.52) {
          yOffset -= Math.sin(((pulseWindow - 0.44) / 0.08) * Math.PI) * amp * 0.8;
        }
      }
      const y = height * 0.5 + yOffset;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, isAnimating);

  return (
    <div ref={containerRef} className="tech-panel cog-panel">
      <div className="card-head">
        <span>КОГНИТИВНЫЙ МОНИТОР /// INTJ-T</span>
        <span className="micro-stamp">
          {stressActive ? 'АНОМАЛИЯ' : 'СИСТЕМНЫЙ РАСЧЁТ'}
        </span>
      </div>

      <div className="osc-box">
        <div className="osc-top">
          <div className="osc-readout">
            <span>ПУЛЬС: <strong className={stressActive ? 'is-alert' : ''}>{stressActive ? '146 УД/МИН' : '54 УД/МИН'}</strong></span>
            <span>|</span>
            <span>РЕЖИМ: <strong className={stressActive ? 'is-alert' : ''}>{stressActive ? 'ДЕСТАБИЛИЗАЦИЯ' : 'ХОЛОДНЫЙ РАСЧЁТ'}</strong></span>
          </div>
          <TacButton danger={stressActive} active={stressActive} onClick={triggerStressTest}>
            {stressActive ? '[ СБОЙ МОДЕЛИ · АКТИВНО ]' : '[ ТЕСТ: ПОТЕРЯ КОНТРОЛЯ / ФОРСЪЮЗЕР ]'}
          </TacButton>
        </div>
        <canvas ref={canvasRef} className="osc-canvas" aria-label="Осциллограмма когнитивной нагрузки" />
      </div>

      <div className="cog-bars">
        {COGNITIVE_BASE_BARS.map(bar => (
          <div className="stat-row" key={bar.id}>
            <div className="cog-bar-head">
              <span className="cog-bar-name">{bar.name}</span>
              <div className="cog-bar-meta">
                <span className={`cog-verdict is-${bar.tone === 'cyan' ? 'bone' : bar.tone}`}>{bar.verdict}</span>
                <span className="cog-pct">{bar.pct}%</span>
              </div>
            </div>
            <SegmentedBar value={bar.pct} tone={bar.tone === 'cyan' ? 'bone' : bar.tone} />
          </div>
        ))}

        <div className="stat-row">
          <div className="cog-bar-head">
            <span className="cog-bar-name">Внутреннее напряжение · T-фактор</span>
            <div className="cog-bar-meta">
              <span className={`cog-verdict is-${tensionTone}`}>{tensionVerdict}</span>
              <span className="cog-pct">{tensionPct}%</span>
            </div>
          </div>
          <SegmentedBar value={tensionPct} tone={tensionTone} />
        </div>
      </div>

      <div className={`cross-tab-note${decryptedCount > 0 ? ' is-unlocked' : ''}`}>
        <span>
          СКРЫТЫЙ КОНТУР («ЧЁРНЫЙ ЯЩИК»):{' '}
          <strong>
            {decryptedCount > 0
              ? `РАСШИФРОВАНО ФАЙЛОВ: ${decryptedCount}/${totalBlackbox}`
              : 'ДАННЫЕ СКРЫТЫ (0/5)'}
          </strong>
        </span>
        <span className="micro-stamp">КРОСС-СИНХРОНИЗАЦИЯ</span>
      </div>
    </div>
  );
}
