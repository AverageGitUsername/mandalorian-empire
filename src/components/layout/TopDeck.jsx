import { useEffect, useRef, useState } from 'react';
import mambaSigil from '../../assets/mamba-sigil.jpeg';
import { TABS } from '../../data/navigation.js';
import { audioEngine } from '../../utils/audioEngine.js';
import KarTaBeskar from './KarTaBeskar.jsx';
import MandoaGlyphs from './MandoaGlyphs.jsx';

const AZIMUTH_TICKS = ['210°', '240°', 'W', '270°', '300°', '330°'];

export default function TopDeck({
  activeTab,
  blackboxAuth = 'locked',
  onSelectTab,
  onOpenHotkeys,
  onOpenFullSheet,
  onReboot
}) {
  const [audioState, setAudioState] = useState({
    muted: audioEngine.isMuted(),
    bgmVol: audioEngine.getBgmVolume()
  });
  const lastNonZeroVol = useRef(audioState.bgmVol > 0 ? audioState.bgmVol : 16);

  useEffect(() => {
    return audioEngine.subscribe(next => {
      setAudioState({ muted: next.muted, bgmVol: next.bgmVol });
    });
  }, []);

  const activeIdx = Math.max(0, TABS.findIndex(t => t.id === activeTab));
  const headingPct = 14 + activeIdx * 10.2; // subtle optical shift across compass bar

  const handleToggleSfx = () => {
    audioEngine.toggleMute();
  };

  const handleBgmSlide = event => {
    const val = Number(event.target.value);
    if (val > 0) lastNonZeroVol.current = val;
    audioEngine.setBgmVolume(val);
  };

  const handleBgmMute = () => {
    const next = audioState.bgmVol > 0 ? 0 : lastNonZeroVol.current || 16;
    audioEngine.setBgmVolume(next);
  };

  const isWiped = blackboxAuth === 'wiped';
  const isBreaching = blackboxAuth === 'breaching';

  return (
    <header
      className={`top-deck${isWiped ? ' is-lockdown' : ''}`}
      aria-label="Аппаратная дека датапада"
    >
      {/* ROW 1: IDENTITY + AZIMUTH COMPASS + HARDWARE MINI-TOGGLES */}
      <div className="deck-top-row">
        <div className="deck-identity">
          <div className="deck-sigil-slot">
            <img className="mamba-sigil" src={mambaSigil} alt="Сигил гадюки Кодаши" />
          </div>
          <div className="deck-id-meta">
            <div className="deck-callsign-line">
              <span className="class-sq" aria-hidden="true" />
              <span className="deck-callsign">ВЕКСИС КИР'АН</span>
              <KarTaBeskar size={13} className="deck-karta" />
              <MandoaGlyphs text="KODASHI" height={11} className="deck-mandoa" />
            </div>
            <div className="deck-subline">
              16:9 GrS /// ПОДРЯДЧИК ИББ · ID: VK-1609-RIM
            </div>
          </div>
        </div>

        {/* Center Rangefinder Azimuth Scale (Desktop > 980px) */}
        <div className="deck-azimuth" aria-hidden="true">
          <div className="azimuth-track">
            {AZIMUTH_TICKS.map(tick => (
              <span key={tick} className="azimuth-tick">
                {tick}
              </span>
            ))}
            <span className="azimuth-pointer" style={{ left: `${headingPct}%` }} />
          </div>
          <div className="azimuth-sub">
            OPTIC AZIMUTH · {(218 + activeIdx * 14)}° · LOCKED
          </div>
        </div>

        {/* Right Hardware Mini-Toggles */}
        <div className="deck-controls">
          <button
            type="button"
            className={`hw-toggle${audioState.muted ? ' is-muted' : ''}`}
            onClick={handleToggleSfx}
            title="Вкл/выкл звук интерфейса [M]"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor" />
              {audioState.muted ? (
                <path d="M11 5.5l3 5m0-5l-3 5" />
              ) : (
                <path d="M11 5.2a3.5 3.5 0 0 1 0 5.6" />
              )}
            </svg>
            <span>{audioState.muted ? 'SFX:ВЫКЛ' : 'SFX'}</span>
          </button>

          <div
            className={`hw-bgm${audioState.muted || audioState.bgmVol === 0 ? ' is-off' : ''}`}
            title="Фоновый эмбиент"
          >
            <button
              type="button"
              className="hw-bgm-btn"
              onClick={handleBgmMute}
              aria-label="Переключить фоновый эмбиент"
            >
              ФОН
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={audioState.bgmVol}
              onChange={handleBgmSlide}
              className="hw-bgm-slider"
              aria-label="Громкость фонового эмбиента"
              style={{ '--bgm-pct': `${audioState.bgmVol}%` }}
            />
            <span className="hw-bgm-val">
              {audioState.muted ? '0%' : `${audioState.bgmVol}%`}
            </span>
          </div>

          <button
            type="button"
            className="hw-toggle is-sheet-btn"
            onClick={() => {
              audioEngine.click();
              onOpenFullSheet();
            }}
            title="Полная анкета на одном листе (для проверки)"
            aria-label="Полная анкета на одном листе"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
              <path d="M3 2h7l3 3v9H3z" />
              <path d="M5.5 7.5h5M5.5 10h5M5.5 12h3.5" />
            </svg>
            <span className="hw-sheet-txt">АНКЕТА</span>
          </button>

          <button
            type="button"
            className="hw-toggle"
            onClick={() => {
              audioEngine.click();
              onOpenHotkeys();
            }}
            title="Горячие клавиши [?]"
            aria-label="Горячие клавиши"
          >
            <span>?</span>
          </button>

          <button
            type="button"
            className={`hw-toggle${isWiped ? ' is-reboot-alert' : ''}`}
            onClick={() => {
              audioEngine.click();
              onReboot();
            }}
            title={isWiped ? 'СИСТЕМА ЗАБЛОКИРОВАНА · ТРЕБУЕТСЯ РЕБУТ' : 'Повторить калибровку визора'}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" />
            </svg>
            <span className="hw-reboot-txt">РЕБУТ</span>
          </button>
        </div>
      </div>

      {/* ROW 2: 8 MECHANICAL LATCH KEYS */}
      <nav className="deck-keys-bar" aria-label="Разделы датапада">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          const isAccessError = tab.id === 'blackbox' && isBreaching;
          const isLockedDown = isWiped;
          return (
            <button
              key={tab.id}
              type="button"
              className={`deck-key${isActive ? ' active' : ''}${tab.isClassified ? ' is-classified' : ''}${isAccessError ? ' is-access-error' : ''}${isLockedDown ? ' is-lockdown-key' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              title={
                isLockedDown
                  ? 'КОНТУР СТЁРТ · ТРЕБУЕТСЯ РЕБУТ'
                  : isAccessError
                    ? 'ОШИБКА ДОСТУПА · ТРЕБУЕТСЯ АВТОРИЗАЦИЯ'
                    : tab.isClassified
                      ? 'СКРЫТЫЙ КОНТУР · НАВЕДИТЕ ДЛЯ РАСКРЫТИЯ'
                      : `${tab.label} [${tab.num}]`
              }
              onMouseEnter={() => audioEngine.hover()}
              onClick={() => onSelectTab(tab.id)}
            >
              <span className="dk-bar" aria-hidden="true" />
              <span className="dk-inner">
                {isActive && <KarTaBeskar size={10} className="dk-karta" />}
                {isAccessError ? (
                  <span className="dk-error-lbl">ОШИБКА ДОСТУПА</span>
                ) : tab.isClassified ? (
                  <>
                    <span className="dk-mask">{tab.deckLabel}</span>
                    <span className="dk-real">{tab.deckRealLabel}</span>
                  </>
                ) : (
                  <span>{tab.deckLabel}</span>
                )}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
