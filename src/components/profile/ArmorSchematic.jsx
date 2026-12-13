import { useState } from 'react';
import charImg from '../../assets/char.jpg';
import { ARMOR_NODES } from '../../data/profile.js';
import { audioEngine } from '../../utils/audioEngine.js';

export default function ArmorSchematic() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = ARMOR_NODES[selectedIdx];

  const selectNode = idx => {
    setSelectedIdx(idx);
    audioEngine.ping(idx);
  };

  return (
    <div className="tech-panel schematic-panel">
      <div className="card-head">
        <span>ИНТЕРАКТИВНАЯ СХЕМА BESKAR’GAM</span>
        <span style={{ color: 'var(--ash-light)' }}>УЗЛЫ: 06/06</span>
      </div>

      <div className="schematic-stage">
        {/* 4 Corner Registration Crosshairs (+) */}
        <span className="reg-cross tl" aria-hidden="true" />
        <span className="reg-cross tr" aria-hidden="true" />
        <span className="reg-cross bl" aria-hidden="true" />
        <span className="reg-cross br" aria-hidden="true" />

        <svg className="schematic-svg" viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="armorEdgeFade" cx="50%" cy="48%" r="49%">
              <stop offset="56%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="86%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask id="armorFigureMask">
              <rect x="0" y="0" width="400" height="500" fill="url(#armorEdgeFade)" />
            </mask>
            <clipPath id="armorCleanClip">
              <rect x="28" y="4" width="344" height="492" />
            </clipPath>
          </defs>

          {/* Subtle warm ash crosshair & Kar'ta Beskar reticle behind character */}
          <line x1="200" y1="14" x2="200" y2="486" stroke="rgba(236, 233, 223, 0.1)" strokeWidth="0.9" />
          <line x1="22" y1="240" x2="378" y2="240" stroke="rgba(236, 233, 223, 0.09)" strokeWidth="0.9" />
          <circle cx="200" cy="240" r="158" fill="none" stroke="rgba(196, 192, 181, 0.14)" strokeWidth="0.8" strokeDasharray="8 6" />
          <circle cx="200" cy="240" r="118" fill="none" stroke="rgba(236, 233, 223, 0.1)" strokeWidth="0.8" strokeDasharray="3 7" />

          {/* Centered Char.jpg without side backdrop folds */}
          <g clipPath="url(#armorCleanClip)" mask="url(#armorFigureMask)">
            <image
              href={charImg}
              x="-232"
              y="6"
              width="864"
              height="486"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>

          {/* Corner Micro-Telemetry Stamps */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#8e8a80" opacity="0.85">
            <text x="16" y="24" fill="#ece9df">BESKAR’GAM // ASH</text>
            <text x="16" y="34">SEAL: 94.0%</text>
            <text x="314" y="24" fill="#c4c0b5">OPTIC: 16× IR</text>
            <text x="314" y="34">SIGIL: MAMBA</text>
            <text x="16" y="482">RIGHT VAMBRACE: LINK</text>
            <text x="292" y="482" fill="#ece9df">REPULSOR: 88%</text>
          </g>

          {/* 6 Clickable Armor Nodes */}
          {ARMOR_NODES.map((node, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <g
                key={node.id}
                className={`armor-node${isActive ? ' active' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={node.name}
                onClick={() => selectNode(idx)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectNode(idx);
                  }
                }}
              >
                <line
                  className="armor-node-leader"
                  x1={node.x}
                  y1={node.y}
                  x2={node.tx}
                  y2={node.ty}
                />
                <circle className="armor-node-ping" cx={node.tx} cy={node.ty} r="7" />
                <circle className="armor-node-dot" cx={node.tx} cy={node.ty} r="3" />
                <g transform={`translate(${node.x} ${node.y})`}>
                  <circle r="18" fill="transparent" />
                  <polygon
                    className="armor-node-tag-bg"
                    points="-11,-11 7,-11 11,-7 11,11 -7,11 -11,7"
                  />
                  <text className="armor-node-tag-num" textAnchor="middle" dy=".34em">
                    {`0${node.num}`}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="node-btn-strip">
        {ARMOR_NODES.map((node, idx) => (
          <button
            key={node.id}
            type="button"
            className={`node-strip-btn${idx === selectedIdx ? ' active' : ''}`}
            onClick={() => selectNode(idx)}
          >
            {node.shortLabel}
          </button>
        ))}
      </div>

      <div className="node-inspector-box">
        <div className="ni-top">
          <span className="ni-name">{current.name}</span>
          <span className="stencil-tag is-ash">{current.status}</span>
        </div>
        <p className="ni-desc">{current.desc}</p>
        <div className="ni-specs">
          {current.specs.map(sp => (
            <div className="ni-spec-cell" key={sp.k}>
              <span className="ni-spec-k">{sp.k}</span>
              <span className="ni-spec-v">{sp.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
