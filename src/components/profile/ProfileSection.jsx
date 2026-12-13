import { CURRENT_RP_STATUS, PROFILE_PASSPORT } from '../../data/profile.js';
import { ChamferBox } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import ArmorSchematic from './ArmorSchematic.jsx';
import CognitiveMonitor from './CognitiveMonitor.jsx';
import PortraitFeed from './PortraitFeed.jsx';
import SpectralDiag from './SpectralDiag.jsx';

export default function ProfileSection({ active, decryptedCount, totalBlackbox }) {
  return (
    <section aria-labelledby="profile-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>{PROFILE_PASSPORT.eyebrow}</span>
          <span className="pg-eyebrow-right">
            <MandoaGlyphs text="BESKAR" height={11} />
            <span>///</span>
            <span>{PROFILE_PASSPORT.sectorStamp}</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="profile-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>{PROFILE_PASSPORT.title}</span>
          </h1>
          <ChamferBox size="sm" variant="bone" className="status-badge-shell">
            <div className="status-badge">
              <span className="class-sq" aria-hidden="true" />
              <span>{PROFILE_PASSPORT.badgeText}</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      <div className="profile-grid">
        {/* 1. LEFT COLUMN: VISOR OCULAR PORTRAIT + RP STATUS + SPECTRAL DIAG */}
        <div className="left-col">
          <PortraitFeed active={active} />

          <div className="tech-panel status-card">
            <div className="card-head">
              <span>ПОЛЕВОЙ СТАТУС КОНТУРА</span>
              <span className="class-sq is-ok" aria-hidden="true" />
            </div>
            <div className="kv-list">
              {CURRENT_RP_STATUS.map(row => (
                <div className="kv-row" key={row.key}>
                  <span className="kv-k">{row.key}</span>
                  <span className={`kv-v is-${row.tone}`}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <SpectralDiag active={active} />
        </div>

        {/* 2. CENTER COLUMN: PASSPORT + COGNITIVE VISOR MONITOR */}
        <div className="center-col">
          <div className="tech-panel passport-panel">
            <div className="card-head">
              <span>ПАСПОРТ КОНТРАКТОРА /// КОПИЯ ИББ</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <MandoaGlyphs text="VEKSIS" height={10} />
                <span className="micro-stamp">ID: VK-1609-RIM</span>
              </span>
            </div>

            <div className="passport-top-grid">
              {PROFILE_PASSPORT.identity.map(item => (
                <div className="data-cell" key={item.label}>
                  <span className="data-lbl">{item.label}</span>
                  <div className="data-val is-hero">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="passport-grid">
              {PROFILE_PASSPORT.details.map(item => (
                <div className="data-cell" key={item.label}>
                  <span className="data-lbl">{item.label}</span>
                  <div className="data-val">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="data-cell">
              <span className="data-lbl">БАЗОВЫЙ ПРИНЦИП</span>
              <div className="data-val is-principle">{PROFILE_PASSPORT.principle}</div>
            </div>
          </div>

          <CognitiveMonitor
            active={active}
            decryptedCount={decryptedCount}
            totalBlackbox={totalBlackbox}
          />
        </div>

        {/* 3. RIGHT COLUMN: BESKAR'GAM SCHEMATIC + NODE INSPECTOR */}
        <div className="right-col">
          <ArmorSchematic />
        </div>
      </div>
    </section>
  );
}
