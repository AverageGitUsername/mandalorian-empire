import { LOADOUT_PRESETS, WEAPON_REGISTRY } from '../../data/armory.js';
import { audioEngine } from '../../utils/audioEngine.js';
import SegmentedBar from '../layout/SegmentedBar.jsx';

export default function LoadoutConsole({ presetId, onSelectPreset }) {
  const current = LOADOUT_PRESETS.find(p => p.id === presetId) || LOADOUT_PRESETS[0];

  return (
    <div className="tech-panel loadout-panel">
      <div className="card-head">
        <span>ТАКТИЧЕСКИЕ ПРЕСЕТЫ ВЫКЛАДКИ /// НОЛЬ БАЛЛАСТА</span>
        <span className="stencil-tag">{current.shortName}</span>
      </div>

      <div className="preset-strip" role="radiogroup" aria-label="Выбор тактической выкладки">
        {LOADOUT_PRESETS.map(preset => {
          const isActive = preset.id === current.id;
          return (
            <button
              key={preset.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`preset-btn${isActive ? ' active' : ''}`}
              onClick={() => {
                audioEngine.ping(preset.id === 'long' ? 0 : preset.id === 'carbine' ? 1 : 2);
                onSelectPreset(preset.id);
              }}
            >
              <span className="preset-code">{preset.code}</span>
              <span className="preset-name">{preset.shortName}</span>
            </button>
          );
        })}
      </div>

      <div className="preset-brief">
        <strong style={{ display: 'block', color: 'var(--bone)', marginBottom: '4px' }}>
          {current.title}
        </strong>
        {current.brief}
      </div>

      <div className="preset-bars">
        {current.stats.map(st => (
          <div className="stat-row" key={st.label}>
            <div className="stat-lbl">
              <span>{st.label}</span>
              <span className="stat-val">{st.val}%</span>
            </div>
            <SegmentedBar value={st.val} tone={st.tone === 'cyan' ? 'bone' : st.tone} />
          </div>
        ))}
      </div>

      <div>
        <div className="data-lbl" style={{ marginBottom: '6px' }}>АКТИВНО В ВЫКЛАДКЕ:</div>
        <div className="preset-active-tags">
          {current.equippedIds.map(id => {
            const item = WEAPON_REGISTRY.find(w => w.id === id);
            return item ? (
              <span className="active-item-stencil" key={id}>
                ▸ {item.name}
              </span>
            ) : null;
          })}
        </div>
      </div>
    </div>
  );
}
