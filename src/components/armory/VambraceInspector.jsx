import { useState } from 'react';
import { VAMBRACES } from '../../data/armory.js';
import { audioEngine } from '../../utils/audioEngine.js';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';

function RightVambraceSvg() {
  return (
    <svg className="vambrace-svg" viewBox="0 0 120 120" aria-hidden="true">
      {/* Mounting wrist & forearm straps */}
      <rect x="34" y="4" width="52" height="8" rx="1" fill="#11100f" stroke="#48453e" strokeWidth="1.1" />
      <rect x="38" y="108" width="44" height="8" rx="1" fill="#11100f" stroke="#48453e" strokeWidth="1.1" />
      <circle cx="42" cy="8" r="1.5" fill="#8e8a80" />
      <circle cx="78" cy="8" r="1.5" fill="#8e8a80" />
      <circle cx="46" cy="112" r="1.5" fill="#8e8a80" />
      <circle cx="74" cy="112" r="1.5" fill="#8e8a80" />

      {/* Outer contoured Mandalorian beskar vambrace shell */}
      <polygon
        points="24,14 96,14 106,30 100,92 86,108 34,108 20,92 14,30"
        fill="#191815"
        stroke="#625f58"
        strokeWidth="1.5"
      />
      {/* Inner beveled armor plate */}
      <polygon
        points="30,21 90,21 97,34 92,88 80,101 40,101 28,88 23,34"
        fill="#131210"
        stroke="#2c2a26"
        strokeWidth="1.1"
      />
      {/* Corner rivets */}
      <circle cx="33" cy="27" r="1.6" fill="#c4c0b5" />
      <circle cx="87" cy="27" r="1.6" fill="#c4c0b5" />
      <circle cx="37" cy="95" r="1.6" fill="#c4c0b5" />
      <circle cx="83" cy="95" r="1.6" fill="#c4c0b5" />

      {/* Recessed surgical-cyan mini-dataplate screen */}
      <polygon
        points="35,34 85,34 89,39 89,64 85,68 35,68 31,64 31,39"
        fill="#08161d"
        stroke="#4ec5e6"
        strokeWidth="1.5"
      />
      {/* Cyan telemetry bars & ballistic target dot */}
      <line x1="37" y1="42" x2="64" y2="42" stroke="#7ad8f2" strokeWidth="1.5" />
      <line x1="37" y1="49" x2="78" y2="49" stroke="#4ec5e6" strokeWidth="1.2" opacity="0.85" />
      <line x1="37" y1="56" x2="57" y2="56" stroke="#4ec5e6" strokeWidth="1.2" opacity="0.7" />
      <circle cx="77" cy="57" r="5" fill="none" stroke="#4ec5e6" strokeWidth="1" />
      <circle cx="77" cy="57" r="1.6" fill="#7ad8f2" />
      <line x1="37" y1="62" x2="68" y2="62" stroke="#4ec5e6" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.65" />

      {/* Twin parallel micro-dart launcher barrels ("Клыки") */}
      <rect x="40" y="75" width="13" height="26" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.2" />
      <rect x="67" y="75" width="13" height="26" fill="#1e1d1a" stroke="#ece9df" strokeWidth="1.2" />
      <rect x="43" y="72" width="7" height="5" fill="#ece9df" />
      <rect x="70" y="72" width="7" height="5" fill="#ece9df" />
      <line x1="46.5" y1="79" x2="46.5" y2="97" stroke="#8e8a80" strokeWidth="1.2" />
      <line x1="73.5" y1="79" x2="73.5" y2="97" stroke="#8e8a80" strokeWidth="1.2" />
      {/* Micro cartridge housing bar */}
      <rect x="53" y="83" width="14" height="10" fill="#0d0d0c" stroke="#48453e" strokeWidth="1" />
      <circle cx="57" cy="88" r="1.2" fill="#4ec5e6" />
      <circle cx="63" cy="88" r="1.2" fill="#4ec5e6" />
    </svg>
  );
}

function LeftVambraceSvg() {
  return (
    <svg className="vambrace-svg" viewBox="0 0 120 120" aria-hidden="true">
      {/* Mounting wrist & forearm straps */}
      <rect x="34" y="4" width="52" height="8" rx="1" fill="#11100f" stroke="#48453e" strokeWidth="1.1" />
      <rect x="38" y="108" width="44" height="8" rx="1" fill="#11100f" stroke="#48453e" strokeWidth="1.1" />

      {/* Outer contoured beskar vambrace shell */}
      <polygon
        points="24,14 96,14 106,30 100,92 86,108 34,108 20,92 14,30"
        fill="#191815"
        stroke="#625f58"
        strokeWidth="1.5"
      />
      {/* Angled deflector ridge */}
      <polygon
        points="30,21 90,21 97,34 92,88 80,101 40,101 28,88 23,34"
        fill="#131210"
        stroke="#2c2a26"
        strokeWidth="1.1"
      />

      {/* Whipcord Spool Drum & Tension Guide */}
      <circle cx="48" cy="48" r="17" fill="#1d1b18" stroke="#c4c0b5" strokeWidth="1.5" />
      <circle cx="48" cy="48" r="11" fill="#0d0d0c" stroke="#8e8a80" strokeWidth="1.1" strokeDasharray="3 2" />
      <circle cx="48" cy="48" r="4.5" fill="#2c2a26" stroke="#ece9df" strokeWidth="1.3" />
      {/* Whipcord line feeding into magnetic anchor launcher */}
      <path d="M58,36 L88,36" stroke="#ece9df" strokeWidth="1.8" />
      <rect x="74" y="30" width="21" height="12" fill="#1e1d1a" stroke="#c4c0b5" strokeWidth="1.2" />
      {/* Magnetic grapnel anchor tip */}
      <polygon points="95,30 105,36 95,42" fill="#ece9df" />

      {/* Lower Retractable Vibro-Spike Housing & 14cm Blade */}
      <rect x="33" y="75" width="46" height="16" fill="#1a1916" stroke="#8e8a80" strokeWidth="1.2" />
      <line x1="39" y1="80" x2="73" y2="80" stroke="#48453e" strokeWidth="1" />
      <line x1="39" y1="86" x2="73" y2="86" stroke="#48453e" strokeWidth="1" />
      {/* Extended Vibroblade tip */}
      <polygon points="79,78 109,83 79,88" fill="#ece9df" stroke="#090908" strokeWidth="0.9" />
      <line x1="81" y1="83" x2="103" y2="83" stroke="#625f58" strokeWidth="0.9" />

      {/* Mechanical lock pin */}
      <circle cx="38" cy="96" r="1.8" fill="#c4c0b5" />
      <circle cx="82" cy="96" r="1.8" fill="#c4c0b5" />
    </svg>
  );
}

export default function VambraceInspector() {
  const [side, setSide] = useState('right');
  const current = VAMBRACES[side];

  return (
    <div className="tech-panel vambrace-panel">
      <div className="card-head">
        <span>НАРУЧИ (VAMBRACES) /// 4 МОДУЛЯ</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <MandoaGlyphs text="KADED" height={10} />
          <span className="micro-stamp">БЕЗ ОГНЕМЁТА И РАКЕТ</span>
        </span>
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
        {side === 'right' ? <RightVambraceSvg /> : <LeftVambraceSvg />}

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--bone)', marginBottom: '4px' }}>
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
