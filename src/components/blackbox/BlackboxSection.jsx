import { useEffect, useRef, useState } from 'react';
import { BLACKBOX_FILES, PLAN_B_ASSETS } from '../../data/blackbox.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SectionLoader from '../layout/SectionLoader.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';

const BLACKBOX_LOADER_LOGS = [
  { text: '> ВХОД В ИЗОЛИРОВАННЫЙ КОНТУР ПРАВОГО НАРУЧА...', status: '[ СКРЫТО ]' },
  { text: '> ПОДБОР НЕЗАВИСИМОГО КЛЮЧА OFF-LEDGER...', status: '[ СОВПАДЕНИЕ ]' },
  { text: '> МАСКИРОВКА ТРАНЗАКЦИЙ ОТ СЕКТОРНОГО МОНИТОРИНГА ИББ...', status: '[ БЕЗ СЛЕДА ]' },
  { text: '> РАСПАКОВКА АВАРИЙНЫХ КАТАЛОГОВ «ПЛАНА Б»...', status: '[ 5 СЛОТОВ ]' },
  { text: '> ДОСТУП К ЧЁРНОМУ ЯЩИКУ РАЗРЕШЁН.', status: '[ ОТКРЫТО ]', tone: 'ok' }
];

const SCRAMBLE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/';

function makeCipherPreview(title, code) {
  const seed = `${code}::${title}::VK-19BBY-PLAN-B`;
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += `${seed.split('').reverse().join('')} // 0x${((i + 3) * 471).toString(16).toUpperCase()} :: BLOCK_${i + 1}\n`;
  }
  return out;
}

function makeScrambleFrame(code) {
  let out = `> ОБРАБОТКА КЛЮЧА ${code}...\n`;
  for (let row = 0; row < 4; row++) {
    let line = '';
    for (let col = 0; col < 44; col++) {
      line += SCRAMBLE_ALPHABET[Math.floor(Math.random() * SCRAMBLE_ALPHABET.length)];
    }
    out += `${line}\n`;
  }
  return out;
}

export default function BlackboxSection({ isLoaded, onLoaded, decryptedIds, onToggleDecrypt }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [scrambling, setScrambling] = useState(false);
  const [scrambleText, setScrambleText] = useState('');
  const scramblingRef = useRef(false);

  const current = BLACKBOX_FILES[selectedIdx];
  const isDecrypted = decryptedIds.has(current.id);

  const decryptedCount = decryptedIds.size;
  const totalCount = BLACKBOX_FILES.length;
  const planBReadiness = 68 + decryptedCount * 6;

  useEffect(() => {
    return () => {
      scramblingRef.current = false;
    };
  }, []);

  const selectFile = idx => {
    if (scramblingRef.current) return;
    audioEngine.click();
    setSelectedIdx(idx);
  };

  const handleToggle = () => {
    if (scramblingRef.current) return;
    scramblingRef.current = true;
    setScrambling(true);
    audioEngine.decrypt(!isDecrypted);

    const targetId = current.id;
    const code = current.code;
    setScrambleText(makeScrambleFrame(code));

    let tick = 0;
    const totalTicks = 12; // ~840ms uninterruptible scramble
    const timer = setInterval(() => {
      tick += 1;
      if (tick >= totalTicks) {
        clearInterval(timer);
        scramblingRef.current = false;
        setScrambling(false);
        onToggleDecrypt(targetId);
        return;
      }
      setScrambleText(makeScrambleFrame(code));
    }, 70);
  };

  return (
    <section aria-labelledby="blackbox-heading">
      <div className="pg-head">
        <div className="pg-eyebrow">
          <span>СКРЫТЫЙ КОНТУР ДАТАПАДА · ДОСТУП ТОЛЬКО ВЛАДЕЛЬЦУ</span>
          <span className="pg-eyebrow-right" style={{ color: 'var(--alert-bright)' }}>
            <MandoaGlyphs text="PLANB" height={11} />
            <span>///</span>
            <span>BLK-BOX // OFF-LEDGER</span>
          </span>
        </div>
        <div className="pg-title">
          <h1 id="blackbox-heading" style={{ fontSize: 'inherit', fontWeight: 'inherit', margin: 0, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <KarTaBeskar size={18} />
            <span>Чёрный ящик · План Б</span>
          </h1>
          <ChamferBox size="sm" variant="alert" className="status-badge-shell">
            <div className="status-badge is-alert">
              <span className="class-sq" aria-hidden="true" />
              <span>ОТКРЫТО ФАЙЛОВ: {decryptedCount}/{totalCount}</span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isLoaded ? (
        <SectionLoader
          title="ВЗЛОМ ИЗОЛИРОВАННОГО РАЗДЕЛА · ПЛАН Б"
          subtitle="OFF-LEDGER // СКРЫТЫЙ РЕЗЕРВ ВЕКСИСА КИР’АНА"
          mandoa="PLANB"
          logs={BLACKBOX_LOADER_LOGS}
          tone="alert"
          durationMs={2600}
          onComplete={onLoaded}
        />
      ) : (
        <>
          <div className="planb-meter">
            <div className="planb-head">
              <span>
                ГОТОВНОСТЬ АВТОНОМНОГО ВЫХОДА («ПЛАН Б»): <strong>{planBReadiness}%</strong>
              </span>
              <span className="micro-stamp">
                СИНХРОНИЗАЦИЯ С ПРОФИЛЕМ INTJ-T АКТИВНА
              </span>
            </div>

            <SegmentedBar value={Math.min(100, planBReadiness)} tone="bone" segments={24} />

            <div className="planb-assets">
              {PLAN_B_ASSETS.map(asset => (
                <div className={`planb-asset-cell${asset.ready ? ' is-ready' : ''}`} key={asset.id}>
                  <span>{asset.label}</span>
                  <span>{asset.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="blackbox-workspace">
            <div className="bb-list" role="tablist" aria-label="Зашифрованные файлы">
              {BLACKBOX_FILES.map((file, idx) => {
                const open = decryptedIds.has(file.id);
                const active = idx === selectedIdx;
                return (
                  <button
                    key={file.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    disabled={scrambling}
                    className={`bb-file-btn${active ? ' active' : ''}`}
                    onClick={() => selectFile(idx)}
                  >
                    <div className="bb-file-top">
                      <span className="bb-file-code">{file.code}</span>
                      <span className={`bb-file-state${open ? ' is-open' : ''}`}>
                        {open ? '[ ОТКРЫТ ]' : '[ ЗАШИФРОВАН ]'}
                      </span>
                    </div>
                    <div className="bb-file-title">{file.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="tech-panel bb-reader">
              <div className="bb-reader-head">
                <div>
                  <div className="modal-eyebrow">{current.code} · {current.rhythm}</div>
                  <h2 style={{ fontFamily: 'var(--font-condensed)', fontSize: '1.22rem', color: 'var(--bone)', textTransform: 'uppercase' }}>
                    {current.title}
                  </h2>
                </div>

                <TacButton
                  active={isDecrypted}
                  danger={!isDecrypted}
                  disabled={scrambling}
                  onClick={handleToggle}
                >
                  {scrambling
                    ? '[ ОБРАБОТКА... ]'
                    : isDecrypted
                      ? '[ ЗАШИФРОВАТЬ ]'
                      : '[ РАСШИФРОВАТЬ ]'}
                </TacButton>
              </div>

              <div className="bb-reader-body">
                {scrambling ? (
                  <pre className="bb-cipher-block" style={{ color: 'var(--bone)' }}>{scrambleText}</pre>
                ) : isDecrypted ? (
                  current.paragraphs.map((p, i) => <p key={i}>{p}</p>)
                ) : (
                  <>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--alert-bright)' }}>
                      &gt; ДОСТУП ЗАКРЫТ КЛЮЧОМ ПРАВОГО НАРУЧА. РАСШИФРУЙТЕ ФАЙЛ ДЛЯ ЧТЕНИЯ И ОБНОВЛЕНИЯ ТЕЛЕМЕТРИИ ПРОФИЛЯ.
                    </div>
                    <pre className="bb-cipher-block">{makeCipherPreview(current.title, current.code)}</pre>
                  </>
                )}
              </div>

              <div className="bb-reader-foot">
                <span className="micro-stamp">
                  СЛОТ 0{selectedIdx + 1} / 0{totalCount} · ВЛИЯЕТ НА Т-ФАКТОР ПРОФИЛЯ
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <TacButton disabled={scrambling || selectedIdx === 0} onClick={() => selectFile(selectedIdx - 1)}>
                    [ ◄ ПРЕД. ]
                  </TacButton>
                  <TacButton disabled={scrambling || selectedIdx === totalCount - 1} onClick={() => selectFile(selectedIdx + 1)}>
                    [ СЛЕД. ► ]
                  </TacButton>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
