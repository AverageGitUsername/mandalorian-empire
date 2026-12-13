import { useState } from 'react';
import { SPECTRAL_MODES } from '../../data/profile.js';
import { audioEngine } from '../../utils/audioEngine.js';

function AshSchematicSvg() {
  return (
    <svg viewBox="0 0 320 92" width="100%" height="100%" aria-hidden="true">
      {/* Subtle coordinate grid */}
      <line x1="0" y1="54" x2="320" y2="54" stroke="rgba(44,42,38,0.85)" strokeWidth="1" />
      <line x1="160" y1="8" x2="160" y2="86" stroke="rgba(44,42,38,0.5)" strokeWidth="1" strokeDasharray="3 3" />

      {/* Incoming light rays from top-left hitting matte scraped beskar plate */}
      <line x1="48" y1="12" x2="112" y2="48" stroke="#c4c0b5" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="78" y1="12" x2="142" y2="48" stroke="#ece9df" strokeWidth="1.2" />
      <line x1="108" y1="12" x2="172" y2="48" stroke="#c4c0b5" strokeWidth="1.2" strokeDasharray="3 2" />

      {/* Diffused weak scatter vectors (zero mirror glare) */}
      <line x1="142" y1="48" x2="132" y2="22" stroke="#4ec5e6" strokeWidth="1" opacity="0.55" />
      <line x1="142" y1="48" x2="160" y2="18" stroke="#4ec5e6" strokeWidth="1" opacity="0.7" />
      <line x1="142" y1="48" x2="182" y2="24" stroke="#4ec5e6" strokeWidth="1" opacity="0.5" />
      <circle cx="142" cy="48" r="2.5" fill="#4ec5e6" />

      {/* Milled Beskar Cross-Section Plate */}
      <polygon
        points="42,48 278,48 286,58 286,74 34,74 34,58"
        fill="#191815"
        stroke="#625f58"
        strokeWidth="1.2"
      />
      {/* Micro-scraped matte surface hatch */}
      <path
        d="M46,50 L274,50"
        stroke="#ece9df"
        strokeWidth="1.6"
        strokeDasharray="6 3 2 3"
        opacity="0.75"
      />
      <rect x="44" y="57" width="232" height="10" fill="#100f0e" stroke="#2c2a26" strokeWidth="0.9" />

      {/* Tactical Spec Callouts */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#c4c0b5">
        <text x="14" y="20" fill="#ece9df">АЛЬБЕДО: 0.08</text>
        <text x="218" y="20" fill="#4ec5e6">БЛИК: 0.0%</text>
        <text x="218" y="32" fill="#8e8a80">ЭМАЛЬ: СНЯТА</text>
        <text x="108" y="65" fill="#ece9df" fontSize="7.2" letterSpacing="1.2">ДЮРАСТАЛЬ · 4 ММ</text>
      </g>
    </svg>
  );
}

function VisorSchematicSvg() {
  return (
    <svg viewBox="0 0 320 92" width="100%" height="100%" aria-hidden="true">
      {/* T-Visor Outer Frame Contour */}
      <polygon
        points="28,16 292,16 302,32 280,78 188,78 160,52 132,78 40,78 18,32"
        fill="rgba(13,13,12,0.9)"
        stroke="#48453e"
        strokeWidth="1.2"
      />
      {/* Crosshair & Rangefinder Ladder */}
      <line x1="60" y1="44" x2="260" y2="44" stroke="rgba(78,197,230,0.32)" strokeWidth="1" />
      <line x1="160" y1="18" x2="160" y2="74" stroke="rgba(78,197,230,0.32)" strokeWidth="1" />

      {/* Optical Reticle Ring & Target Lock Diamond */}
      <circle cx="160" cy="44" r="21" fill="none" stroke="#4ec5e6" strokeWidth="1.1" strokeDasharray="4 3" />
      <circle cx="160" cy="44" r="10" fill="none" stroke="#ece9df" strokeWidth="0.9" opacity="0.8" />
      <polygon points="160,36 168,44 160,52 152,44" fill="none" stroke="#4ec5e6" strokeWidth="1.3" />
      <circle cx="160" cy="44" r="2" fill="#7ad8f2" />

      {/* Mil-dots */}
      <circle cx="122" cy="44" r="1.4" fill="#c4c0b5" />
      <circle cx="136" cy="44" r="1.4" fill="#c4c0b5" />
      <circle cx="184" cy="44" r="1.4" fill="#c4c0b5" />
      <circle cx="198" cy="44" r="1.4" fill="#c4c0b5" />

      {/* Zoom Steps & IR Spectrum Readouts */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8">
        <text x="34" y="31" fill="#8e8a80">1×</text>
        <text x="54" y="31" fill="#c4c0b5">4×</text>
        <text x="74" y="31" fill="#4ec5e6" fontWeight="700">[16× ИК]</text>
        <text x="218" y="31" fill="#ece9df">400–1200 НМ</text>
        <text x="224" y="69" fill="#4ec5e6">ПАССИВ-СКАН</text>
        <text x="36" y="69" fill="#8e8a80">ГЕРМ: 100%</text>
      </g>
    </svg>
  );
}

function RepulsorSchematicSvg() {
  return (
    <svg viewBox="0 0 320 92" width="100%" height="100%" aria-hidden="true">
      {/* Ground reference plane */}
      <line x1="24" y1="80" x2="296" y2="80" stroke="#48453e" strokeWidth="1" strokeDasharray="5 3" />

      {/* Compact Dorsal Repulsor Pack Silhouette */}
      <polygon
        points="132,12 188,12 194,22 191,44 180,50 140,50 129,44 126,22"
        fill="#191815"
        stroke="#c4c0b5"
        strokeWidth="1.2"
      />
      <rect x="148" y="19" width="24" height="22" fill="#0d0d0c" stroke="#48453e" strokeWidth="1" />
      {/* Central Anti-Grav Core */}
      <circle cx="160" cy="30" r="6" fill="none" stroke="#4ec5e6" strokeWidth="1.4" />
      <circle cx="160" cy="30" r="2.2" fill="#7ad8f2" />

      {/* Silent Downward Gravity Waves (No Fire Plume) */}
      <path d="M142,56 Q160,62 178,56" fill="none" stroke="#4ec5e6" strokeWidth="1.4" opacity="0.9" />
      <path d="M133,64 Q160,72 187,64" fill="none" stroke="#4ec5e6" strokeWidth="1.2" opacity="0.6" />
      <path d="M124,72 Q160,81 196,72" fill="none" stroke="#7ad8f2" strokeWidth="1" strokeDasharray="4 3" opacity="0.45" />

      {/* Side Telemetry Readouts */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8">
        <text x="16" y="24" fill="#ece9df">ПОТОЛОК: 28 М</text>
        <text x="16" y="38" fill="#8e8a80">ЗАРЯД: 88%</text>
        <text x="218" y="24" fill="#4ec5e6">ФАКЕЛ: 0 К</text>
        <text x="218" y="38" fill="#c4c0b5">ШУМ: 14 ДБ</text>
        <text x="16" y="68" fill="#8e8a80">ГРАВ-ОПОРА</text>
        <text x="218" y="68" fill="#d44d42">РИСК: ЭМИ</text>
      </g>
    </svg>
  );
}

export default function SpectralDiag() {
  const [tabIdx, setTabIdx] = useState(0);
  const mode = SPECTRAL_MODES[tabIdx];

  return (
    <div className="tech-panel spectral-panel">
      <div className="card-head">
        <span>СПЕКТР BESKAR’GAM</span>
        <span style={{ color: 'var(--ash-light)' }}>{mode.code}</span>
      </div>

      <div className="spectral-wave-box">
        {mode.id === 'ash' && <AshSchematicSvg />}
        {mode.id === 'visor' && <VisorSchematicSvg />}
        {mode.id === 'repulsor' && <RepulsorSchematicSvg />}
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
