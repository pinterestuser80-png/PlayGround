// Hand-built wavefront geometry for the stealth fighter. No primitive-only assembly:
// the fuselage is a chined loft, wings and fins are lofted airfoils with control cuts.
import * as THREE from 'three';
import { clamp, lerp } from './noise.js';

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const vlerp = (a, b, t) => a.clone().lerp(b, t);

export function fuseStations() {
  // [z, topY, botY, topW, chineW, chineY, botW]
  return [
    [-9.45, 0.02, -0.06, 0.025, 0.035, -0.045, 0.025],
    [-9.15, 0.10, -0.14, 0.12, 0.17, -0.06, 0.11],
    [-8.55, 0.21, -0.25, 0.32, 0.45, -0.08, 0.28],
    [-7.65, 0.34, -0.38, 0.58, 0.80, -0.10, 0.48],
    [-6.65, 0.46, -0.48, 0.82, 1.10, -0.10, 0.65],
    [-5.45, 0.57, -0.57, 1.00, 1.40, -0.14, 0.80],
    [-4.05, 0.67, -0.63, 1.12, 1.63, -0.16, 0.92],
    [-2.45, 0.75, -0.69, 1.20, 1.84, -0.18, 1.02],
    [-0.85, 0.81, -0.74, 1.30, 2.03, -0.20, 1.12],
    [1.0, 0.82, -0.78, 1.42, 2.13, -0.20, 1.18],
    [3.0, 0.78, -0.78, 1.50, 2.06, -0.18, 1.18],
    [5.0, 0.72, -0.72, 1.55, 1.93, -0.14, 1.06],
    [6.8, 0.64, -0.64, 1.45, 1.73, -0.10, 0.95],
    [8.3, 0.56, -0.56, 1.28, 1.53, -0.08, 0.82],
    [9.25, 0.50, -0.50, 1.12, 1.36, -0.06, 0.72],
  ];
}

export function fuseTopAt(z) {
  const st = fuseStations();
  if (z <= st[0][0]) return st[0][1];
  for (let i = 0; i < st.length - 1; i++) {
    if (z >= st[i][0] && z <= st[i + 1][0]) {
      const t = (z - st[i][0]) / (st[i + 1][0] - st[i][0]);
      return lerp(st[i][1], st[i + 1][1], t);
    }
  }
  return st[st.length - 1][1];
}

function sectionPoints(s, strip) {
  const [, topY, botY, topW, chineW, chineY, botW] = s;
  const shY = chineY + (topY - chineY) * 0.52;
  const bshY = chineY - 0.04 + (botY - (chineY - 0.04)) * 0.52;
  if (strip === 'top') {
    return [
      [-chineW, chineY], [-topW * 0.88, shY], [-topW, topY], [0, topY + 0.075],
      [topW, topY], [topW * 0.88, shY], [chineW, chineY],
    ];
  }
  if (strip === 'bottom') {
    return [
      [-chineW * 0.98, chineY - 0.045], [-botW * 0.9, bshY], [-botW, botY], [0, botY - 0.065],
      [botW, botY], [botW * 0.9, bshY], [chineW * 0.98, chineY - 0.045],
    ];
  }
  if (strip === 'sideL') {
    return [[-chineW, chineY], [-(chineW + 0.02) * 0.985, (chineY + chineY - 0.045) * 0.5 - 0.02], [-chineW * 0.98, chineY - 0.045]];
  }
  return [[chineW, chineY], [(chineW + 0.02) * 0.985, (chineY + chineY - 0.045) * 0.5 - 0.02], [chineW * 0.98, chineY - 0.045]];
}

export function buildFuselageGeometry(stations = fuseStations(), opts = {}) {
  const zStart = opts.zStart ?? -10, zSpan = opts.zSpan ?? 20, uRepeat = opts.uRepeat ?? 2.4;
  const positions = [], uvs = [], indices = [];
  let vOff = 0;

  const addStrip = (strip, flip) => {
    const cols = sectionPoints(stations[0], strip).length;
    const rows = stations.length;
    const base = positions.length / 3;
    for (let r = 0; r < rows; r++) {
      const s = stations[r];
      const pts = sectionPoints(s, strip);
      const u = ((s[0] - zStart) / zSpan) * uRepeat;
      for (let c = 0; c < cols; c++) {
        positions.push(pts[c][0], pts[c][1], s[0]);
        uvs.push(u, vOff + (c / (cols - 1)) * 0.52);
      }
    }
    for (let r = 0; r < rows - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const a = base + r * cols + c;
        const b = base + (r + 1) * cols + c;
        const d = base + r * cols + c + 1;
        const e = base + (r + 1) * cols + c + 1;
        if (flip) { indices.push(a, d, b, d, e, b); }
        else { indices.push(a, b, d, d, b, e); }
      }
    }
    vOff += 0.28;
  };

  addStrip('top', false);       // +Y
  addStrip('bottom', true);     // -Y
  addStrip('sideL', true);      // -X
  addStrip('sideR', false);     // +X
  // end caps (nose tip and tail closing) so the body is watertight from behind
  const closeEnd = (sIndex, front) => {
    const s = stations[sIndex];
    const ring = [...sectionPoints(s, 'top'), ...sectionPoints(s, 'bottom').reverse()];
    const cx = 0, cy = (s[1] + s[2]) / 2, cz = s[0];
    const centerIdx = positions.length / 3;
    positions.push(cx, cy, cz); uvs.push(0.5, 0.5);
    const start = positions.length / 3;
    ring.forEach(([x, y]) => { positions.push(x, y, cz); uvs.push(0.5 + x * 0.1, 0.5 + y * 0.1); });
    for (let i = 0; i < ring.length; i++) {
      const a = start + i, b = start + ((i + 1) % ring.length);
      if (front) indices.push(centerIdx, a, b); else indices.push(centerIdx, b, a);
    }
  };
  closeEnd(0, true);
  closeEnd(stations.length - 1, false);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function radomeStations() {
  const st = fuseStations();
  const cutZ = -7.55;
  const out = st.filter((s) => s[0] < cutZ);
  // interpolate a station exactly at cutZ
  let s0 = st[0], s1 = st[1];
  for (let i = 0; i < st.length - 1; i++) if (st[i][0] <= cutZ && st[i + 1][0] >= cutZ) { s0 = st[i]; s1 = st[i + 1]; }
  const t = (cutZ - s0[0]) / (s1[0] - s0[0]);
  const mid = s0.map((v, i) => lerp(v, s1[i], t));
  out.push(mid);
  return out;
}

export function buildCanopyGeometry() {
  const stations = [];
  let z = -6.35;
  const profile = [
    [-6.55, 0.08, 0.02], [-6.2, 0.28, 0.24], [-5.75, 0.48, 0.50], [-5.1, 0.61, 0.74],
    [-4.35, 0.655, 0.86], [-3.6, 0.62, 0.80], [-2.9, 0.54, 0.62], [-2.3, 0.40, 0.40], [-1.75, 0.18, 0.13],
  ];
  for (const [pz, w, h] of profile) stations.push({ z: pz, w, h, base: fuseTopAt(pz) - 0.08 });
  const cols = 17, rows = stations.length;
  const positions = [], uvs = [], indices = [];
  for (let r = 0; r < rows; r++) {
    const s = stations[r];
    for (let c = 0; c < cols; c++) {
      const a = -Math.PI / 2 + (c / (cols - 1)) * Math.PI;
      const x = s.w * Math.sin(a);
      const y = s.base + s.h * Math.pow(Math.max(0, Math.cos(a)), 0.82);
      positions.push(x, y, s.z);
      uvs.push((x / 1.4 + 0.5), 0.5 + s.z * 0.12);
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c, b = (r + 1) * cols + c, d = r * cols + c + 1, e = (r + 1) * cols + c + 1;
      indices.push(a, d, b, d, e, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  // returns geometry and sampling helpers for the canopy sill curves
  const edgePoint = (r, side) => {
    const s = stations[clamp(r, 0, rows - 1)];
    return V3(side * s.w, s.base + 0.015, s.z);
  };
  const bowPoint = (rFrac, sideX) => {
    // points along a cross-section bow at a fractional row for frame tubing
    const f = clamp(rFrac, 0, rows - 1); const i0 = Math.floor(f), i1 = Math.min(rows - 1, i0 + 1), t = f - i0;
    const z = lerp(stations[i0].z, stations[i1].z, t), w = lerp(stations[i0].w, stations[i1].w, t), h = lerp(stations[i0].h, stations[i1].h, t), base = lerp(stations[i0].base, stations[i1].base, t);
    const a = sideX * Math.PI * 0.47;
    return V3(w * Math.sin(a), base + h * Math.pow(Math.max(0, Math.cos(a)), 0.82) + 0.018, z);
  };
  return { geometry: g, edgePoint, bowPoint, rows };
}

// Lofted airfoil surface. p: {rootLE, rootTE, tipLE, tipTE, thickRoot, thickTip, hint}
// opts: {u0,u1,v0,v1,chordSeg,spanSeg,pivot,capStart,capEnd,uv:[ou,ov], thicknessScale}
export function buildAirfoilSurface(p, opts = {}) {
  const u0 = opts.u0 ?? 0, u1 = opts.u1 ?? 1, v0 = opts.v0 ?? 0, v1 = opts.v1 ?? 1;
  const uSeg = opts.spanSeg ?? 3, vSeg = opts.chordSeg ?? 6;
  const shift = opts.pivot ? opts.pivot.clone() : V3(0, 0, 0);
  const tScale = opts.thicknessScale ?? 1;

  const pt = (u, v) => {
    const le = vlerp(p.rootLE, p.tipLE, u);
    const te = vlerp(p.rootTE, p.tipTE, u);
    return vlerp(le, te, v);
  };
  const spanDir = pt(1, 0.3).sub(pt(0, 0.3)).normalize();
  const chordDir = pt(0.5, 0.8).sub(pt(0.5, 0.2)).normalize();
  let N = new THREE.Vector3().crossVectors(spanDir, chordDir).normalize();
  if (N.dot(p.hint) < 0) N.multiplyScalar(-1);
  const orient = new THREE.Vector3().crossVectors(spanDir, chordDir).dot(N) >= 0;

  const thickAt = (u, v) => {
    const env = Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(clamp(v, 0, 1), 0.62))), 1.0);
    return lerp(p.thickRoot, p.thickTip, clamp(u, 0, 1)) * env * tScale;
  };
  const pointAt = (u, v, side) => {
    const c = pt(u, v);
    const t = thickAt(u, v) * (side === 0 ? 1 : 0.82);
    return c.clone().addScaledVector(N, side === 0 ? t : -t).sub(shift);
  };

  const positions = [], uvs = [], indices = [];
  const oU = opts.uv ? opts.uv[0] : 0.13, oV = opts.uv ? opts.uv[1] : 0.21;
  const gridCount = (uSeg + 1) * (vSeg + 1);
  // side 0 = top (+N), side 1 = bottom (-N)
  for (let side = 0; side < 2; side++) {
    const base = positions.length / 3;
    for (let j = 0; j <= vSeg; j++) {
      const v = lerp(v0, v1, j / vSeg);
      for (let i = 0; i <= uSeg; i++) {
        const u = lerp(u0, u1, i / uSeg);
        const P = pointAt(u, v, side);
        positions.push(P.x, P.y, P.z);
        uvs.push(oU + (u - u0) * 1.15 + (opts.uvU || 0), oV + (v - v0) * 0.95 + (opts.uvV || 0));
      }
    }
    for (let j = 0; j < vSeg; j++) {
      for (let i = 0; i < uSeg; i++) {
        const a = base + j * (uSeg + 1) + i;
        const b = a + 1;                    // +u
        const c = a + (uSeg + 1);           // +v
        const d = c + 1;
        // standard order (a,b,c) has normal span × chord
        const topIsStandard = (side === 0) === orient;
        if (topIsStandard) indices.push(a, b, c, b, d, c);
        else indices.push(a, c, b, b, c, d);
      }
    }
  }

  // Span-edge caps: connect top and bottom grids at root and/or tip.
  const addCap = (u, outwardSign) => {
    const outDir = (outwardSign > 0 ? spanDir.clone() : spanDir.clone().negate());
    const capBase = positions.length / 3;
    for (let side = 0; side < 2; side++) {
      for (let j = 0; j <= vSeg; j++) {
        const v = lerp(v0, v1, j / vSeg);
        const P = pointAt(u, v, side);
        positions.push(P.x, P.y, P.z);
        uvs.push(oU + 0.04, oV + (v - v0) * 0.95);
      }
    }
    const row = vSeg + 1;
    for (let j = 0; j < vSeg; j++) {
      const t0 = capBase + j, t1 = capBase + j + 1, b0 = capBase + row + j, b1 = capBase + row + j + 1;
      const tris = [[t0, b0, t1], [t1, b0, b1]];
      for (const tri of tris) {
        const A = V3(positions[tri[0] * 3], positions[tri[0] * 3 + 1], positions[tri[0] * 3 + 2]);
        const B = V3(positions[tri[1] * 3], positions[tri[1] * 3 + 1], positions[tri[1] * 3 + 2]);
        const C = V3(positions[tri[2] * 3], positions[tri[2] * 3 + 1], positions[tri[2] * 3 + 2]);
        const n = new THREE.Vector3().crossVectors(B.clone().sub(A), C.clone().sub(A));
        if (n.dot(outDir) >= 0) indices.push(tri[0], tri[1], tri[2]);
        else indices.push(tri[0], tri[2], tri[1]);
      }
    }
  };
  if (opts.capStart) addCap(u0, -1);
  if (opts.capEnd) addCap(u1, 1);

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  void gridCount;
  return g;
}

export function planformPivot(p, u, v) {
  return vlerp(vlerp(p.rootLE, p.tipLE, u), vlerp(p.rootTE, p.tipTE, u), v);
}

// Angular intake cowl, built from an extruded side-profile with bevels.
export function buildIntakeCowlGeometry(depth = 3.4) {
  const shape = new THREE.Shape();
  shape.moveTo(0.0, -0.46);
  shape.lineTo(0.55, -0.40);
  shape.lineTo(0.92, 0.16);
  shape.lineTo(0.36, 0.42);
  shape.lineTo(0.0, 0.28);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 1, steps: 1, curveSegments: 1 });
  g.computeVertexNormals();
  return g;
}

// Dark inner mouth of an intake (trapezoid, faces -Z).
export function buildIntakeMouthGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0.04, -0.36); shape.lineTo(0.48, -0.31); shape.lineTo(0.78, 0.12); shape.lineTo(0.33, 0.32); shape.lineTo(0.04, 0.2); shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

export function buildNacelleGeometry(length = 5.4) {
  const g = new THREE.CylinderGeometry(0.6, 0.7, length, 16, 1, true);
  g.rotateX(Math.PI / 2); // along Z, wider toward -Z
  // assign planar-ish UVs
  const pos = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    uv.setXY(i, 0.35 + z * 0.05, 0.4 + x * 0.12);
  }
  g.computeVertexNormals();
  return g;
}
