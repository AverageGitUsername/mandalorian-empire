import { useEffect } from 'react';
import { audioEngine } from '../../utils/audioEngine.js';
import { ChamferBox, TacButton } from './ChamferBox.jsx';

export default function LegalDialog({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onEsc = event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-title"
      onClick={event => {
        if (event.target === event.currentTarget) {
          audioEngine.click();
          onClose();
        }
      }}
    >
      <ChamferBox size="lg" variant="bone" className="modal-shell is-wide" innerClassName="modal-box">
        <div className="modal-top">
          <div>
            <div className="modal-eyebrow">NON-COMMERCIAL FAN PROJECT /// LEGAL &amp; ATTRIBUTION</div>
            <h2 className="modal-title" id="legal-title">Правовая информация и источники</h2>
          </div>
          <TacButton
            onClick={() => {
              audioEngine.click();
              onClose();
            }}
          >
            [X] ЗАКРЫТЬ
          </TacButton>
        </div>

        <div className="legal-sections">
          <div className="legal-block">
            <div className="legal-block-head">01 // ПРАВОВАЯ ОГОВОРКА · LEGAL DISCLAIMER</div>
            <p className="legal-p">
              Данный сайт является неофициальным некоммерческим фан-проектом и интерактивной анкетой персонажа
              для текстовой ролевой игры. Ресурс создан исключительно в личных творческих целях — без монетизации,
              рекламы и коммерческой выгоды. Проект не аффилирован с <strong>Lucasfilm Ltd. LLC</strong> и{' '}
              <strong>The Walt Disney Company</strong>, не одобрен и не спонсируется ими. <em>Star Wars</em> и все
              связанные названия, термины, символы, техника, вооружение и элементы вселенной являются торговыми
              марками и интеллектуальной собственностью <strong>Lucasfilm Ltd. LLC / Disney</strong>.
            </p>
            <p className="legal-p-en">
              This is an unofficial, non-commercial fan project and roleplay character sheet created strictly for
              personal creative use with no monetization or commercial intent. It is not affiliated with, endorsed,
              sponsored, or approved by Lucasfilm Ltd. LLC or The Walt Disney Company. Star Wars and all related
              names, logos, vehicles, weapons, and lore elements are trademarks and copyrights of Lucasfilm Ltd. LLC /
              The Walt Disney Company.
            </p>
          </div>

          <div className="legal-block">
            <div className="legal-block-head">02 // МЕДИА, МУЗЫКА И ИСТОЧНИКИ · CREDITS</div>
            <ul className="legal-credit-list">
              <li>
                <strong>Фоновая музыка (Audio):</strong>{' '}
                <em>«The Book of Boba Fett x Mandalorian Theme — Epic Version»</em> — аранжировка{' '}
                <a
                  className="legal-link"
                  href="https://www.youtube.com/@KrutikovMusic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Krutikov Music (@KrutikovMusic)
                </a>
                . Оригинальные музыкальные темы <em>The Mandalorian</em> и <em>The Book of Boba Fett</em> —{' '}
                <strong>Ludwig Göransson</strong> / Lucasfilm Ltd. LLC / Walt Disney Records.
              </li>
              <li>
                <strong>Видеоматериалы (Video):</strong> Вступительный ролик и фоновая телеметрия (
                <em>Star Wars Computer Screen Telemetry Display</em>) взяты из открытых фанатских и справочных
                публикаций в сети и используются исключительно в некоммерческих оформительских целях.
              </li>
              <li>
                <strong>Лор и визуал (Lore &amp; Visuals):</strong> Справочные данные по вселенной{' '}
                <em>Star Wars</em> —{' '}
                <a
                  className="legal-link"
                  href="https://starwars.fandom.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Wookieepedia
                </a>
                . Шрифты интерфейса — Google Fonts (<code>IBM Plex Sans</code>, <code>JetBrains Mono</code>,{' '}
                <code>Oswald</code>, <code>Russo One</code>, лицензия SIL OFL). Концепты и векторные схемы
                подготовлены для личного некоммерческого использования.
              </li>
            </ul>
          </div>

          <div className="legal-block">
            <div className="legal-block-head">03 // СВЯЗЬ ДЛЯ ПРАВООБЛАДАТЕЛЕЙ · TAKEDOWN NOTICE</div>
            <p className="legal-p">
              Если вы являетесь правообладателем какого-либо аудио-, видео- или графического материала на этой
              странице и возражаете против его использования либо хотите уточнить указание авторства — свяжитесь со
              мной по адресу ниже, материал будет скорректирован или удалён незамедлительно.
            </p>
            <p className="legal-p-en">
              If you are a copyright holder and wish to request attribution changes or immediate removal of any
              media asset used in this non-commercial fan project, please contact:
            </p>
            <div className="legal-contact-box">
              <span>КОНТАКТ / CONTACT:</span>
              <a className="legal-link" href="mailto:ashleyhbridgerb@gmail.com">
                ashleyhbridgerb@gmail.com
              </a>
            </div>
          </div>
        </div>
      </ChamferBox>
    </div>
  );
}
