import { useCallback, useEffect, useRef, useState } from 'react';
import mambaSigil from '../../assets/mamba-sigil.jpeg';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from './ChamferBox.jsx';
import KarTaBeskar from './KarTaBeskar.jsx';
import MandoaGlyphs from './MandoaGlyphs.jsx';
import SegmentedBar from './SegmentedBar.jsx';

const HAS_INTRO_VIDEO = typeof __HAS_INTRO_VIDEO__ !== 'undefined' && __HAS_INTRO_VIDEO__;
const HAS_TELEMETRY_VIDEO = typeof __HAS_TELEMETRY_VIDEO__ !== 'undefined' && __HAS_TELEMETRY_VIDEO__;

function TelemetryBgVideo() {
  const bgVideoRef = useRef(null);
  const [failed, setFailed] = useState(false);

  if (!HAS_TELEMETRY_VIDEO || failed) return null;

  return (
    <video
      ref={bgVideoRef}
      className="boot-telemetry-video"
      src={`${import.meta.env.BASE_URL}media/telemetry-bg.mp4`}
      autoPlay
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onTimeUpdate={e => {
        const v = e.currentTarget;
        // Source clip ends with ~9s of pure black after 58.2s; loop cleanly before fadeout
        if (v.currentTime >= 58.2) {
          v.currentTime = 0;
          if (v.paused) v.play().catch(() => {});
        }
      }}
      onEnded={e => {
        const v = e.currentTarget;
        v.currentTime = 0;
        v.play().catch(() => {});
      }}
      onError={() => setFailed(true)}
    />
  );
}

const CONSOLE_STEPS = [
  { delay: 0, pct: 14, text: '> ПОДАЧА ПИТАНИЯ НА ЯДРО ДАТАПАДА · HWK-290...', status: '[ OK ]', tone: 'ok' },
  { delay: 700, pct: 32, text: '> КАЛИБРОВКА ОПТИКИ Т-ВИЗОРА BUY’CE «КОДАШИ»...', status: '[ 16× · ИК ]', tone: 'bone' },
  { delay: 1450, pct: 54, text: '> СВЕРКА КЛЮЧА ДОПУСКА: VK-1609-RIM...', status: '[ ИББ · ВНЕШТАТ ]', tone: 'bone' },
  { delay: 2250, pct: 74, text: '> СИНХРОНИЗАЦИЯ ПРАВОГО НАРУЧА И БАЛЛИСТИКИ DLT-20A...', status: '[ КАНАЛ ЧИСТ ]', tone: 'ok' },
  { delay: 3100, pct: 90, text: '> ПРОВЕРКА ИЗОЛЯЦИИ СКРЫТОГО КОНТУРА...', status: '[ БЛОК АКТИВЕН ]', tone: 'bone' },
  { delay: 3900, pct: 100, text: '> ВИЗОР ГОТОВ. ОЖИДАНИЕ РУЧНОЙ РАЗБЛОКИРОВКИ.', status: '[ ГОТОВ ]', tone: 'ok' }
];

function VisorReticleBg() {
  return (
    <svg className="boot-visor-bg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {/* Outer visor viewport frame with side angled wings (_refs/Visor.png) */}
      <polygon
        points="140,120 420,40 780,40 1060,120 1140,350 1060,580 780,660 420,660 140,580 60,350"
        fill="none"
        stroke="#ece9df"
        strokeWidth="1.4"
      />
      <polyline points="26,220 82,220 44,350 82,480 26,480" fill="none" stroke="#8e8a80" strokeWidth="1.2" />
      <polyline points="1174,220 1118,220 1156,350 1118,480 1174,480" fill="none" stroke="#8e8a80" strokeWidth="1.2" />
      {/* Corner hash ticks */}
      <path d="M 155,105 L 185,88 M 1045,105 L 1015,88 M 155,595 L 185,612 M 1045,595 L 1015,612" stroke="#ece9df" strokeWidth="1.2" opacity="0.65" />
      {/* Left vertical rangefinder rail (0–200) */}
      <line x1="120" y1="160" x2="120" y2="540" stroke="#8e8a80" strokeWidth="1" strokeDasharray="6 14" />
      <path
        d="M 110,160 L 128,160 M 114,236 L 124,236 M 114,312 L 124,312 M 110,350 L 130,350 M 114,388 L 124,388 M 114,464 L 124,464 M 110,540 L 128,540"
        stroke="#c4c0b5"
        strokeWidth="1.1"
      />
      <polygon points="100,350 108,345 108,355" fill="#4ec5e6" opacity="0.85" />
      {/* Right vertical rangefinder rail (0–200) */}
      <line x1="1080" y1="160" x2="1080" y2="540" stroke="#8e8a80" strokeWidth="1" strokeDasharray="6 14" />
      <path
        d="M 1072,160 L 1090,160 M 1076,236 L 1086,236 M 1076,312 L 1086,312 M 1070,350 L 1090,350 M 1076,388 L 1086,388 M 1076,464 L 1086,464 M 1072,540 L 1090,540"
        stroke="#c4c0b5"
        strokeWidth="1.1"
      />
      <polygon points="1100,350 1092,345 1092,355" fill="#ece9df" opacity="0.7" />
      <text x="1062" y="152" fill="#8e8a80" fontSize="10" fontFamily="monospace">200</text>
      <text x="1068" y="556" fill="#8e8a80" fontSize="10" fontFamily="monospace">000</text>
      {/* Right circular target reticle with 3 inward spokes */}
      <circle cx="960" cy="350" r="46" fill="none" stroke="#4ec5e6" strokeWidth="1.2" />
      <circle cx="960" cy="350" r="18" fill="none" stroke="#4ec5e6" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.8" />
      <line x1="960" y1="304" x2="960" y2="326" stroke="#4ec5e6" strokeWidth="1.2" />
      <line x1="920" y1="373" x2="939" y2="362" stroke="#4ec5e6" strokeWidth="1.2" />
      <line x1="1000" y1="373" x2="981" y2="362" stroke="#4ec5e6" strokeWidth="1.2" />
      <circle cx="960" cy="350" r="2.5" fill="#4ec5e6" />
      {/* 3 calibration dots (● • ·) */}
      <circle cx="582" cy="634" r="4.2" fill="#ece9df" opacity="0.85" />
      <circle cx="600" cy="634" r="3" fill="#c4c0b5" opacity="0.7" />
      <circle cx="615" cy="634" r="1.9" fill="#8e8a80" opacity="0.6" />
    </svg>
  );
}

export default function BootScreen({ open, isReboot = false, onUnlock }) {
  const [phase, setPhase] = useState('gate'); // 'gate' | 'cinema' | 'console'
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoMuted, setVideoMuted] = useState(false);
  const [flashBurst, setFlashBurst] = useState(false);

  const [visibleLines, setVisibleLines] = useState(1);
  const [progress, setProgress] = useState(14);
  const [consoleReady, setConsoleReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [clock, setClock] = useState('16:00:00');

  const videoRef = useRef(null);
  const cinemaDoneRef = useRef(false);
  const unlockGuardRef = useRef(false);

  const canPlayIntro = HAS_INTRO_VIDEO && !videoFailed;

  // Lock page vertical scroll while BootScreen overlay is open
  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [open]);

  // Initialize starting phase whenever BootScreen opens
  useEffect(() => {
    if (!open) return;
    unlockGuardRef.current = false;
    cinemaDoneRef.current = false;
    setExiting(false);
    setFlashBurst(false);
    setVisibleLines(1);
    setProgress(14);
    setConsoleReady(false);

    if (canPlayIntro) {
      setPhase(isReboot ? 'cinema' : 'gate');
    } else {
      setPhase('console');
    }
  }, [open, isReboot, canPlayIntro]);

  // Phase 0 -> Phase 1 (user gesture unlocks browser audio)
  const startCinemaPhase = useCallback(() => {
    if (phase !== 'gate') return;
    audioEngine.ensureCtx();
    audioEngine.click();
    cinemaDoneRef.current = false;
    setVideoMuted(false);
    setPhase(canPlayIntro ? 'cinema' : 'console');
  }, [phase, canPlayIntro]);

  // Phase 1 -> Phase 2 (never directly into the app)
  const finishCinemaToConsole = useCallback((withFlash = false) => {
    if (cinemaDoneRef.current) return;
    cinemaDoneRef.current = true;
    const video = videoRef.current;

    if (withFlash) {
      setFlashBurst(true);
      setTimeout(() => {
        if (video) video.pause();
        setFlashBurst(false);
        setPhase('console');
      }, 320);
    } else {
      if (video) video.pause();
      audioEngine.click();
      setPhase('console');
    }
  }, []);

  // Phase 2 -> Unlock Dataplate
  const handleConsoleUnlock = useCallback(() => {
    if (phase !== 'console' || !consoleReady || unlockGuardRef.current) return;
    unlockGuardRef.current = true;
    setExiting(true);
    audioEngine.bootUnlock();
    setTimeout(() => {
      onUnlock();
    }, 240);
  }, [phase, consoleReady, onUnlock]);

  // Phase 1 video playback effect
  useEffect(() => {
    if (!open || phase !== 'cinema') return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    cinemaDoneRef.current = false;
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;

    video
      .play()
      .then(() => {
        setVideoMuted(false);
      })
      .catch(() => {
        // Fallback only if browser policy still blocks unmuted play (e.g. cold automated run)
        video.muted = true;
        setVideoMuted(true);
        video.play().catch(() => {
          setVideoFailed(true);
          setPhase('console');
        });
      });

    return () => {
      video.pause();
    };
  }, [open, phase]);

  // Phase 2 sequential ~4s calibration timers
  useEffect(() => {
    if (!open || phase !== 'console') return undefined;
    setVisibleLines(1);
    setProgress(CONSOLE_STEPS[0].pct);
    setConsoleReady(false);

    const timers = CONSOLE_STEPS.slice(1).map((step, idx) =>
      setTimeout(() => {
        setVisibleLines(idx + 2);
        setProgress(step.pct);
        if (step.pct >= 100) {
          setConsoleReady(true);
          audioEngine.ping(4);
        } else {
          audioEngine.ping(idx);
        }
      }, step.delay)
    );

    const startedAt = Date.now();
    const clockTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - startedAt) / 1000);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      setClock(`16:${mm}:${ss}`);
    }, 250);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(clockTimer);
    };
  }, [open, phase]);

  // Strict per-phase keyboard capture rules
  useEffect(() => {
    if (!open) return undefined;

    const onKeyCapture = event => {
      const isSpace = event.key === ' ' || event.code === 'Space';
      const isEnter = event.key === 'Enter';

      if (phase === 'gate') {
        if (isSpace) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (isEnter) {
          event.preventDefault();
          event.stopPropagation();
          startCinemaPhase();
        }
        return;
      }

      if (phase === 'cinema') {
        if (isSpace) {
          event.preventDefault();
          event.stopPropagation();
          finishCinemaToConsole(false);
        } else if (isEnter || event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
        }
        return;
      }

      if (phase === 'console') {
        // Space is strictly disabled in Phase 2 (even if button has focus)
        if (isSpace) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (isEnter) {
          event.preventDefault();
          event.stopPropagation();
          if (consoleReady) {
            handleConsoleUnlock();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyCapture, true);
    return () => window.removeEventListener('keydown', onKeyCapture, true);
  }, [open, phase, consoleReady, startCinemaPhase, finishCinemaToConsole, handleConsoleUnlock]);

  const toggleIntroMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !videoMuted;
    video.muted = nextMuted;
    setVideoMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  if (!open) return null;

  /* ── PHASE 0: AUDIO GATE / SIGNAL INTERCEPT ── */
  if (phase === 'gate') {
    return (
      <div
        className="boot-overlay is-gate"
        role="dialog"
        aria-modal="true"
        aria-label="Инициализация тактического датапада Вексиса Кир’ана"
      >
        <TelemetryBgVideo />
        <div className="boot-telemetry-vignette" aria-hidden="true" />
        <VisorReticleBg />

        <div className="boot-sigil-frame">
          <div className="boot-reticle" aria-hidden="true" />
          <div className="boot-sigil-clip">
            <img className="mamba-sigil" src={mambaSigil} alt="Сигил гадюки Кодаши" />
          </div>
        </div>

        <ChamferBox size="lg" variant="bone" className="boot-gate-shell" innerClassName="boot-gate-panel">
          <div className="boot-gate-meta">
            <span className="class-sq" aria-hidden="true" />
            <KarTaBeskar size={13} />
            <MandoaGlyphs text="BUYCE" height={12} />
          </div>

          <div className="boot-gate-eyebrow">
            ВХОДЯЩИЙ КОНТУР // HWK-290 · 16:9 GrS
          </div>

          <div className="boot-gate-sub">
            АКТИВАЦИЯ АУДИОКАНАЛА И ЗАПУСК ТЕРМИНАЛА БРОНИ BESKAR’GAM
          </div>

          <div className="boot-actions">
            <TacButton active onClick={startCinemaPhase}>
              [ ▸ ИНИЦИИРОВАТЬ ДАТАПАД ]
            </TacButton>
          </div>
        </ChamferBox>

        <div className="boot-skip-hint">
          НАЖМИТЕ КНОПКУ ИЛИ ENTER ДЛЯ ЗАПУСКА ИНТРО СО ЗВУКОМ
        </div>
      </div>
    );
  }

  /* ── PHASE 1: CINEMATIC INTRO VIDEO (NO BACKGROUND CLICK-TO-SKIP) ── */
  if (phase === 'cinema') {
    return (
      <div
        className={`boot-overlay is-cinema${flashBurst ? ' is-flash' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Кинематографический запуск тактического датапада"
      >
        <video
          ref={videoRef}
          className="boot-intro-video"
          src={`${import.meta.env.BASE_URL}media/intro.mp4`}
          playsInline
          preload="auto"
          muted={videoMuted}
          onEnded={() => finishCinemaToConsole(true)}
          onError={() => {
            setVideoFailed(true);
            setPhase('console');
          }}
        />

        <div className="boot-intro-vignette" aria-hidden="true" />
        <div className="boot-intro-flash" aria-hidden="true" />

        <div className="boot-intro-hud-top">
          <div className="boot-intro-tag">
            <span className="class-sq" aria-hidden="true" />
            <KarTaBeskar size={11} />
            <span>HWK-290 // OUTER-RIM · 16:9 GrS</span>
            <MandoaGlyphs text="KODASHI" height={10} />
          </div>
          <div className="boot-intro-tag is-dim">
            <span>СИНХРОНИЗАЦИЯ НАРУЧА</span>
          </div>
        </div>

        <div className="boot-intro-hud-bottom">
          <div className="boot-intro-controls">
            <button
              type="button"
              className={`boot-intro-btn${videoMuted ? ' is-pulse' : ''}`}
              onClick={toggleIntroMute}
            >
              {videoMuted ? '[ ЗВУК: ВЫКЛ · ВКЛЮЧИТЬ ]' : '[ ЗВУК: ВКЛ ]'}
            </button>

            <button
              type="button"
              className="boot-intro-btn is-skip"
              onClick={() => finishCinemaToConsole(false)}
            >
              [ ПРОПУСТИТЬ · SPACE ]
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── PHASE 2: CALIBRATION CONSOLE (STRICT BUTTON / ENTER ONLY) ── */
  return (
    <div
      className={`boot-overlay${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Калибровка Т-визора и разблокировка датапада"
    >
      <TelemetryBgVideo />
      <div className="boot-telemetry-vignette" aria-hidden="true" />
      <VisorReticleBg />

      <div className="boot-sigil-frame">
        <div className="boot-reticle" aria-hidden="true" />
        <div className="boot-sigil-clip">
          <img className="mamba-sigil" src={mambaSigil} alt="Сигил гадюки Кодаши" />
        </div>
      </div>

      <ChamferBox size="lg" variant="bone" className="boot-console-shell" innerClassName="boot-console">
        <div className="boot-header">
          <span className="boot-header-left">
            <span className="class-sq" aria-hidden="true" />
            <KarTaBeskar size={12} />
            <span>ДАТАПАД · ВЕКСИС КИР’АН · 16:9 GrS</span>
            <MandoaGlyphs text="BUYCE" height={11} />
          </span>
          <span className="boot-timer">{clock}</span>
        </div>

        <div className="boot-logs">
          {CONSOLE_STEPS.slice(0, visibleLines).map(item => (
            <div className="boot-log-line" key={item.text}>
              <span>{item.text}</span>
              <span className={`boot-log-status${item.tone === 'bone' ? ' is-bone' : ''}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="boot-progress-wrap">
          <div className="boot-progress-lbl">
            <span>КАЛИБРОВКА Т-ВИЗОРА И КОНТУРОВ</span>
            <span>{progress}%</span>
          </div>
          <SegmentedBar value={progress} tone="bone" segments={20} />
        </div>

        <div className="boot-actions">
          <TacButton
            active={consoleReady}
            disabled={!consoleReady}
            onClick={handleConsoleUnlock}
          >
            {consoleReady
              ? '[ СНЯТЬ БЛОКИРОВКУ / АКТИВИРОВАТЬ ВИЗОР ]'
              : '[ ИДЁТ КАЛИБРОВКА СИСТЕМ... ]'}
          </TacButton>
        </div>
      </ChamferBox>

      <div className="boot-skip-hint">
        {consoleReady
          ? 'НАЖМИТЕ ENTER ИЛИ КНОПКУ АКТИВАЦИИ ДЛЯ ВХОДА'
          : 'ОЖИДАЙТЕ ЗАВЕРШЕНИЯ КАЛИБРОВКИ (~4 СЕК)'}
      </div>
    </div>
  );
}
