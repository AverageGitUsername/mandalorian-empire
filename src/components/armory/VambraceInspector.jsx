import { useState } from 'react';
import { VAMBRACES } from '../../data/armory.js';
import { audioEngine } from '../../utils/audioEngine.js';

export default function VambraceInspector() {
  const [side, setSide] = useState('right');
  const current = VAMBRACES[side];

  return (
    <div className="tech-panel vambrace-panel">
      <div className="card-head">
        <span>НАРУЧИ (VAMBRACES) /// 4 МОДУЛЯ</span>
        <span className="micro-stamp">БЕЗ ОГНЕМЁТА И РАКЕТ</span>
      </div>

      <div className="vambrace-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={side === 'right'}
          className={`spectral-tab${side === 'right' ? ' active' : ''}`}
          onClick={() => {
            audioEngine.ping(3);
            setSide('right');
          }}
        >
          [ ПРАВЫЙ НАРУЧ ]
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={side === 'left'}
          className={`spectral-tab${side === 'left' ? ' active' : ''}`}
          onClick={() => {
            audioEngine.ping(4);
            setSide('left');
          }}
        >
          [ ЛЕВЫЙ НАРУЧ ]
        </button>
      </div>

      <div className="vambrace-visual">
        <svg className="vambrace-svg" viewBox="0 0 80 80" aria-hidden="true">
          <polygon
            points="14,10 66,10 72,22 68,66 56,72 24,72 12,66 8,22"
            fill="#161513"
            stroke="#48453e"
            strokeWidth="1.5"
          />
          {side === 'right' ? (
            <>
              {/* Surgical optical cyan preserved specifically for the right vambrace mini-screen */}
              <rect x="22" y="22" width="36" height="22" fill="#0d1b22" stroke="#4ec5e6" strokeWidth="1.5" />
              <line x1="27" y1="29" x2="48" y2="29" stroke="#4ec5e6" strokeWidth="1.4" />
              <line x1="27" y1="34" x2="53" y2="34" stroke="#7ad8f2" strokeWidth="1.2" />
              <line x1="27" y1="39" x2="41" y2="39" stroke="#4ec5e6" strokeWidth="1.2" />
              <rect x="28" y="52" width="7" height="14" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.2" />
              <rect x="45" y="52" width="7" height="14" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.2" />
            </>
          ) : (
            <>
              <circle cx="30" cy="36" r="11" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="1.4" />
              <circle cx="30" cy="36" r="5" fill="none" stroke="#ece9df" strokeWidth="1.3" />
              <path d="M40 36h22" stroke="#c4c0b5" strokeWidth="1.5" strokeDasharray="3 2" />
              <polygon points="48,50 64,56 48,62" fill="#ece9df" stroke="#090908" strokeWidth="1" />
              <line x1="22" y1="56" x2="48" y2="56" stroke="#c4c0b5" strokeWidth="2" />
            </>
          )}
        </svg>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--bone)', marginBottom: '4px' }}>
            {current.subtitle}
          </div>
          <p style={{ fontSize: '0.82rem', lineHeight: 1.5, color: 'var(--ash-light)' }}>
            {current.summary}
          </p>
        </div>
      </div>

      <div className="vambrace-modules">
        {current.modules.map(mod => (
          <div className="vmod-card" key={mod.title}>
            <div className="vmod-head">
              <span className="vmod-title">{mod.title}</span>
              <span className="vmod-charge">{mod.charge}</span>
            </div>
            <p className="vmod-desc">{mod.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
