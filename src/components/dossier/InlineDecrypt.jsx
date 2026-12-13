import { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../../utils/audioEngine.js';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/';

export default function InlineDecrypt({ masked, revealed }) {
  const [state, setState] = useState('masked'); // 'masked' | 'decrypting' | 'revealed'
  const [display, setDisplay] = useState(masked);
  const lockedRef = useRef(false);

  useEffect(() => {
    if (state !== 'decrypting') return undefined;
    let tick = 0;
    const totalTicks = 12;
    const timer = setInterval(() => {
      tick += 1;
      if (tick >= totalTicks) {
        clearInterval(timer);
        setDisplay(revealed);
        setState('revealed');
        return;
      }
      const len = Math.min(revealed.length, Math.max(10, Math.round(revealed.length * 0.72)));
      let out = '';
      for (let i = 0; i < len; i++) {
        out += i < (tick / totalTicks) * len
          ? revealed[i]
          : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
      setDisplay(out);
    }, 45);
    return () => clearInterval(timer);
  }, [state, revealed]);

  const triggerReveal = event => {
    if (lockedRef.current || state !== 'masked') {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }
    lockedRef.current = true;
    audioEngine.decrypt(true);
    setState('decrypting');
  };

  return (
    <span
      role="button"
      tabIndex={state === 'revealed' ? -1 : 0}
      className={`inline-decrypt${state === 'revealed' ? ' is-revealed' : ''}`}
      onMouseEnter={triggerReveal}
      onClick={triggerReveal}
      onMouseDown={event => {
        if (state === 'decrypting') {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          event.stopPropagation();
          triggerReveal(event);
        }
      }}
      title={state === 'revealed' ? 'Фрагмент расшифрован' : 'Нажмите или наведите для расшифровки'}
    >
      {display}
    </span>
  );
}
