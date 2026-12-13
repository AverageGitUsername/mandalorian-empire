import { useState } from 'react';
import { LOADOUT_PRESETS, WEAPON_REGISTRY } from '../../data/armory.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, SectionDivider, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';
import LoadoutConsole from './LoadoutConsole.jsx';
import VambraceInspector from './VambraceInspector.jsx';
import WeaponIcon from './WeaponIcons.jsx';

const ARMORY_LOADER_LOGS = [
  { text: '> ЗАПРОС К РЕЕСТРУ СНАРЯЖЕНИЯ И КОБУР · 16:9 GrS...', status: '[ ПОДКЛЮЧЕНО ]' },
  { text: '> ТЕСТ КАНАЛА НАРУЧЕЙ (ТЕРМИНАЛ + КЛЫКИ + ТРОС)...', status: '[ ЛИНК: OK ]', tone: 'ok' },
  { text: '> КАЛИБРОВКА БАЛЛИСТИКИ 773 FIREPUNCHER (4 КОЛЬЦА)...', status: '[ 96% · ТОЧНО ]' },
  { text: '> СВЕРКА УРОВНЯ ЗАРЯДА РЕПУЛЬСОРНОГО РАНЦА...', status: '[ 88% · ТИХИЙ ]' },
  { text: '> АРСЕНАЛ И БОЕВЫЕ ПРЕСЕТЫ СИНХРОНИЗИРОВАНЫ.', status: '[ ГОТОВ ]', tone: 'ok' }
];

export default function ArmorySection({ isLoaded, onLoaded }) {
  const [presetId, setPresetId] = useState('long');
  const [openIds, setOpenIds] = useState(() => new Set(WEAPON_REGISTRY.map(w => w.id)));

  const currentPreset = LOADOUT_PRESETS.find(p => p.id === presetId) || LOADOUT_PRESETS[0];
  const equippedSet = new Set(currentPreset.equippedIds);
  const allOpen = openIds.size === WEAPON_REGISTRY.length;

  const toggleCard = id => {
    audioEngine.click();
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    audioEngine.click();
    if (allOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(WEAPON_REGISTRY.map(w => w.id)));
    }
  };

  return (
    <section aria-labelledby="armory-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>СНАРЯЖЕНИЕ И БОЕВЫЕ КОНФИГУРАЦИИ · 16:9 GrS</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="KODASHI" height={11} />
            <span>///</span>
            <span>ARSENAL // ZERO-BALLAST</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="armory-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Арсенал и Выкладки</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq is-bone" aria-hidden="true" />
              <span>ПРЕСЕТ: {currentPreset.shortName}</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="КАЛИБРОВКА АРСЕНАЛА И ВЫКЛАДОК"
          subtitle="СВЕРКА БОЕКОМПЛЕКТА, НАРУЧЕЙ И БАЛЛИСТИКИ 773"
          mandoa="KODASHI"
          logs={ARMORY_LOADER_LOGS}
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="armory-complex">
            <LoadoutConsole presetId={presetId} onSelectPreset={setPresetId} />
            <VambraceInspector />
          </div>

          <div className="armory-bar">
            <SectionDivider>Реестр вооружения и снаряжения</SectionDivider>
            <TacButton onClick={toggleAll}>
              {allOpen ? '[ СВЕРНУТЬ ВСЁ ]' : '[ РАЗВЕРНУТЬ ВСЁ ]'}
            </TacButton>
          </div>

          <div className="armory-grid">
            {WEAPON_REGISTRY.map(item => {
              const isOpen = openIds.has(item.id);
              const isEquipped = equippedSet.has(item.id);
              return (
                <ChamferBox
                  key={item.id}
                  size="md"
                  className={`weapon-shell ${isEquipped ? 'is-equipped' : 'is-stashed'}`}
                >
                  <article className={`weapon-card${isOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="w-head"
                      aria-expanded={isOpen}
                      onClick={() => toggleCard(item.id)}
                    >
                      <span className="w-icon-box">
                        <WeaponIcon kind={item.icon} />
                      </span>
                      <span className="w-meta">
                        <span className="w-cat-row">
                          <span className="w-cat">{item.category}</span>
                          <span className="w-state-stamp">
                            {isEquipped ? 'В ВЫКЛАДКЕ' : 'В СХРОНЕ'}
                          </span>
                        </span>
                        <span className="w-name">{item.name}</span>
                        <span className="w-sub">{item.sub}</span>
                      </span>
                      <svg className="w-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </button>

                    <div className="w-quick-specs">
                      {item.specs.map(sp => (
                        <div className="wqs-cell" key={sp.k}>
                          <span className="wqs-k">{sp.k}</span>
                          <span className="wqs-v">{sp.v}</span>
                        </div>
                      ))}
                    </div>

                    <div className="w-body">
                      <div className="w-body-overflow">
                        <div className="w-body-inner">
                          <div className="w-hr" />
                          {item.stats.map(st => (
                            <div className="stat-row" key={st.label}>
                              <div className="stat-lbl">
                                <span>{st.label}</span>
                                <span className="stat-val">{st.val}%</span>
                              </div>
                              <SegmentedBar value={st.val} tone={st.tone === 'cyan' ? 'bone' : st.tone} compact />
                            </div>
                          ))}
                          <p className="w-note">{item.note}</p>
                          <div className="w-stamp">
                            <span>{item.stampLeft}</span>
                            <span>{item.stampRight}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </ChamferBox>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
