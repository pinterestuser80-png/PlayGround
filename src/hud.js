// Full-screen canvas HUD: pitch ladder, tapes, compass, bank scale, FPM,
// target designators, marker arrows and tactical radar minimap.
import * as THREE from 'three';
import { clamp, CITY, RUNWAY } from './noise.js';

const CY = '#74ecff';
const CY_DIM = 'rgba(116,236,255,0.4)';
const CY_FAINT = 'rgba(116,236,255,0.2)';
const AMBER = '#ffb347';
const RED = '#ff6a61';
const GREEN = '#8dffb0';
const WHITE = 'rgba(236,250,255,0.95)';

const _v = new THREE.Vector3();
const _cs = new THREE.Vector3();
const _p = new THREE.Vector3();

function lerpAngle(a, b, t) {
  let d = (b - a) % 360;
  if (d > 180) d -= 360; if (d < -180) d += 360;
  return a + d * t;
}

// World → camera space + screen projection
function projectPoint(world, camera, W, H) {
  _cs.copy(world).applyMatrix4(camera.matrixWorldInverse);
  const inFront = _cs.z < -0.1;
  _p.copy(world).project(camera);
  return {
    x: (_p.x * 0.5 + 0.5) * W, y: (-_p.y * 0.5 + 0.5) * H,
    ndcX: _p.x, ndcY: _p.y, inFront,
    csx: _cs.x, csy: _cs.y, csz: _cs.z,
    dist: Math.hypot(_cs.x, _cs.y, _cs.z),
  };
}
function fmtDist(m) {
  if (m >= 10000) return `${(m / 1000).toFixed(0)} KM`;
  if (m >= 1000) return `${(m / 1000).toFixed(1)} KM`;
  return `${Math.round(m / 10) * 10} M`;
}

function drawCompass(ctx, W, cx, top, s, hdg, mode) {
  const half = 215 * s;
  ctx.save();
  ctx.beginPath(); ctx.rect(cx - half, top - 4 * s, half * 2, 68 * s); ctx.clip();
  // baseline
  ctx.strokeStyle = CY_FAINT; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - half, top + 34 * s); ctx.lineTo(cx + half, top + 34 * s); ctx.stroke();
  const start = Math.floor((hdg - 65) / 5) * 5;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let h = start; h <= hdg + 65; h += 5) {
    const delta = h - hdg;
    const x = cx + (delta / 65) * half;
    const fade = clamp(1 - Math.pow(Math.abs(delta) / 65, 2.2), 0.08, 1);
    const hh = ((h % 360) + 360) % 360;
    const major = hh % 10 === 0;
    const big = hh % 30 === 0;
    ctx.globalAlpha = fade;
    ctx.strokeStyle = CY; ctx.lineWidth = big ? 1.7 : 1.1;
    ctx.beginPath(); ctx.moveTo(x, top + 34 * s); ctx.lineTo(x, top + (34 - (big ? 11 : major ? 8 : 5)) * s); ctx.stroke();
    if (big) {
      ctx.fillStyle = CY; ctx.font = `600 ${11.5 * s}px "Share Tech Mono", monospace`;
      let label = String(hh).padStart(2, '0');
      if (hh === 0) label = 'N'; else if (hh === 90) label = 'E'; else if (hh === 180) label = 'S'; else if (hh === 270) label = 'W';
      ctx.fillText(label, x, top + 50 * s);
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  // centre caret
  ctx.fillStyle = CY;
  ctx.beginPath(); ctx.moveTo(cx, top + 34 * s); ctx.lineTo(cx - 5.5 * s, top + 24 * s); ctx.lineTo(cx + 5.5 * s, top + 24 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = CY; ctx.lineWidth = 1.4;
  ctx.strokeRect(cx - 31 * s, top + 2 * s, 62 * s, 19 * s);
  ctx.fillStyle = '#eafcff'; ctx.font = `600 ${12.5 * s}px "Share Tech Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(Math.round(((hdg % 360) + 360) % 360)).padStart(3, '0'), cx, top + 12 * s);
}

function drawPitchLadder(ctx, cx, cy, s, flight, mode) {
  const pxPerDeg = 6.2 * s;
  const pitchDeg = flight.pitchAngle * 57.29578;
  const bank = -flight.bankAngle;
  const maxY = 196 * s;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(bank);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let deg = -60; deg <= 60; deg += 5) {
    const y = (pitchDeg - deg) * pxPerDeg;
    if (Math.abs(y) > maxY) continue;
    const fade = clamp(1 - Math.pow(Math.abs(y) / maxY, 2.4), 0.12, 1);
    ctx.globalAlpha = fade * 0.85;
    ctx.strokeStyle = CY; ctx.fillStyle = CY; ctx.lineWidth = deg === 0 ? 1.8 : 1.2;
    const w = deg === 0 ? 168 * s : (deg % 10 === 0 ? 60 * s : 34 * s);
    if (deg === 0) {
      ctx.beginPath();
      ctx.moveTo(-w, y); ctx.lineTo(-17 * s, y);
      ctx.moveTo(17 * s, y); ctx.lineTo(w, y);
      ctx.stroke();
    } else {
      ctx.setLineDash(deg < 0 ? [5 * s, 5 * s] : []);
      ctx.beginPath();
      ctx.moveTo(-w, y); ctx.lineTo(-16 * s, y);
      ctx.moveTo(16 * s, y); ctx.lineTo(w, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (deg % 10 === 0) {
        const tick = deg > 0 ? 5 * s : -5 * s;
        ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(-w, y + tick); ctx.moveTo(w, y); ctx.lineTo(w, y + tick); ctx.stroke();
        ctx.font = `500 ${9.5 * s}px "Share Tech Mono", monospace`;
        ctx.fillText(String(Math.abs(deg)), -w - 10 * s, y);
        ctx.fillText(String(Math.abs(deg)), w + 10 * s, y);
      }
    }
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawBankScale(ctx, cx, cy, s, flight) {
  const R = 158 * s;
  const maxA = 55 * Math.PI / 180;
  ctx.save();
  ctx.strokeStyle = CY_DIM; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 - maxA, -Math.PI / 2 + maxA); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const aDeg of [-45, -30, -15, 0, 15, 30, 45]) {
    const a = aDeg * Math.PI / 180;
    const long = aDeg === 0 || Math.abs(aDeg) === 30 || Math.abs(aDeg) === 45;
    const r0 = R - (long ? 9 * s : 5 * s), r1 = R + 3 * s;
    ctx.strokeStyle = aDeg === 0 ? CY : CY_DIM; ctx.lineWidth = aDeg === 0 ? 1.8 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
    ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1);
    ctx.stroke();
  }
  const bankA = clamp(flight.bankAngle, -1.15, 1.15);
  const px = cx + Math.sin(bankA) * (R - 11 * s), py = cy - Math.cos(bankA) * (R - 11 * s);
  ctx.translate(px, py); ctx.rotate(bankA);
  ctx.fillStyle = bankA > 0.01 ? AMBER : bankA < -0.01 ? AMBER : CY;
  ctx.beginPath(); ctx.moveTo(0, 6 * s); ctx.lineTo(-4.5 * s, -4 * s); ctx.lineTo(4.5 * s, -4 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawSpeedTape(ctx, cx, cy, s, data) {
  const flight = data.flight;
  const speedKt = data.speedKt;
  const halfH = 136 * s;
  const bx = cx - 302 * s, bw = 80 * s;
  const px10 = 11.5 * s; // px per 10 kt
  ctx.save();
  ctx.textBaseline = 'middle';
  // tick ladder extending outward (to the left)
  for (let v = Math.floor((speedKt - 95) / 10) * 10; v <= speedKt + 95; v += 10) {
    if (v < 0) continue;
    const y = cy - ((v - speedKt) / 10) * px10;
    if (Math.abs(y) > halfH) continue;
    const fade = clamp(1 - Math.pow(Math.abs(y) / halfH, 2.4), 0.08, 1);
    const major = v % 50 === 0;
    const len = major ? 12 * s : 6 * s;
    ctx.globalAlpha = fade * 0.85;
    ctx.strokeStyle = CY; ctx.lineWidth = major ? 1.5 : 1.1;
    ctx.beginPath(); ctx.moveTo(bx - 3 * s, y); ctx.lineTo(bx - 3 * s - len, y); ctx.stroke();
    if (v % 20 === 0) {
      ctx.fillStyle = CY; ctx.font = `500 ${10 * s}px "Share Tech Mono", monospace`; ctx.textAlign = 'right';
      ctx.fillText(String(v), bx - 8 * s - len, y);
    }
  }
  ctx.globalAlpha = 1;
  // readout box
  ctx.fillStyle = 'rgba(4,11,19,0.62)'; ctx.fillRect(bx, cy - 19 * s, bw, 38 * s);
  ctx.strokeStyle = CY; ctx.lineWidth = 1.5; ctx.strokeRect(bx, cy - 19 * s, bw, 38 * s);
  // pointer toward ladder
  ctx.fillStyle = CY;
  ctx.beginPath(); ctx.moveTo(bx, cy); ctx.lineTo(bx - 7 * s, cy - 5 * s); ctx.lineTo(bx - 7 * s, cy + 5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#effcff'; ctx.textAlign = 'center';
  ctx.font = `600 ${23 * s}px "Share Tech Mono", monospace`;
  ctx.fillText(String(Math.round(speedKt)), bx + bw / 2, cy - 1 * s);
  ctx.fillStyle = CY; ctx.font = `500 ${9.5 * s}px "Share Tech Mono", monospace`;
  ctx.fillText('KT', bx + bw / 2, cy + 30 * s);
  ctx.textAlign = 'left';
  ctx.fillText('SPD', bx, cy - 31 * s);
  ctx.fillText(`M ${data.mach.toFixed(2)}`, bx + 26 * s, cy - 31 * s);

  // throttle bar
  const ty = cy + halfH + 30 * s;
  const ab = flight.ab > 0.25;
  ctx.fillStyle = ab ? AMBER : CY;
  ctx.font = `500 ${9.5 * s}px "Share Tech Mono", monospace`; ctx.textAlign = 'left';
  ctx.fillText(ab ? 'THRUST // AFTERBURNER' : 'THRUST', bx, ty - 7 * s);
  ctx.textAlign = 'right'; ctx.fillStyle = ab ? AMBER : CY;
  ctx.fillText(`${Math.round(flight.throttle * 100)}%`, bx + 134 * s, ty - 7 * s);
  ctx.fillStyle = 'rgba(116,236,255,0.16)'; ctx.fillRect(bx, ty, 134 * s, 5 * s);
  ctx.fillStyle = ab ? AMBER : CY;
  ctx.fillRect(bx, ty, 134 * s * clamp(flight.throttle, 0, 1), 5 * s);
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(bx + 134 * s * 0.94, ty - 2 * s, 1.5 * s, 9 * s);
  ctx.restore();
}

function drawAltTape(ctx, cx, cy, s, data) {
  const flight = data.flight;
  const altFt = data.altFt;
  const halfH = 136 * s;
  const bw = 86 * s;
  const bx = cx + 302 * s - bw;
  const pxFt = 0.95 * s; // px per foot
  ctx.save();
  ctx.textBaseline = 'middle';
  for (let v = Math.floor((altFt - 300) / 50) * 50; v <= altFt + 300; v += 50) {
    const y = cy - (v - altFt) * pxFt;
    if (Math.abs(y) > halfH) continue;
    const fade = clamp(1 - Math.pow(Math.abs(y) / halfH, 2.4), 0.08, 1);
    const major = v % 100 === 0;
    const len = major ? 12 * s : 6 * s;
    ctx.globalAlpha = fade * 0.85;
    ctx.strokeStyle = CY; ctx.lineWidth = major ? 1.5 : 1.1;
    ctx.beginPath(); ctx.moveTo(bx + bw + 3 * s, y); ctx.lineTo(bx + bw + 3 * s + len, y); ctx.stroke();
    if (major) {
      ctx.fillStyle = CY; ctx.font = `500 ${10 * s}px "Share Tech Mono", monospace`; ctx.textAlign = 'left';
      ctx.fillText(String(v), bx + bw + 8 * s + len, y);
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(4,11,19,0.62)'; ctx.fillRect(bx, cy - 19 * s, bw, 38 * s);
  ctx.strokeStyle = CY; ctx.lineWidth = 1.5; ctx.strokeRect(bx, cy - 19 * s, bw, 38 * s);
  ctx.fillStyle = CY;
  ctx.beginPath(); ctx.moveTo(bx + bw, cy); ctx.lineTo(bx + bw + 7 * s, cy - 5 * s); ctx.lineTo(bx + bw + 7 * s, cy + 5 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#effcff'; ctx.textAlign = 'center';
  ctx.font = `600 ${21 * s}px "Share Tech Mono", monospace`;
  ctx.fillText(String(Math.round(altFt)), bx + bw / 2, cy - 1 * s);
  ctx.fillStyle = CY; ctx.font = `500 ${9.5 * s}px "Share Tech Mono", monospace`;
  ctx.fillText('ALT FT', bx + bw / 2, cy + 30 * s);
  ctx.textAlign = 'right'; ctx.fillText('AGL', bx + bw, cy - 31 * s);
  ctx.textAlign = 'left'; ctx.fillText(`${Math.round(data.aglFt)} FT`, bx + bw - 62 * s, cy - 31 * s);

  // readouts under tape
  const ry = cy + halfH + 30 * s;
  const gCol = flight.gLoad > 9.5 ? RED : flight.gLoad > 7 ? AMBER : CY;
  ctx.font = `500 ${11.5 * s}px "Share Tech Mono", monospace`; ctx.textAlign = 'left';
  ctx.fillStyle = CY; ctx.fillText('G', bx, ry);
  ctx.fillStyle = gCol; ctx.fillText(flight.gLoad.toFixed(1), bx + 16 * s, ry);
  ctx.fillStyle = CY; ctx.fillText('AOA', bx + 46 * s, ry);
  ctx.fillStyle = Math.abs(flight.aoa) > 0.3 ? AMBER : CY;
  ctx.fillText(`${(flight.aoa * 57.29578).toFixed(1)}°`, bx + 72 * s, ry);
  ctx.fillStyle = flight.stalled ? RED : flight.overspeed ? AMBER : CY;
  ctx.textAlign = 'right'; ctx.fillText(flight.stalled ? 'STALL' : flight.overspeed ? 'OVERSPEED' : data.camLabel, bx + bw, ry + 18 * s);
  ctx.restore();
}

function drawReticle(ctx, cx, cy, s, flight, camera, W, H, data) {
  // gun / boresight cross
  ctx.save();
  ctx.strokeStyle = CY; ctx.fillStyle = CY; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, 12 * s, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 26 * s, cy); ctx.lineTo(cx - 15 * s, cy);
  ctx.moveTo(cx + 15 * s, cy); ctx.lineTo(cx + 26 * s, cy);
  ctx.moveTo(cx, cy - 26 * s); ctx.lineTo(cx, cy - 15 * s);
  ctx.stroke();
  ctx.fillRect(cx - 1.2 * s, cy - 1.2 * s, 2.4 * s, 2.4 * s);

  // flight path marker (velocity vector)
  if (flight.speed > 22 && flight.velocity) {
    _v.copy(flight.position).addScaledVector(_v2.copy(flight.velocity).normalize(), 1600);
    const pr = projectPoint(_v, camera, W, H);
    if (pr.inFront && pr.ndcX > -1 && pr.ndcX < 1 && pr.ndcY > -1 && pr.ndcY < 1) {
      const x = pr.x, y = pr.y;
      ctx.strokeStyle = GREEN; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x, y, 6.5 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 6.5 * s, y); ctx.lineTo(x - 17 * s, y);
      ctx.moveTo(x + 6.5 * s, y); ctx.lineTo(x + 17 * s, y);
      ctx.moveTo(x, y - 6.5 * s); ctx.lineTo(x, y - 13 * s);
      ctx.stroke();
    }
  }
  ctx.restore();
}
const _v2 = new THREE.Vector3();

function drawGateMarker(ctx, W, H, cx, cy, s, camera, point, index, total, colorHex, labelPrefix = 'GATE') {
  if (!point) return;
  _v.set(point.x, point.y, point.z);
  const pr = projectPoint(_v, camera, W, H);
  const margin = 46 * s;
  const onScreen = pr.inFront && pr.x > margin && pr.x < W - margin && pr.y > margin + 60 * s && pr.y < H - margin - 60 * s;
  const color = colorHex || CY;
  if (onScreen) {
    const x = pr.x, y = pr.y;
    const r = 19 * s + Math.sin(performance.now() * 0.006) * 2.2 * s;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = color; ctx.lineWidth = 2 * s;
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.globalAlpha = 0.55; ctx.lineWidth = 1 * s;
    ctx.strokeRect(-r - 6 * s, -r - 6 * s, (r + 6 * s) * 2, (r + 6 * s) * 2);
    ctx.restore();
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `600 ${11 * s}px "Share Tech Mono", monospace`; ctx.fillStyle = color;
    ctx.fillText(`${labelPrefix} ${String(index + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`, x, y - 42 * s);
    ctx.font = `500 ${11 * s}px "Share Tech Mono", monospace`; ctx.fillStyle = WHITE;
    ctx.fillText(fmtDist(pr.dist), x, y + 42 * s);
    // distance arc ticks
    ctx.strokeStyle = color; ctx.globalAlpha = 0.8; ctx.lineWidth = 1.4 * s;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + Math.PI / 4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * r * 2.25, y + Math.sin(a) * r * 2.25);
      ctx.lineTo(x + Math.cos(a) * r * 2.85, y + Math.sin(a) * r * 2.85);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // off-screen / behind arrow
    let dx = pr.csx, dy = -pr.csy;
    if (!pr.inFront) { dx = pr.csx; dy = Math.abs(pr.csx) * 0.45 + Math.abs(pr.csy) + 0.75; }
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const rx = Math.min(W * 0.36, 420 * s), ry = Math.min(H * 0.33, 285 * s);
    const x = cx + dx * rx, y = cy + dy * ry;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.save(); ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(16 * s, 0); ctx.lineTo(-6 * s, -10 * s); ctx.lineTo(-1 * s, 0); ctx.lineTo(-6 * s, 10 * s); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `600 ${10.5 * s}px "Share Tech Mono", monospace`; ctx.fillStyle = color;
    ctx.fillText(`${labelPrefix} ${String(index + 1).padStart(2, '0')}`, 0, 24 * s);
    ctx.font = `500 ${10 * s}px "Share Tech Mono", monospace`; ctx.fillStyle = WHITE;
    ctx.fillText(fmtDist(pr.dist), 0, 39 * s);
    ctx.restore();
  }
}

function drawSecondaryMarkers(ctx, W, H, s, camera, markers) {
  if (!markers) return;
  for (const m of markers) {
    _v.set(m.x, m.y, m.z);
    const pr = projectPoint(_v, camera, W, H);
    if (!pr.inFront || pr.dist < 60) continue;
    if (pr.x < 40 || pr.x > W - 40 || pr.y < 110 || pr.y > H - 120) continue;
    const col = m.color || CY_DIM;
    ctx.save();
    ctx.globalAlpha = 0.8;
    ctx.strokeStyle = col; ctx.lineWidth = 1.4 * s; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, 5 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pr.x - 9 * s, pr.y); ctx.lineTo(pr.x - 5 * s, pr.y); ctx.moveTo(pr.x + 5 * s, pr.y); ctx.lineTo(pr.x + 9 * s, pr.y); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `500 ${10 * s}px "Share Tech Mono", monospace`;
    ctx.fillText(`${m.label}  ${fmtDist(pr.dist)}`, pr.x, pr.y - 15 * s);
    ctx.restore();
  }
}

function drawRadar(ctx, W, H, s, d) {
  const R = d.touchMode ? 68 : 82 * s + 8;
  const x = d.touchMode ? 24 + R : 26 + R;
  const y = d.touchMode ? H - 190 - R : H - 26 - R;
  const range = d.radarRange || 8500;
  const k = (R - 4) / range;
  const flight = d.flight;
  const px = flight.position.x, pz = flight.position.z;
  const radarHdg = d.radarNorthUp ? 0 : flight.heading * Math.PI / 180;
  ctx.save();
  // backing
  const grd = ctx.createRadialGradient(x, y, R * 0.1, x, y, R);
  grd.addColorStop(0, 'rgba(8,22,34,0.72)'); grd.addColorStop(1, 'rgba(4,11,18,0.6)');
  ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
  ctx.strokeStyle = 'rgba(116,236,255,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, R - 1, 0, Math.PI * 2); ctx.clip();
  // rings & axes
  ctx.strokeStyle = 'rgba(116,236,255,0.17)'; ctx.lineWidth = 1;
  for (const f of [0.33, 0.66]) { ctx.beginPath(); ctx.arc(x, y, R * f, 0, Math.PI * 2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x - R, y); ctx.lineTo(x + R, y); ctx.moveTo(x, y - R); ctx.lineTo(x, y + R); ctx.stroke();
  // sweep
  const sweep = (performance.now() * 0.0009) % (Math.PI * 2);
  for (let kk = 0; kk < 9; kk++) {
    const a = sweep - kk * 0.075;
    ctx.strokeStyle = `rgba(116,236,255,${0.26 - kk * 0.028})`; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(a) * R, y - Math.cos(a) * R); ctx.stroke();
  }
  // north-up world features
  const toMap = (wx, wz) => [x + (wx - px) * k, y + (wz - pz) * k];
  // runway
  let [rx0, rz0] = toMap(RUNWAY.x, RUNWAY.z - 1250), [rx1, rz1] = toMap(RUNWAY.x, RUNWAY.z + 1250);
  ctx.strokeStyle = 'rgba(236,250,255,0.75)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(rx0, rz0); ctx.lineTo(rx1, rz1); ctx.stroke();
  // city footprint
  const [ccx, ccy] = toMap(CITY.x, CITY.z);
  ctx.strokeStyle = 'rgba(255,179,71,0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.arc(ccx, ccy, CITY.radius * k, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255,179,71,0.6)'; ctx.font = `500 ${7.5}px "Share Tech Mono", monospace`; ctx.textAlign = 'center';
  ctx.fillText('NEO-CYPRESS', ccx, ccy - CITY.radius * k - 5);
  // gates
  const pts = d.gatePoints || [];
  for (let i = 0; i < pts.length; i++) {
    const g = pts[i];
    const [gx, gy] = toMap(g.x, g.z);
    if (Math.hypot(gx - x, gy - y) > R - 5) continue;
    const active = i === d.gateIndex;
    const passed = i < d.gateIndex;
    ctx.beginPath();
    if (active) {
      const rr = 5 + Math.sin(performance.now() * 0.006) * 1.2;
      ctx.fillStyle = '#7df4ff'; ctx.strokeStyle = '#7df4ff'; ctx.lineWidth = 1.4;
      ctx.moveTo(gx, gy - rr); ctx.lineTo(gx + rr, gy); ctx.lineTo(gx, gy + rr); ctx.lineTo(gx - rr, gy); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(gx, gy, rr + 4, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.fillStyle = passed ? 'rgba(141,255,176,0.45)' : 'rgba(116,236,255,0.45)';
      ctx.arc(gx, gy, 2.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  // player triangle (heading: 0 = north/up)
  ctx.translate(x, y); ctx.rotate(radarHdg);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(5.5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.rotate(-radarHdg);
  // heading-up rotating ring labels N/E/S/W
  ctx.font = `600 ${8}px "Share Tech Mono", monospace`; ctx.fillStyle = 'rgba(180,230,250,0.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const labels = ['N', 'E', 'S', 'W'];
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 - radarHdg;
    ctx.fillText(labels[i], Math.sin(a) * (R - 11), -Math.cos(a) * (R - 11));
  }
  ctx.restore();
  // outer labels
  ctx.fillStyle = CY_DIM; ctx.font = '500 9px "Share Tech Mono", monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('TAC RADAR', x - R + 2, y - R - 7);
  ctx.textAlign = 'right';
  ctx.fillText(`RNG ${Math.round(range / 1000)}KM`, x + R - 2, y - R - 7);
  ctx.restore();
}

export function drawHud(ctx, W, H, d) {
  ctx.clearRect(0, 0, W, H);
  if (!d || !d.flight) return;
  const flight = d.flight;
  const s = clamp(Math.min(W / 1440, H / 860), 0.5, 1.2);
  const cx = W * 0.5;
  const cy = H * 0.455;

  ctx.lineCap = 'round';
  // --- target markers first (under the primary symbology) -----------------
  if (d.gatePoints && d.gateIndex >= 0 && d.gateIndex < d.gatePoints.length) {
    drawGateMarker(ctx, W, H, cx, cy, s, d.camera, d.gatePoints[d.gateIndex], d.gateIndex, d.gatePoints.length, d.gateColor, d.gateLabel || 'GATE');
  }
  drawPitchLadder(ctx, cx, cy, s, flight, d.cameraMode);
  drawBankScale(ctx, cx, cy, s, flight);
  drawReticle(ctx, cx, cy, s, flight, d.camera, W, H, d);
  drawCompass(ctx, W, cx, 18 * s, s, flight.heading, d.cameraMode);
  drawSpeedTape(ctx, cx, cy, s, d);
  drawAltTape(ctx, cx, cy, s, d);
  drawSecondaryMarkers(ctx, W, H, s, d.camera, d.markers);
  drawRadar(ctx, W, H, s, d);

  // mission target callout near the top (below compass)
  if (d.gatePoints && d.gateIndex >= 0 && d.gateIndex < d.gatePoints.length) {
    const g = d.gatePoints[d.gateIndex];
    const dist = Math.hypot(g.x - flight.position.x, g.y - flight.position.y, g.z - flight.position.z);
    if (dist < 900) {
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = AMBER; ctx.font = `600 ${11 * s}px "Share Tech Mono", monospace`;
      ctx.fillText('ALIGN WITH GATE', cx, 104 * s);
      ctx.restore();
    }
  }
}
