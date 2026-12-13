import { useRef, useState } from 'react';
import { SPECTRAL_MODES } from '../../data/profile.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { useElementVisible, useRafLoop } from '../../utils/useVisibilityPause.js';

export default function SpectralDiag({ active }) {
  const [tabIdx, setTabIdx] = useState(0);
  const wrapRef = useRef(null);
  const pathARef = useRef(null);
  const pathBRef = useRef(null);
  const phaseRef = useRef(0);

  const visible = useElementVisible(wrapRef);
  const mode = SPECTRAL_MODES[tabIdx];

  useRafLoop(() => {
    phaseRef.current += 0.045;
    const p = phaseRef.current;
    const pointsA = [];
    const pointsB = [];
    const width = 320;
    const midY = 34;

    for (let x = 0; x <= width; x += 6) {
      const norm = x / width;
      const env = Math.sin(norm * Math.PI);
      const y1 =
        midY +
        Math.sin(norm * Math.PI * 2 * mode.freq + p) * mode.amp * env +
        Math.cos(norm * Math.PI * 4 * mode.freq - p * 0.6) * (mode.amp * mode.harmonic * 0.45 * env);
      const y2 =
        midY +
        Math.cos(norm * Math.PI * 2 * mode.freq - p * 0.85) * (mode.amp * 0.72) * env;
      pointsA.push(`${x === 0 ? 'M' : 'L'}${x},${y1.toFixed(1)}`);
      pointsB.push(`${x === 0 ? 'M' : 'L'}${x},${y2.toFixed(1)}`);
    }

    if (pathARef.current) pathARef.current.setAttribute('d', pointsA.join(' '));
    if (pathBRef.current) pathBRef.current.setAttribute('d', pointsB.join(' '));
  }, active && visible);

  return (
    <div ref={wrapRef} className="tech-panel spectral-panel">
      <div className="card-head">
        <span>СПЕКТР BESKAR’GAM</span>
        <span style={{ color: 'var(--ash-light)' }}>{mode.code}</span>
      </div>

      <div className="spectral-wave-box">
        <svg viewBox="0 0 320 68" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="34" x2="320" y2="34" stroke="rgba(44,42,38,0.85)" strokeWidth="1" />
          <path ref={pathBRef} d="M0,34 L320,34" fill="none" stroke="rgba(196,192,181,0.42)" strokeWidth="1.2" />
          <path ref={pathARef} d="M0,34 L320,34" fill="none" stroke="#4ec5e6" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="spectral-tabs">
        {SPECTRAL_MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            className={`spectral-tab${idx === tabIdx ? ' active' : ''}`}
            onClick={() => {
              audioEngine.ping(idx);
              setTabIdx(idx);
            }}
          >
            {m.tabLabel}
          </button>
        ))}
      </div>

      <p className="spectral-desc">
        <strong style={{ color: 'var(--bone)' }}>{mode.title}:</strong> {mode.desc}
      </p>
    </div>
  );
}
