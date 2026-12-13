import { useRef } from 'react';
import { useElementVisible, useRafLoop } from '../../utils/useVisibilityPause.js';

export default function SubspaceRadar({ active, relay }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const angleRef = useRef(0);

  const visible = useElementVisible(wrapRef);

  useRafLoop(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 340;
    const height = canvas.clientHeight || 290;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(cx, cy) - 18;

    // Concentric rings
    ctx.strokeStyle = 'rgba(78, 197, 230, 0.16)';
    ctx.lineWidth = 1;
    [0.33, 0.66, 1].forEach(frac => {
      ctx.beginPath();
      ctx.arc(cx, cy, radius * frac, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx + radius, cy);
    ctx.moveTo(cx, cy - radius);
    ctx.lineTo(cx, cy + radius);
    ctx.stroke();

    angleRef.current = (angleRef.current + 0.024) % (Math.PI * 2);
    const ang = angleRef.current;

    // Sweep wedge
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
    grad.addColorStop(0, 'rgba(78, 197, 230, 0.25)');
    grad.addColorStop(1, 'rgba(78, 197, 230, 0.03)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, ang - 0.55, ang);
    ctx.closePath();
    ctx.fill();

    // Sweep beam
    ctx.strokeStyle = '#4ec5e6';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
    ctx.stroke();

    // Relay beacon blip
    const targetAng = relay.id === 'direct' ? 0.8 : relay.id === 'outer-rim' ? 2.4 : 4.2;
    const targetDist = relay.id === 'direct' ? 0.35 : relay.id === 'outer-rim' ? 0.72 : 0.54;
    const bx = cx + Math.cos(targetAng) * radius * targetDist;
    const by = cy + Math.sin(targetAng) * radius * targetDist;

    ctx.fillStyle = relay.id === 'isb-gray' ? '#df5a4f' : '#4ec5e6';
    ctx.beginPath();
    ctx.arc(bx, by, 4, 0, Math.PI * 2);
    ctx.fill();
  }, active && visible);

  return (
    <div ref={wrapRef} className="radar-wrap">
      <canvas ref={canvasRef} className="radar-canvas" aria-label="Радар подпространственной связи" />
      <div className="radar-hud tl">КАНАЛ: {relay.tag}</div>
      <div className="radar-hud tr">ЧАСТОТА: {relay.freq}</div>
      <div className="radar-hud bl">{relay.shield}</div>
    </div>
  );
}
