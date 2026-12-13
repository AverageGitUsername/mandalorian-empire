import { useEffect, useRef } from 'react';
import { useElementVisible, useRafLoop } from '../../utils/useVisibilityPause.js';

const GHOST_CONTACTS = [
  { ang: 1.52, dist: 0.48 },
  { ang: 3.15, dist: 0.78 },
  { ang: 5.42, dist: 0.64 }
];

function positiveAngleDiff(a, b) {
  const twoPi = Math.PI * 2;
  return (((a - b) % twoPi) + twoPi) % twoPi;
}

export default function SubspaceRadar({ active, relay, transmitSeq = 0 }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({
    ang: 0,
    outerAng: 0,
    lastTs: 0,
    pulseProgress: -1,
    lastTransmitSeq: transmitSeq
  });

  const visible = useElementVisible(wrapRef);

  useEffect(() => {
    if (transmitSeq > stateRef.current.lastTransmitSeq) {
      stateRef.current.lastTransmitSeq = transmitSeq;
      stateRef.current.pulseProgress = 0;
    }
  }, [transmitSeq]);

  useRafLoop(now => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 340;
    const height = canvas.clientHeight || 298;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    const st = stateRef.current;
    const dt = st.lastTs ? Math.min(0.05, Math.max(0.001, (now - st.lastTs) / 1000)) : 0.016;
    st.lastTs = now;

    st.ang = (st.ang + dt * 1.45) % (Math.PI * 2);
    st.outerAng = (st.outerAng - dt * 0.14) % (Math.PI * 2);
    if (st.pulseProgress >= 0) {
      st.pulseProgress += dt * 1.35;
      if (st.pulseProgress >= 1) st.pulseProgress = -1;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(cx, cy) - 24;
    const isAlertChannel = relay.id === 'isb-gray';
    const mainColor = isAlertChannel ? '212, 77, 66' : '78, 197, 230';

    // Subtle deep scope ambient backdrop
    const scopeBg = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.08);
    scopeBg.addColorStop(0, 'rgba(78, 197, 230, 0.06)');
    scopeBg.addColorStop(0.7, 'rgba(13, 13, 12, 0.25)');
    scopeBg.addColorStop(1, 'rgba(6, 6, 5, 0.75)');
    ctx.fillStyle = scopeBg;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.06, 0, Math.PI * 2);
    ctx.fill();

    // Slow counter-rotating outer dashed calibration ring
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(st.outerAng);
    ctx.strokeStyle = 'rgba(236, 233, 223, 0.14)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, radius + 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Outer Azimuth Compass Ticks (5 deg / 30 deg) & Cardinal Headings
    for (let deg = 0; deg < 360; deg += 5) {
      const a = (deg * Math.PI) / 180 - Math.PI / 2;
      const isMajor = deg % 30 === 0;
      const rIn = radius - (isMajor ? 7 : 3);
      const rOut = radius;
      ctx.strokeStyle = isMajor ? 'rgba(236, 233, 223, 0.36)' : 'rgba(142, 138, 128, 0.2)';
      ctx.lineWidth = isMajor ? 1.2 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(196, 192, 181, 0.52)';
    ctx.font = '600 8px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    [
      { lbl: '000', a: -Math.PI / 2 },
      { lbl: '090', a: 0 },
      { lbl: '180', a: Math.PI / 2 },
      { lbl: '270', a: Math.PI }
    ].forEach(h => {
      ctx.fillText(h.lbl, cx + Math.cos(h.a) * (radius + 14), cy + Math.sin(h.a) * (radius + 14));
    });

    // 4 Concentric range rings
    [0.25, 0.5, 0.75, 1].forEach((frac, idx) => {
      ctx.save();
      ctx.strokeStyle = idx === 3 ? 'rgba(78, 197, 230, 0.28)' : 'rgba(78, 197, 230, 0.14)';
      ctx.lineWidth = idx === 3 ? 1.2 : 0.9;
      if (idx % 2 === 1 && idx < 3) ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius * frac, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Crosshairs with range tick marks
    ctx.strokeStyle = 'rgba(236, 233, 223, 0.12)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx + radius, cy);
    ctx.moveTo(cx, cy - radius);
    ctx.lineTo(cx, cy + radius);
    ctx.stroke();

    // Smooth Multi-Sector Phosphor Persistence Wedge
    const wedgeSpan = 0.92;
    const slices = 22;
    for (let i = 0; i < slices; i++) {
      const t0 = i / slices;
      const t1 = (i + 1) / slices;
      const a0 = st.ang - wedgeSpan * (1 - t0);
      const a1 = st.ang - wedgeSpan * (1 - t1);
      const alpha = Math.pow(t1, 2.1) * 0.24;
      ctx.fillStyle = `rgba(78, 197, 230, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, a0, a1);
      ctx.closePath();
      ctx.fill();
    }

    // Channel-specific scrambler bars on ISB Gray Gateway
    if (isAlertChannel) {
      ctx.fillStyle = 'rgba(212, 77, 66, 0.08)';
      const noiseY = cy + Math.sin(now * 0.008) * (radius * 0.55);
      ctx.fillRect(cx - radius * 0.72, noiseY, radius * 1.44, 2);
    }

    // Leading sharp cyan sweep beam
    ctx.strokeStyle = '#7ad8f2';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(st.ang) * radius, cy + Math.sin(st.ang) * radius);
    ctx.stroke();

    // Center emitter core
    ctx.fillStyle = '#4ec5e6';
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();

    // Ambient background ghost contacts illuminated by sweep
    GHOST_CONTACTS.forEach(g => {
      const lag = positiveAngleDiff(st.ang, g.ang);
      const glowLife = Math.max(0.1, 1 - lag / (Math.PI * 1.5));
      const gx = cx + Math.cos(g.ang) * radius * g.dist;
      const gy = cy + Math.sin(g.ang) * radius * g.dist;
      ctx.fillStyle = `rgba(196, 192, 181, ${(glowLife * 0.45).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(gx, gy, 2.1, 0, Math.PI * 2);
      ctx.fill();
    });

    // Primary Selected Relay Target Beacon (flashes & rings on beam pass)
    const targetAng = relay.id === 'direct' ? 0.78 : relay.id === 'outer-rim' ? 2.38 : 4.18;
    const targetDist = relay.id === 'direct' ? 0.34 : relay.id === 'outer-rim' ? 0.76 : 0.56;
    const bx = cx + Math.cos(targetAng) * radius * targetDist;
    const by = cy + Math.sin(targetAng) * radius * targetDist;

    const lag = positiveAngleDiff(st.ang, targetAng);
    const hitWindow = 1.8;
    const hitIntensity = lag < hitWindow ? 1 - lag / hitWindow : 0;

    // Dashed bearing line from center to locked relay
    ctx.save();
    ctx.strokeStyle = `rgba(${mainColor}, ${(0.18 + hitIntensity * 0.35).toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.restore();

    // Expanding ping ring right after sweep beam crosses the relay
    if (hitIntensity > 0.05) {
      const pingR = 5 + (1 - hitIntensity) * 20;
      ctx.strokeStyle = `rgba(${mainColor}, ${(hitIntensity * 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(bx, by, pingR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Target reticle brackets & glowing core
    const bAlpha = 0.48 + hitIntensity * 0.52;
    ctx.strokeStyle = `rgba(${mainColor}, ${bAlpha.toFixed(2)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = `rgba(${mainColor}, ${bAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(bx, by, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Micro-callout tag beside locked target
    ctx.fillStyle = `rgba(236, 233, 223, ${(0.55 + hitIntensity * 0.45).toFixed(2)})`;
    ctx.font = '600 8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`LOCK · ${relay.freq}`, bx + 11, by - 4);

    // Outgoing packet transmit shockwave (triggered on form submit)
    if (st.pulseProgress >= 0) {
      const pR = Math.max(4, st.pulseProgress * radius);
      const pAlpha = Math.max(0, 1 - st.pulseProgress);
      ctx.strokeStyle = `rgba(122, 216, 242, ${(pAlpha * 0.9).toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, pR, 0, Math.PI * 2);
      ctx.stroke();
    }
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
