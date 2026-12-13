import { useEffect, useState } from 'react';
import holoMambaImg from '../../assets/holo-mamba.jpg';

export default function HoloEmblemBg() {
  const [hidden, setHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const onVisibility = () => {
      setHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div className={`holo-emblem-bg${hidden ? ' is-paused' : ''}`} aria-hidden="true">
      <div className="holo-emblem-spinner">
        <img
          src={holoMambaImg}
          alt=""
          className="holo-emblem-img"
          draggable={false}
        />
      </div>
      <div className="holo-emblem-scan" />
      <div className="holo-emblem-base" />
    </div>
  );
}
