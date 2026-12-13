import { useRef } from 'react';
import { COGNITIVE_BASE_BARS } from '../../data/profile.js';
import { useElementVisible, useRafLoop } from '../../utils/useVisibilityPause.js';
import SegmentedBar from '../layout/SegmentedBar.jsx';

/**
 * Generates a realistic P-QRS-T cardiac waveform sample in range [-0.35, +1.0]
 * given normalized beat phase u in [0, 1).
 */
function sampleEcgBeat(u) {
  // P wave (atrial depolarization)
  const p = 0.14 * Math.exp(-Math.pow((u - 0.14) / 0.032, 2));
  // Q dip
  const q = -0.13 * Math.exp(-Math.pow((u - 0.235) / 0.011, 2));
  // R spike (tall sharp ventricular peak)
  const r = 0.96 * Math.exp(-Math.pow((u - 0.265) / 0.012, 2));
  // S dip (sharp negative trough right after R)
  const s = -0.26 * Math.exp(-Math.pow((u - 0.298) / 0.013, 2));
  // T wave (smooth asymmetric repolarization dome)
  const t = 0.25 * Math.exp(-Math.pow((u - 0.47) / 0.052, 2));
  return p + q + r + s + t;
}

const BIOMETRIC_STRIP = [
  { k: 'SpO₂ / КРОВЬ', v: '99% · НОРМА' },
  { k: 'КОРТИЗОЛ', v: 'БАЗА · РОВНО' },
  { k: 'ФОКУС ОПТИКИ', v: 'СТАБИЛЕН' }
];

export default function CognitiveMonitor({ active, decryptedCount, totalBlackbox }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const traceRef = useRef({
    buf: null,
    headX: 0,
    lastTs: 0,
    beatTime: 0,
    width: 0
  });

  const visible = useElementVisible(containerRef);
  const isAnimating = active && visible;

  const tensionPct = Math.max(38, 74 - decryptedCount * 7);
  const tensionTone = decryptedCount > 0 ? 'bone' : 'ash';

  const tensionVerdict =
    decryptedCount === totalBlackbox && totalBlackbox > 0
      ? 'CIN VHETIN РАЗВЁРНУТ · КОНТУР ВСКРЫТ'
      : decryptedCount > 0
        ? `КОНТУР ЧАСТИЧНО ОТКРЫТ (${decryptedCount}/${totalBlackbox})`
        : 'СКРЫТОЕ ДАВЛЕНИЕ · КОНТУР ЗАШИФРОВАН';

  useRafLoop(now => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(200, Math.floor(canvas.clientWidth || 420));
    const height = Math.max(68, Math.floor(canvas.clientHeight || 82));

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    const st = traceRef.current;
    if (!st.buf || st.width !== width) {
      const nextBuf = new Float32Array(width);
      // Pre-seed initial ECG trace across the buffer so it never starts blank
      const pxPerSec = 108;
      const beatPeriod = 60 / 54; // 54 BPM (~1.111s)
      for (let x = 0; x < width; x++) {
        const t = (x / pxPerSec) % beatPeriod;
        nextBuf[x] = sampleEcgBeat(t / beatPeriod);
      }
      st.buf = nextBuf;
      st.width = width;
      st.headX = Math.floor(width * 0.72);
      st.beatTime = (st.headX / pxPerSec) % beatPeriod;
      st.lastTs = now;
    }

    const dt = st.lastTs ? Math.min(0.05, Math.max(0.001, (now - st.lastTs) / 1000)) : 0.016;
    st.lastTs = now;

    const pxPerSec = 108;
    const beatPeriod = 60 / 54; // 54 BPM
    const stepPx = dt * pxPerSec;
    const prevX = st.headX;
    const nextX = prevX + stepPx;

    const prevCol = Math.floor(prevX) % width;
    const nextCol = Math.floor(nextX) % width;
    const colsAdvanced = (nextCol - prevCol + width) % width;

    for (let i = 1; i <= colsAdvanced; i++) {
      st.beatTime = (st.beatTime + 1 / pxPerSec) % beatPeriod;
      const col = (prevCol + i) % width;
      const jitter = (Math.sin(col * 0.7 + now * 0.01) * 0.009);
      st.buf[col] = sampleEcgBeat(st.beatTime / beatPeriod) + jitter;
    }
    st.headX = nextX % width;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Minor & Major clinical calibration grid
    ctx.strokeStyle = 'rgba(44, 42, 38, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = 16; gx < width; gx += 16) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }
    for (let gy = 16; gy < height; gy += 16) {
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(78, 197, 230, 0.1)';
    ctx.beginPath();
    for (let gx = 64; gx < width; gx += 64) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
    }
    ctx.moveTo(0, height * 0.66);
    ctx.lineTo(width, height * 0.66);
    ctx.stroke();

    const baselineY = height * 0.66;
    const scaleY = height * 0.52;
    const eraseGap = 24;
    const headCol = Math.floor(st.headX) % width;

    const sampleY = col => baselineY - st.buf[col] * scaleY;

    // Draw trailing ECG trace in segments so older samples fade smoothly behind scanhead
    ctx.lineWidth = 1.75;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    for (let x = 1; x < width; x++) {
      const distAhead = (x - headCol + width) % width;
      if (distAhead > 0 && distAhead <= eraseGap) continue;
      const prevDistAhead = ((x - 1) - headCol + width) % width;
      if (prevDistAhead > 0 && prevDistAhead <= eraseGap) continue;

      const age = (headCol - x + width) % width;
      const life = Math.max(0.14, 1 - age / (width - eraseGap));
      const alpha = 0.18 + life * 0.82;

      ctx.strokeStyle = `rgba(78, 197, 230, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(x - 1, sampleY(x - 1));
      ctx.lineTo(x, sampleY(x));
      ctx.stroke();
    }

    // Glowing cyan scanhead tip dot
    const tipY = sampleY(headCol);
    const glow = ctx.createRadialGradient(headCol, tipY, 0, headCol, tipY, 9);
    glow.addColorStop(0, 'rgba(122, 216, 242, 0.95)');
    glow.addColorStop(0.45, 'rgba(78, 197, 230, 0.45)');
    glow.addColorStop(1, 'rgba(78, 197, 230, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(headCol, tipY, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d8f4fc';
    ctx.beginPath();
    ctx.arc(headCol, tipY, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }, isAnimating);

  return (
    <div ref={containerRef} className="tech-panel cog-panel">
      <div className="card-head">
        <span>КОГНИТИВНЫЙ МОНИТОР /// БИОМЕТРИЯ ВИЗОРА</span>
        <span className="micro-stamp">АВТОНОМНЫЙ КОНТУР</span>
      </div>

      <div className="osc-box">
        <div className="osc-top">
          <div className="osc-readout">
            <span>ПУЛЬС: <strong>54 УД/МИН</strong></span>
            <span>|</span>
            <span>РЕЖИМ: <strong>ХОЛОДНЫЙ РАСЧЁТ</strong></span>
          </div>
          <span className="osc-ecg-tag">ЭКГ · СИНУС-РИТМ · НОРМА</span>
        </div>
        <canvas ref={canvasRef} className="osc-canvas" aria-label="ЭКГ-монитор когнитивной нагрузки" />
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
            <span className="cog-bar-name">Внутреннее напряжение</span>
            <div className="cog-bar-meta">
              <span className={`cog-verdict is-${tensionTone}`}>{tensionVerdict}</span>
              <span className="cog-pct">{tensionPct}%</span>
            </div>
          </div>
          <SegmentedBar value={tensionPct} tone={tensionTone} />
        </div>
      </div>

      <div className="cog-biometrics">
        {BIOMETRIC_STRIP.map(cell => (
          <div className="cog-bio-cell" key={cell.k}>
            <span className="cog-bio-k">{cell.k}</span>
            <span className="cog-bio-v">{cell.v}</span>
          </div>
        ))}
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
