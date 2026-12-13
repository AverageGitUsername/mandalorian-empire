import { useState } from 'react';
import hwkCockpitImg from '../../assets/hwk290-cockpit.png';
import hwk290Img from '../../assets/hwk290.jpg';
import {
  SHIP_LOADER_LOGS,
  SHIP_META,
  SHIP_NODES,
  SHIP_STASH_ITEMS,
  SHIP_SYSTEM_BARS
} from '../../data/ship.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';

export default function ShipSection({ isLoaded, onLoaded }) {
  const [viewMode, setViewMode] = useState('exterior'); // 'exterior' | 'cockpit'
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SHIP_NODES[selectedIdx];

  const selectNode = idx => {
    setSelectedIdx(idx);
    if (viewMode !== 'exterior') setViewMode('exterior');
    audioEngine.ping(idx);
  };

  return (
    <section aria-labelledby="ship-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>МОБИЛЬНАЯ БАЗА И СХРОН КОНТРАКТОРА · 16:9 GrS</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="TRAAT" height={11} />
            <span>///</span>
            <span>CEC HWK-290 · OFF-GRID</span>
          </span>
        </div>
        <div className="pg-title">
          <h1
            id="ship-heading"
            style={{
              fontSize: 'inherit',
              fontWeight: 'inherit',
              margin: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <KarTaBeskar size={18} />
            <span>Борт · HWK-290</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq is-ok" aria-hidden="true" />
              <span>ТРАНСПОНДЕР: СЕРЫЙ КОНТУР</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="КАЛИБРОВКА БОРТОВОГО КОНТУРА · HWK-290"
          subtitle="ПРОВЕРКА СЕРЫХ ТРАНСПОНДЕРОВ И МАГНИТНОГО СХРОНА"
          mandoa="TRAAT"
          logs={SHIP_LOADER_LOGS}
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="ship-toolbar">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <TacButton
                active={viewMode === 'exterior'}
                onClick={() => {
                  audioEngine.click();
                  setViewMode('exterior');
                }}
              >
                [ ▸ ВНЕШНИЙ ВИД · HWK-290 ]
              </TacButton>
              <TacButton
                active={viewMode === 'cockpit'}
                onClick={() => {
                  audioEngine.click();
                  setViewMode('cockpit');
                }}
              >
                [ ▸ КАБИНА ПИЛОТА ]
              </TacButton>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="stencil-tag is-dark">{SHIP_META.hull}</span>
              <span className="micro-stamp">{SHIP_META.callsign}</span>
            </div>
          </div>

          <div className="ship-top-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: 0 }}>
              <ChamferBox size="lg" variant="bone" className="ship-stage-shell">
                {viewMode === 'exterior' ? (
                  <div className="ship-stage">
                    <span className="reg-cross tl" aria-hidden="true" />
                    <span className="reg-cross tr" aria-hidden="true" />
                    <span className="reg-cross bl" aria-hidden="true" />
                    <span className="reg-cross br" aria-hidden="true" />

                    <svg
                      className="ship-svg"
                      viewBox="0 0 1000 428"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <image
                        href={hwk290Img}
                        x="0"
                        y="0"
                        width="1000"
                        height="428"
                        preserveAspectRatio="xMidYMid meet"
                      />

                      {/* Corner Micro-Telemetry Stamps */}
                      <g
                        className="ship-svg-stamps"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fill="#8e8a80"
                        opacity="0.88"
                      >
                        <text x="24" y="28" fill="#ece9df">
                          CEC HWK-290 // ASH-GREY
                        </text>
                        <text x="24" y="45">ID: 2× CIVIL SPOOF</text>
                        <text x="795" y="28" fill="#c4c0b5">
                          OPTIC: 360° HOLO
                        </text>
                        <text x="795" y="45">ECMs: ARMED / PASSIVE</text>
                        <text x="24" y="408">DRIVE: 2× SWIVEL ION</text>
                        <text x="795" y="408" fill="#ece9df">
                          HOLD №6: LOCKED
                        </text>
                      </g>

                      {/* 6 Clickable Hull Nodes */}
                      {SHIP_NODES.map((node, idx) => {
                        const isActive = idx === selectedIdx;
                        return (
                          <g
                            key={node.id}
                            className={`armor-node${isActive ? ' active' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${node.num}. ${node.name}`}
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
                              x1={node.tx}
                              y1={node.ty}
                              x2={node.x}
                              y2={node.y}
                            />
                            <circle className="armor-node-ping" cx={node.x} cy={node.y} r="11" />
                            <circle className="armor-node-dot" cx={node.x} cy={node.y} r="4.5" />
                            <g transform={`translate(${node.tx} ${node.ty}) scale(1.45)`}>
                              <circle r="18" fill="transparent" />
                              <polygon
                                className="armor-node-tag-bg"
                                points="-12,-11 8,-11 12,-7 12,11 -8,11 -12,7"
                              />
                              <text className="armor-node-tag-num" textAnchor="middle" dy=".34em">
                                {node.num}
                              </text>
                            </g>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                ) : (
                  <div className="ship-cockpit-view">
                    <span className="reg-cross tl" aria-hidden="true" />
                    <span className="reg-cross tr" aria-hidden="true" />
                    <span className="reg-cross bl" aria-hidden="true" />
                    <span className="reg-cross br" aria-hidden="true" />
                    <img
                      className="ship-cockpit-img"
                      src={hwkCockpitImg}
                      alt="Вид из кабины пилота HWK-290"
                    />
                    <div className="ship-cockpit-hud" aria-hidden="true" />
                    <div className="ship-cockpit-bar">
                      <span>SLAVE-LINK // ПРОЕКЦИЯ НА Т-ВИЗОР BUY’CE</span>
                      <span style={{ color: 'var(--cyan)' }}>ПОРТ ТРАНСПОНДЕРА: СЕРЫЙ-01</span>
                      <span>ДАЛЬНОМЕР: ПАССИВНЫЙ СКАН</span>
                    </div>
                  </div>
                )}
              </ChamferBox>

              {viewMode === 'exterior' ? (
                <div className="node-btn-strip">
                  {SHIP_NODES.map((node, idx) => (
                    <button
                      key={node.id}
                      type="button"
                      className={`node-strip-btn${idx === selectedIdx ? ' active' : ''}`}
                      onClick={() => selectNode(idx)}
                    >
                      {node.num} · {node.short}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="ship-cockpit-foot">
                  <span className="micro-stamp">РЕЖИМ КАБИНЫ · УЗЛЫ СХЕМЫ СКРЫТЫ</span>
                  <TacButton
                    onClick={() => {
                      audioEngine.click();
                      setViewMode('exterior');
                    }}
                  >
                    [ ◄ ВЕРНУТЬСЯ К СХЕМЕ КОРПУСА ]
                  </TacButton>
                </div>
              )}
            </div>

            <aside className="tech-panel ship-inspector">
              <div className="card-head">
                <span>ИНСПЕКТОР БОРТОВОГО УЗЛА</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <MandoaGlyphs text="TRAAT" height={10} />
                  <span style={{ color: 'var(--bone)' }}>{current.code} // {current.num}/06</span>
                </span>
              </div>

              <div className="node-inspector-box" style={{ flex: 1 }}>
                <div className="ni-top">
                  <span className="ni-name">{current.num}. {current.name}</span>
                  <span className="stencil-tag is-ash">{current.status}</span>
                </div>
                <p className="ni-desc" style={{ lineHeight: 1.56 }}>{current.summary}</p>
                <div className="ni-specs">
                  {current.specs.map(sp => (
                    <div className="ni-spec-cell" key={sp.k}>
                      <span className="ni-spec-k">{sp.k}</span>
                      <span className="ni-spec-v">{sp.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  background: 'var(--bg-inset)',
                  border: '1px solid var(--border)',
                  borderLeft: '3px solid var(--ash-dim)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem'
                }}
              >
                <div style={{ color: 'var(--bone)' }}>ТТХ: {SHIP_META.dimensions}</div>
                <div style={{ color: 'var(--ash-light)' }}>РЕГИСТРАЦИЯ: {SHIP_META.registry}</div>
                <div style={{ color: 'var(--ash-muted)' }}>ПОКРЫТИЕ: {SHIP_META.coating}</div>
              </div>
            </aside>
          </div>

          <div className="ship-bottom-grid">
            <div className="tech-panel ship-systems-panel">
              <div className="card-head">
                <span>СИСТЕМНАЯ СВОДКА БОРТА</span>
                <span style={{ color: 'var(--ash-light)' }}>ТЕЛЕМЕТРИЯ // 16:9 GrS</span>
              </div>

              <div className="cog-bars">
                {SHIP_SYSTEM_BARS.map(bar => (
                  <div className="stat-row" key={bar.label}>
                    <div className="cog-bar-head">
                      <span className="cog-bar-name">{bar.label}</span>
                      <div className="cog-bar-meta">
                        <span className="cog-pct">{bar.val}%</span>
                      </div>
                    </div>
                    <SegmentedBar value={bar.val} segments={18} tone={bar.tone} />
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-panel ship-stash-panel">
              <div className="card-head">
                <span>ОПИСЬ СХРОНА И СНАРЯЖЕНИЯ НА БОРТУ</span>
                <span style={{ color: 'var(--bone)' }}>ОТСЕК №6</span>
              </div>

              <div className="stash-list">
                {SHIP_STASH_ITEMS.map(item => (
                  <div
                    className="stash-row"
                    key={item.id}
                    style={item.alert ? { borderLeftColor: 'var(--alert)' } : undefined}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="stash-name" style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                        {item.alert && <span className="class-sq" aria-hidden="true" />}
                        <span>{item.name}</span>
                      </div>
                      <p className="stash-detail">{item.detail}</p>
                    </div>
                    <span
                      className="stash-tag"
                      style={item.alert ? { color: 'var(--alert-bright)' } : undefined}
                    >
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
