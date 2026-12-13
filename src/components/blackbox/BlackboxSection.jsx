import { useEffect, useRef, useState } from 'react';
import { BLACKBOX_FILES, PLAN_B_ASSETS } from '../../data/blackbox.js';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from '../layout/ChamferBox.jsx';
import KarTaBeskar from '../layout/KarTaBeskar.jsx';
import MandoaGlyphs from '../layout/MandoaGlyphs.jsx';
import SegmentedBar from '../layout/SegmentedBar.jsx';

const BREACH_STREAM_LINES = [
  { delay: 0, text: 'Microsoft BeskarOS [Версия 19.BBY.0773]', tone: 'dim' },
  { delay: 140, text: '(c) Контур правого наруча. Изолированная оболочка OFF-LEDGER.', tone: 'dim' },
  { delay: 320, text: 'C:\\VAMBRACE\\AUTH> bypass.exe --target=BLK_BOX_SECTOR --silent', tone: 'cmd' },
  { delay: 560, text: '[!] ВНИМАНИЕ: ОБНАРУЖЕН МОНИТОРИНГ ИББ (СЕКТОРНЫЙ ПЕРЕХВАТЧИК v4.2)', tone: 'alert' },
  { delay: 820, text: '[*] Монтирование скрытого тома \\\\.\\VAMBRACE_R\\OFF_LEDGER...', tone: 'ok' },
  { delay: 1080, text: '[*] Инъекция фантомного PID 0x19BB -> подмена вектора таблицы маршрутизации', tone: 'text' },
  { delay: 1340, text: '    0x7FF0A140  [OK]   ISB_HOOK_GUARD       -> НЕЙТРАЛИЗОВАН', tone: 'text' },
  { delay: 1580, text: '    0x7FF0A188  [OK]   TELEMETRY_MIRROR     -> ЗАГЛУШКА', tone: 'text' },
  { delay: 1840, text: '    0x7FF0A1C2  [OK]   CIPHER_RING_07       -> СМЕЩЕНИЕ КЛЮЧА', tone: 'text' },
  { delay: 2100, text: '[*] Подбор сигнатур владельца по кэшу баллистики 773...', tone: 'text' },
  { delay: 2380, text: '    HASH_MATCH: 8A-E4-19-BB-773 ... OK', tone: 'ok' },
  { delay: 2660, text: '[*] Изоляция локального буфера памяти... Запись дампов в /dev/null', tone: 'text' },
  { delay: 2940, text: '[*] Расчистка секторной маскировки [ПЛАН Б]...', tone: 'text' },
  { delay: 3240, text: '[!] АППАРАТНЫЙ БАРЬЕР ВТОРОГО КОНТУРА НЕ СНЯТ ПРОГРАММНО.', tone: 'alert' },
  { delay: 3560, text: '[+] ПЕРЕХВАТ ЯДРА ЗАВЕРШЁН. ТРЕБУЕТСЯ ЛИЧНЫЙ КЛЮЧ ДОСТУПА ВЛАДЕЛЬЦА.', tone: 'bone' },
  { delay: 3860, text: '[!] ВНИМАНИЕ: ПОСЛЕ 3 НЕВЕРНЫХ ПОПЫТОК РАЗДЕЛ БУДЕТ БЕЗВОЗВРАТНО СТЁРТ.', tone: 'alert' }
];

const SCRAMBLE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/';
const CORRUPT_CHARS = '░▒▓█#?/%$*';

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
    for (let col = 0; col < 52; col++) {
      line += SCRAMBLE_ALPHABET[Math.floor(Math.random() * SCRAMBLE_ALPHABET.length)];
    }
    out += `${line}\n`;
  }
  return out;
}

function CmdBreachGate({ blackboxAuth, onAuthSuccess, onAuthWiped }) {
  const [lines, setLines] = useState([]);
  const [phase, setPhase] = useState(blackboxAuth === 'wiped' ? 'erased' : 'streaming'); // 'streaming' | 'prompt' | 'granted' | 'wiping' | 'erased'
  const [password, setPassword] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [busy, setBusy] = useState(false);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  // Sync if wiped from outside or rebooted back to breaching
  useEffect(() => {
    if (blackboxAuth === 'wiped' && phase !== 'wiping' && phase !== 'erased') {
      setPhase('erased');
    }
  }, [blackboxAuth, phase]);

  // Phase 1: ~4-second breach line stream
  useEffect(() => {
    if (phase !== 'streaming') return undefined;
    setLines([]);
    const timers = BREACH_STREAM_LINES.map((entry, idx) =>
      setTimeout(() => {
        setLines(prev => [...prev, { id: `b-${idx}`, text: entry.text, tone: entry.tone }]);
        if (idx % 2 === 0) audioEngine.cmdTick();
      }, entry.delay)
    );

    const doneTimer = setTimeout(() => {
      setPhase('prompt');
      audioEngine.ping(2);
    }, 4020);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  // Auto-scroll CMD body & focus prompt
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
    if (phase === 'prompt' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [lines, phase, password]);

  // Atmospheric progressive text-wipe animation after 3rd failed attempt
  useEffect(() => {
    if (phase !== 'wiping') return undefined;

    const timer = setInterval(() => {
      setLines(prev => {
        if (prev.length === 0) {
          clearInterval(timer);
          setPhase('erased');
          return prev;
        }
        // Corrupt & shrink last few lines progressively, then drop empty ones
        const next = prev
          .map((item, idx) => {
            if (idx < prev.length - 4) return item;
            const len = item.text.length;
            if (len <= 6) return null;
            const cut = Math.max(0, len - Math.ceil(len * 0.34));
            const tail = len > 10 ? CORRUPT_CHARS[Math.floor(Math.random() * CORRUPT_CHARS.length)] : '';
            return { ...item, text: item.text.slice(0, cut) + tail, tone: 'alert' };
          })
          .filter(Boolean);

        if (next.length === prev.length && next.length > 0) {
          next.pop();
        }
        if (next.length === 0) {
          clearInterval(timer);
          setTimeout(() => setPhase('erased'), 220);
        }
        return next;
      });
    }, 85);

    return () => clearInterval(timer);
  }, [phase]);

  const handleSubmit = event => {
    event.preventDefault();
    if (phase !== 'prompt' || busy) return;
    const raw = password;
    const clean = raw.trim().toUpperCase();

    const echoLine = {
      id: `echo-${Date.now()}`,
      text: `C:\\OFF_LEDGER\\AUTH> ${raw ? '*'.repeat(raw.length) : '<ПУСТО>'}`,
      tone: 'cmd'
    };

    if (clean === 'CIN-VHE') {
      setBusy(true);
      setPassword('');
      audioEngine.decrypt(true);
      setLines(prev => [
        ...prev,
        echoLine,
        { id: `ok-1-${Date.now()}`, text: '> КЛЮЧ ПОДТВЕРЖДЁН [CIN-VHE]. СНЯТИЕ ИЗОЛЯЦИИ...', tone: 'ok' },
        { id: `ok-2-${Date.now()}`, text: '> ДОСТУП К ЧЁРНОМУ ЯЩИКУ РАЗРЕШЁН.', tone: 'bone' }
      ]);
      setPhase('granted');
      setTimeout(() => {
        onAuthSuccess();
      }, 720);
      return;
    }

    const nextAttempts = attemptsLeft - 1;
    setPassword('');
    setAttemptsLeft(nextAttempts);

    if (nextAttempts <= 0) {
      audioEngine.wipeSequence();
      onAuthWiped();
      setLines(prev => [
        ...prev,
        echoLine,
        { id: `err-f-${Date.now()}`, text: '> КРИТИЧЕСКАЯ ОШИБКА: 3 НЕВЕРНЫХ КЛЮЧА. ЗАПУСК СТИРАНИЯ СЕКТОРА...', tone: 'alert' }
      ]);
      setPhase('wiping');
      return;
    }

    audioEngine.alertPulse();
    setLines(prev => [
      ...prev,
      echoLine,
      {
        id: `err-${Date.now()}`,
        text: `> ОШИБКА ДОСТУПА: НЕВЕРНЫЙ КЛЮЧ. ОСТАЛОСЬ ПОПЫТОК: ${nextAttempts}`,
        tone: 'alert'
      }
    ]);
  };

  return (
    <div
      className={`cmd-window${phase === 'erased' ? ' is-erased' : ''}`}
      onClick={() => {
        if (phase === 'prompt' && inputRef.current) inputRef.current.focus();
      }}
    >
      <div className="cmd-titlebar">
        <span className="cmd-title-left">
          <span className="cmd-exe-badge" aria-hidden="true">C:\</span>
          <span>C:\VAMBRACE\OFF_LEDGER\AUTH_BYPASS.EXE</span>
        </span>
        <span className="cmd-win-btns" aria-hidden="true">
          <span>_</span>
          <span>□</span>
          <span>×</span>
        </span>
      </div>

      <div className="cmd-body" ref={bodyRef}>
        {phase === 'erased' ? (
          <div className="cmd-erased-screen" role="alert">
            <div className="cmd-erased-title">ДАННЫЕ СТЕРТЫ</div>
            <div className="cmd-erased-sub">
              КОНТУР ЧЁРНОГО ЯЩИКА ОБНУЛЁН ПОСЛЕ 3 НЕВЕРНЫХ ПОПЫТОК · ТРЕБУЕТСЯ РЕБУТ СИСТЕМЫ
            </div>
          </div>
        ) : (
          <>
            {lines.map(item => (
              <div key={item.id} className={`cmd-line is-${item.tone}`}>
                {item.text}
              </div>
            ))}

            {phase === 'streaming' && (
              <div className="cmd-line is-cmd">
                <span className="cmd-cursor">█</span>
              </div>
            )}

            {phase === 'prompt' && (
              <form className="cmd-prompt-form" onSubmit={handleSubmit}>
                <div className="cmd-attempts-note">
                  ВВЕДИТЕ КЛЮЧ ДОСТУПА (ОСТАЛОСЬ ПОПЫТОК: {attemptsLeft}/3):
                </div>
                <label className="cmd-prompt-line" htmlFor="cmd-auth-input">
                  <span className="cmd-prompt-prefix">C:\OFF_LEDGER\AUTH&gt;</span>
                  <span className="cmd-input-mirror">
                    <span className="cmd-typed-val">{password}</span>
                    <span className="cmd-cursor" aria-hidden="true">█</span>
                  </span>
                  <input
                    ref={inputRef}
                    id="cmd-auth-input"
                    type="text"
                    className="cmd-hidden-input"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    aria-label="Ключ доступа к Чёрному ящику"
                  />
                </label>
                <div className="cmd-submit-row">
                  <button type="submit" className="cmd-enter-btn">
                    [ ENTER · ПОДТВЕРДИТЬ КЛЮЧ ]
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function BlackboxSection({
  blackboxAuth,
  onAuthSuccess,
  onAuthWiped,
  decryptedIds,
  onToggleDecrypt
}) {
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

  const isUnlocked = blackboxAuth === 'unlocked';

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
              <span>
                {blackboxAuth === 'wiped'
                  ? 'КОНТУР СТЁРТ'
                  : isUnlocked
                    ? `ОТКРЫТО ФАЙЛОВ: ${decryptedCount}/${totalCount}`
                    : 'ДОСТУП ЗАБЛОКИРОВАН'}
              </span>
            </div>
          </ChamferBox>
        </div>
      </div>

      {!isUnlocked ? (
        <CmdBreachGate
          blackboxAuth={blackboxAuth}
          onAuthSuccess={onAuthSuccess}
          onAuthWiped={onAuthWiped}
        />
      ) : (
        <>
          <div className="planb-meter">
            <div className="planb-head">
              <span>
                ГОТОВНОСТЬ АВТОНОМНОГО ВЫХОДА («ПЛАН Б»): <strong>{planBReadiness}%</strong>
              </span>
              <span className="micro-stamp">
                СИНХРОНИЗАЦИЯ С ПРОФИЛЕМ «СТРАТЕГ» АКТИВНА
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
                  <div className="bb-prose-col">
                    {current.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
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
                  СЛОТ 0{selectedIdx + 1} / 0{totalCount} · ВЛИЯЕТ НА КОНТУР ПРОФИЛЯ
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
