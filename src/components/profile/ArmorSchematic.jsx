import { useState } from 'react';
import { ARMOR_NODES } from '../../data/profile.js';
import { audioEngine } from '../../utils/audioEngine.js';
import BeskarWireframeSvg from './BeskarWireframeSvg.jsx';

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
          {/* Full Technical Wireframe Vector Recreation of Veksis Kyr'an */}
          <BeskarWireframeSvg selectedId={current.id} />

          {/* Corner Auspex Telemetry Readouts (Castiel-style compact corner specs + mini bars) */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="6.4" fill="#8e8a80" opacity="0.92">
            {/* Top-Left */}
            <text x="24" y="25" fill="#ece9df" fontWeight="700">BESKAR’GAM · ASH</text>
            <text x="24" y="34">SEAL: 94.0% · MATTE</text>
            <rect x="24" y="38" width="44" height="2.4" fill="#23211d" />
            <rect x="24" y="38" width="40" height="2.4" fill="#ece9df" opacity="0.78" />

            {/* Top-Right */}
            <text x="376" y="25" textAnchor="end" fill="#ece9df" fontWeight="700">OPTIC · BUY’CE</text>
            <text x="376" y="34" textAnchor="end">16× IR · SIGIL: KODASHI</text>
            <rect x="332" y="38" width="44" height="2.4" fill="#23211d" />
            <rect x="338" y="38" width="38" height="2.4" fill="#4ec5e6" opacity="0.88" />

            {/* Bottom-Left */}
            <text x="24" y="463" fill="#c4c0b5" fontWeight="700">VAMBRACE · LINK</text>
            <text x="24" y="472">DARTS: 4/4 · SCREEN: ON</text>
            <rect x="24" y="476" width="44" height="2.4" fill="#23211d" />
            <rect x="24" y="476" width="36" height="2.4" fill="#4ec5e6" opacity="0.85" />

            {/* Bottom-Right */}
            <text x="376" y="463" textAnchor="end" fill="#c4c0b5" fontWeight="700">REPULSOR · 88%</text>
            <text x="376" y="472" textAnchor="end">FLARE: 0 K · 773-LINK</text>
            <rect x="332" y="476" width="44" height="2.4" fill="#23211d" />
            <rect x="340" y="476" width="36" height="2.4" fill="#ece9df" opacity="0.78" />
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
