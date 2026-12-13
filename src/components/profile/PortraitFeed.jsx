import { useEffect, useRef, useState } from 'react';
import charImg from '../../assets/char.jpg';
import helmetImg from '../../assets/helmet.jpeg';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox } from '../layout/ChamferBox.jsx';

const HAS_VIDEO = typeof __HAS_PORTRAIT_VIDEO__ !== 'undefined' && __HAS_PORTRAIT_VIDEO__;

export default function PortraitFeed({ active }) {
  // Default to Helmet.jpeg when no .mp4 exists so Char.jpg is not duplicated next to ArmorSchematic
  const [viewMode, setViewMode] = useState(HAS_VIDEO ? 'char' : 'helmet');
  const [videoReady, setVideoReady] = useState(HAS_VIDEO);
  const [videoMuted, setVideoMuted] = useState(true);
  const [isSeam, setIsSeam] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady || viewMode !== 'char') return undefined;

    const syncPlay = () => {
      if (document.hidden || !active) {
        video.pause();
      } else {
        video.muted = videoMuted;
        video.play().catch(() => {
          video.muted = true;
          setVideoMuted(true);
          video.play().catch(() => {});
        });
      }
    };

    syncPlay();
    document.addEventListener('visibilitychange', syncPlay);

    const onTime = () => {
      const dur = video.duration;
      if (!dur || !Number.isFinite(dur)) return;
      const t = video.currentTime;
      setIsSeam(t > dur - 0.35 || t < 0.2);
    };
    video.addEventListener('timeupdate', onTime);

    return () => {
      document.removeEventListener('visibilitychange', syncPlay);
      video.removeEventListener('timeupdate', onTime);
    };
  }, [active, videoReady, videoMuted, viewMode]);

  const showVideo = videoReady && viewMode === 'char';

  return (
    <ChamferBox size="md" variant="bone" className="portrait-shell">
      <div className={`portrait-box${isSeam ? ' is-seam' : ''}`}>
        <img
          src={viewMode === 'helmet' ? helmetImg : charImg}
          alt={viewMode === 'helmet' ? 'Шлем Вексиса Кир’ана крупным планом' : 'Вексис Кир’ан в броне Beskar’gam'}
          className={`portrait-img ${viewMode === 'helmet' ? 'mode-helmet' : 'mode-char'}`}
          draggable={false}
        />

        {showVideo && (
          <video
            ref={videoRef}
            className="portrait-video"
            src={`${import.meta.env.BASE_URL}media/portrait.mp4`}
            autoPlay
            loop
            playsInline
            muted={videoMuted}
            onError={() => setVideoReady(false)}
          />
        )}

        <div className="portrait-vignette" aria-hidden="true" />
        <div className="portrait-visor-mask" aria-hidden="true" />

        {/* 4 Corner + Registration Crosshairs */}
        <span className="reg-cross tl" aria-hidden="true" />
        <span className="reg-cross tr" aria-hidden="true" />
        <span className="reg-cross bl" aria-hidden="true" />
        <span className="reg-cross br" aria-hidden="true" />

        {/* Visor.png Ocular Distance Scale (0-200) & Calibration Dots */}
        <svg className="portrait-ocular-svg" viewBox="0 0 320 340" aria-hidden="true">
          {/* Beveled inner visor frame corners */}
          <polyline points="12,32 12,14 34,14" fill="none" stroke="rgba(236,233,223,0.42)" strokeWidth="1.2" />
          <polyline points="286,14 308,14 308,32" fill="none" stroke="rgba(236,233,223,0.42)" strokeWidth="1.2" />
          <polyline points="12,308 12,326 34,326" fill="none" stroke="rgba(236,233,223,0.42)" strokeWidth="1.2" />
          <polyline points="286,326 308,326 308,308" fill="none" stroke="rgba(236,233,223,0.42)" strokeWidth="1.2" />

          {/* Vertical Rangefinder Scale 0-200 on right edge */}
          <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#c4c0b5" opacity="0.82">
            <text x="275" y="64">200</text>
            <text x="285" y="276">0</text>
          </g>
          <g stroke="#c4c0b5" strokeWidth="1" opacity="0.65">
            <line x1="296" y1="60" x2="304" y2="60" />
            <line x1="299" y1="90" x2="304" y2="90" />
            <line x1="299" y1="120" x2="304" y2="120" />
            <line x1="296" y1="150" x2="304" y2="150" />
            <line x1="299" y1="180" x2="304" y2="180" />
            <line x1="299" y1="210" x2="304" y2="210" />
            <line x1="299" y1="240" x2="304" y2="240" />
            <line x1="296" y1="272" x2="304" y2="272" />
          </g>
          {/* Surgical cyan triangle distance pointer */}
          <polygon
            points={viewMode === 'helmet' ? '289,146 296,150 289,154' : '289,116 296,120 289,124'}
            fill="#4ec5e6"
          />

          {/* 3 Calibration Dots from Visor.png */}
          <circle cx="268" cy="150" r="3" fill="#4ec5e6" opacity="0.9" />
          <circle cx="258" cy="150" r="2" fill="#ece9df" opacity="0.7" />
          <circle cx="250" cy="150" r="1.2" fill="#c4c0b5" opacity="0.55" />
        </svg>

        <div className="portrait-hud-tl">
          {showVideo ? 'ВИЗОР // LIVE-FEED' : viewMode === 'helmet' ? 'BUY’CE // ОКУЛЯР' : 'ВИЗОР // ПОЛНЫЙ РОСТ'}
        </div>

        <div className="portrait-controls">
          <div className="portrait-switch-group" role="group" aria-label="Режим портрета">
            <button
              type="button"
              className={`portrait-mini-btn${viewMode === 'helmet' ? ' active' : ''}`}
              onClick={() => {
                audioEngine.ping(1);
                setViewMode('helmet');
              }}
            >
              ШЛЕМ
            </button>
            <button
              type="button"
              className={`portrait-mini-btn${viewMode === 'char' ? ' active' : ''}`}
              onClick={() => {
                audioEngine.ping(0);
                setViewMode('char');
              }}
            >
              ПОРТРЕТ
            </button>
          </div>

          {showVideo && (
            <button
              type="button"
              className="portrait-mini-btn active"
              onClick={() => {
                audioEngine.click();
                setVideoMuted(m => !m);
              }}
            >
              {videoMuted ? 'АУДИО: ВЫКЛ' : 'АУДИО: ВКЛ'}
            </button>
          )}
        </div>
      </div>
    </ChamferBox>
  );
}
