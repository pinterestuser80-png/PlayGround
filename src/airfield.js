// Vanguard Airbase: detailed runway, taxiways, hangars, control tower, lighting.
import * as THREE from 'three';
import { RUNWAY, mulberry32 } from './noise.js';
import { getGlowTexture as getAirGlow } from './aircraftTextures.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
}

function runwayTexture() {
  const W = 512, H = 2048;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const S = H;
  // asphalt base
  ctx.fillStyle = '#30343a'; ctx.fillRect(0, 0, W, S);
  // asphalt grain and repair patches
  const rng = mulberry32(991);
  for (let i = 0; i < 9000; i++) {
    const g = 38 + Math.floor(rng() * 30);
    ctx.fillStyle = `rgba(${g},${g + 2},${g + 5},${0.12 + rng() * 0.25})`;
    ctx.fillRect(rng() * W, rng() * S, 1 + rng() * 3, 1 + rng() * 3);
  }
  for (let i = 0; i < 22; i++) {
    ctx.fillStyle = `rgba(${rng() > 0.5 ? '20,22,26' : '70,74,80'},0.15)`;
    ctx.fillRect(rng() * W, rng() * S, 20 + rng() * 80, 30 + rng() * 160);
  }
  // tire rubber TDZ marks
  for (const z of [S * 0.075, S * 0.925]) {
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(8,9,11,${0.05 + rng() * 0.12})`;
      ctx.fillRect(rng() * W, z - 70 + rng() * 150, 5 + rng() * 18, 4 + rng() * 22);
    }
  }
  const white = '#d9ddd8', yellow = '#d7b548';
  ctx.fillStyle = white;
  // edge stripes
  const edge = 20;
  ctx.fillRect(edge, 70, 5, S - 140); ctx.fillRect(W - edge - 5, 70, 5, S - 140);
  // centerline dashes
  for (let y = 260; y < S - 260; y += 120) ctx.fillRect(W / 2 - 3, y, 6, 68);
  // side bands (yellow) near edges
  ctx.fillStyle = 'rgba(205,176,60,0.75)';
  ctx.fillRect(46, 110, 3, S - 220); ctx.fillRect(W - 49, 110, 3, S - 220);

  // Threshold piano keys + numbers at both ends
  const drawThreshold = (yBase, dir, label) => {
    ctx.fillStyle = white;
    // piano keys
    for (let i = 0; i < 8; i++) {
      const x = 52 + i * 53;
      ctx.fillRect(x, yBase, 27, 92);
    }
    // runway designator
    ctx.save();
    ctx.translate(W / 2, yBase + dir * 175);
    ctx.scale(1, dir);
    ctx.font = '900 126px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 0);
    ctx.restore();
  };
  // top of texture (v=0) maps to z=-1250 (north end): runway 18
  drawThreshold(58, 1, '18');
  // bottom of texture maps to z=+1250 (south end): runway 36 (approach end)
  ctx.save(); ctx.translate(0, S); ctx.scale(1, -1); drawThreshold(58, 1, '36'); ctx.restore();

  // Touchdown zone markings (aiming blocks + paired stripes) at both ends
  const drawTdz = (fromY, dir) => {
    ctx.fillStyle = white;
    // aiming point blocks
    for (const sx of [-108, 86]) {
      ctx.fillRect(W / 2 + sx, fromY + dir * 250, 22, 108);
    }
    // touchdown zone stripes
    for (let k = 0; k < 3; k++) {
      for (const sx of [-120, 86]) {
        for (let s = 0; s < 3; s++) {
          ctx.fillRect(W / 2 + sx, fromY + dir * (400 + k * 105), 22, 58);
          ctx.fillRect(W / 2 + sx + 156, fromY + dir * (400 + k * 105), 22, 58);
        }
      }
    }
  };
  drawTdz(58, 1);
  ctx.save(); ctx.translate(0, S); ctx.scale(1, -1); drawTdz(58, 1); ctx.restore();

  // subtle wear down the center
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0.25)'); grad.addColorStop(0.12, 'rgba(0,0,0,0)');
  grad.addColorStop(0.88, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, S);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

function apronTexture() {
  const W = 512, H = 1024;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#3b4046'; ctx.fillRect(0, 0, W, H);
  const rng = mulberry32(4711);
  // concrete slab grid
  ctx.strokeStyle = 'rgba(15,18,22,0.38)'; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (let i = 0; i < 5000; i++) {
    const g = 45 + Math.floor(rng() * 40);
    ctx.fillStyle = `rgba(${g},${g + 3},${g + 6},${0.08 + rng() * 0.15})`;
    ctx.fillRect(rng() * W, rng() * H, 2 + rng() * 5, 2 + rng() * 5);
  }
  // yellow taxi lines
  ctx.strokeStyle = 'rgba(222,188,66,0.9)'; ctx.lineWidth = 8; ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(0, H * 0.5); ctx.lineTo(W * 0.72, H * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W * 0.72, H * 0.1); ctx.lineTo(W * 0.72, H * 0.9); ctx.stroke();
  ctx.strokeStyle = 'rgba(222,188,66,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(W * 0.72, H * 0.5); ctx.lineTo(W - 10, H * 0.5); ctx.stroke();
  // parking boxes
  for (let k = 0; k < 3; k++) {
    const y = H * (0.2 + k * 0.24);
    ctx.strokeStyle = 'rgba(220,220,215,0.72)'; ctx.lineWidth = 4;
    ctx.strokeRect(W * 0.78, y - 70, 95, 140);
    ctx.fillStyle = 'rgba(225,190,72,0.95)';
    ctx.fillRect(W * 0.79, y - 66, 90, 8);
  }
  // "APRON 01" marking
  ctx.fillStyle = 'rgba(230,232,228,0.75)'; ctx.font = '900 54px Arial, sans-serif';
  ctx.save(); ctx.translate(W * 0.18, H * 0.42); ctx.rotate(-Math.PI / 2); ctx.fillText('VANGUARD 01', 0, 0); ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

function concreteTexture(base = '#7a807f', seed = 1) {
  const c = makeCanvas(256, 256), ctx = c.getContext('2d');
  ctx.fillStyle = base; ctx.fillRect(0, 0, 256, 256);
  const rng = mulberry32(seed);
  for (let i = 0; i < 1200; i++) {
    const g = rng();
    ctx.fillStyle = g > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(rng() * 256, rng() * 256, 2 + rng() * 8, 1 + rng() * 3);
  }
  // panel seams
  ctx.strokeStyle = 'rgba(20,22,25,0.35)'; ctx.lineWidth = 2;
  for (let k = 0; k < 4; k++) { const p = k * 64 + 20; ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 256); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(256, p); ctx.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

function windowStripTexture(lit = true) {
  const c = makeCanvas(256, 64), ctx = c.getContext('2d');
  ctx.fillStyle = '#0b131a'; ctx.fillRect(0, 0, 256, 64);
  const rng = mulberry32(lit ? 28 : 29);
  for (let i = 0; i < 16; i++) {
    const on = lit && rng() > 0.25;
    ctx.fillStyle = on ? (rng() > 0.5 ? '#ffd792' : '#bfe6ff') : '#13303f';
    ctx.fillRect(5 + i * 16, 16, 10, 30);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildAirfield(scene) {
  const group = new THREE.Group(); group.name = 'vanguard-airbase';
  const y = RUNWAY.y;
  const rwTex = runwayTexture();
  const asphalt = new THREE.MeshStandardMaterial({ map: rwTex, roughness: 0.88, metalness: 0.06 });
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(60, 2500), asphalt);
  runway.rotation.x = -Math.PI / 2; runway.position.set(0, y + 0.07, 0); runway.receiveShadow = true; group.add(runway);

  // shoulders
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0x34383a, roughness: 0.96, metalness: 0.02 });
  const shoulder = new THREE.Mesh(new THREE.PlaneGeometry(82, 2560), shoulderMat);
  shoulder.rotation.x = -Math.PI / 2; shoulder.position.set(0, y + 0.035, 0); shoulder.receiveShadow = true; group.add(shoulder);

  // asphalt/plateau unseen underlay just beyond the runway edges to hide terrain transition
  // apron & taxiway
  const apronTex = apronTexture();
  const apron = new THREE.Mesh(new THREE.PlaneGeometry(440, 950), new THREE.MeshStandardMaterial({ map: apronTex, roughness: 0.9, metalness: 0.05 }));
  apron.rotation.x = -Math.PI / 2; apron.position.set(292, y + 0.06, -260); apron.receiveShadow = true; group.add(apron);

  // taxiway connector from runway to apron
  const taxiMat = new THREE.MeshStandardMaterial({ color: 0x33383e, roughness: 0.9, metalness: 0.05 });
  const taxi = new THREE.Mesh(new THREE.PlaneGeometry(80, 32), taxiMat);
  taxi.rotation.x = -Math.PI / 2; taxi.position.set(86, y + 0.055, 40); group.add(taxi);
  const taxiLine = new THREE.Mesh(new THREE.PlaneGeometry(80, 0.7), new THREE.MeshBasicMaterial({ color: 0xd7b548 }));
  taxiLine.rotation.x = -Math.PI / 2; taxiLine.position.set(86, y + 0.075, 40); group.add(taxiLine);

  // --- Hangars -------------------------------------------------------------
  const concrete = concreteTexture('#70767a', 11);
  concrete.repeat.set(3, 2);
  const hangarMat = new THREE.MeshStandardMaterial({ map: concrete, color: 0x9aa1a4, roughness: 0.74, metalness: 0.35 });
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x1b242d, roughness: 0.48, metalness: 0.65, envMapIntensity: 1.1 });
  const stripeTex = windowStripTexture(true);
  const beaconMat = new THREE.SpriteMaterial({ map: getAirGlow(), color: 0xff3b2f, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.9 });
  const beacons = [];
  for (let i = 0; i < 3; i++) {
    const z = -210 - i * 155;
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 92, 22, 1, false), hangarMat);
    roof.rotation.x = Math.PI / 2; roof.scale.y = 0.78; // scale local Y before rotation? mesh.scale applies in local axes: local Y is cylinder axis AFTER rotation? scale is local pre-rotation: y axis is length, so scale.length=0.78 undesired
    roof.rotation.x = Math.PI / 2; roof.scale.set(1, 1, 0.74);
    roof.position.set(258, y + 2, z); roof.castShadow = true; roof.receiveShadow = true; group.add(roof);
    // front door (faces +Z)
    const door = new THREE.Mesh(new THREE.PlaneGeometry(38, 24), doorMat);
    door.position.set(258, y + 12, z + 46.2); group.add(door);
    for (let k = -3; k <= 3; k++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.5, 23, 0.35), new THREE.MeshStandardMaterial({ color: 0x2e3740, roughness: 0.5, metalness: 0.5 }));
      rib.position.set(258 + k * 5.4, y + 12, z + 46.5); group.add(rib);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(46, 2.4, 2), new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: 0.65, metalness: 0.4 }));
    lintel.position.set(258, y + 25.2, z + 45.8); group.add(lintel);
    const labelCanvas = makeCanvas(256, 48), lctx = labelCanvas.getContext('2d');
    lctx.fillStyle = '#1a222a'; lctx.fillRect(0, 0, 256, 48); lctx.fillStyle = '#d8dee3'; lctx.font = '800 30px Arial'; lctx.textAlign = 'center'; lctx.fillText(`HANGAR 0${i + 1}`, 128, 35);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(18, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(labelCanvas), toneMapped: true }));
    label.material.map.colorSpace = THREE.SRGBColorSpace;
    label.position.set(258, y + 28.4, z + 46.4); group.add(label);
    const beacon = new THREE.Sprite(beaconMat); beacon.position.set(258, y + 25.5, z + 46.8); beacon.scale.setScalar(2.2); group.add(beacon); beacons.push(beacon);
  }

  // --- Control tower -------------------------------------------------------
  const towerX = 150, towerZ = 20;
  const towerMat = new THREE.MeshStandardMaterial({ map: concreteTexture('#878d8f', 7), roughness: 0.75, metalness: 0.2 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 7.4, 42, 10, 1), towerMat);
  shaft.position.set(towerX, y + 21, towerZ); shaft.castShadow = true; group.add(shaft);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 5.6, 3.2, 10, 1), towerMat);
  ring.position.set(towerX, y + 43, towerZ); group.add(ring);
  const cabMat = new THREE.MeshPhysicalMaterial({ color: 0x0f202b, roughness: 0.08, metalness: 0.7, envMapIntensity: 1.8, emissive: 0x123040, emissiveIntensity: 0.35 });
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(9, 7.4, 7.2, 12, 1), cabMat);
  cab.position.set(towerX, y + 48.5, towerZ); group.add(cab);
  const cabWindows = new THREE.Mesh(new THREE.CylinderGeometry(9.08, 7.5, 2.2, 12, 1, true), new THREE.MeshBasicMaterial({ map: windowStripTexture(true), transparent: true, side: THREE.DoubleSide, toneMapped: false }));
  cabWindows.position.set(towerX, y + 49.3, towerZ); group.add(cabWindows);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 9.5, 1.3, 12, 1), new THREE.MeshStandardMaterial({ color: 0x2d343a, roughness: 0.55, metalness: 0.6 }));
  roof.position.set(towerX, y + 53, towerZ); group.add(roof);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 14, 6), new THREE.MeshStandardMaterial({ color: 0x7d858b, roughness: 0.4, metalness: 0.8 }));
  mast.position.set(towerX, y + 60.5, towerZ); group.add(mast);
  const towerBeacon = new THREE.Sprite(beaconMat); towerBeacon.position.set(towerX, y + 68.2, towerZ); towerBeacon.scale.setScalar(2.8); group.add(towerBeacon); beacons.push(towerBeacon);

  // rotating radar
  const radar = new THREE.Group(); radar.position.set(towerX, y + 56.2, towerZ);
  const radarDish = new THREE.Mesh(new THREE.BoxGeometry(11, 2.4, 0.5), new THREE.MeshStandardMaterial({ color: 0xa6adb1, roughness: 0.45, metalness: 0.7 }));
  radarDish.position.set(4.2, 0, 0); radarDish.rotation.y = 0.25; radar.add(radarDish);
  const radarPost = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 3.2, 8), new THREE.MeshStandardMaterial({ color: 0x4c545a, roughness: 0.5, metalness: 0.7 }));
  radarPost.position.set(4.2, -1.2, 0); radar.add(radarPost);
  group.add(radar);

  // --- Support buildings / fuel farm --------------------------------------
  const bldgMat = new THREE.MeshStandardMaterial({ color: 0x5b6368, roughness: 0.82, metalness: 0.22 });
  const winMat = new THREE.MeshBasicMaterial({ map: windowStripTexture(true), toneMapped: false });
  const makeBlock = (x, z, w, h, d, mat = bldgMat, addWindows = true) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); b.position.set(x, y + h / 2, z); b.castShadow = true; b.receiveShadow = true; group.add(b);
    if (addWindows) {
      for (const s of [1, -1]) {
        const wnd = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.8, Math.min(1.8, h * 0.2)), winMat);
        wnd.position.set(x, y + h * 0.55, z + s * (d / 2 + 0.03)); if (s < 0) wnd.rotation.y = Math.PI; group.add(wnd);
      }
    }
    return b;
  };
  makeBlock(120, -330, 44, 11, 20); makeBlock(120, -430, 34, 9, 20); makeBlock(372, -640, 52, 15, 26); makeBlock(398, 150, 30, 10, 18);
  // ops building with glass front (near tower)
  makeBlock(240, 80, 46, 17, 26, new THREE.MeshStandardMaterial({ color: 0x69727a, roughness: 0.55, metalness: 0.45 }), false);
  const opsGlass = new THREE.Mesh(new THREE.PlaneGeometry(38, 9), cabMat.clone());
  opsGlass.position.set(240, y + 10.5, 93.2); group.add(opsGlass);
  // fuel tanks
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xb9bcb8, roughness: 0.5, metalness: 0.55 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 13, 16, 1), tankMat);
    tank.position.set(430 + j * 15.5, y + 6.5, -170 + i * 15); tank.castShadow = true; group.add(tank);
  }
  // perimeter fence posts (instanced)
  const postGeo = new THREE.CylinderGeometry(0.08, 0.08, 3.2, 4);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x3e454a, roughness: 0.6, metalness: 0.6 });
  const posts = new THREE.InstancedMesh(postGeo, postMat, 120);
  const m4 = new THREE.Matrix4();
  let pc = 0;
  for (let k = 0; k < 44; k++) { m4.makeTranslation(-420, y + 1.6, -1450 + k * 68); posts.setMatrixAt(pc++, m4); }
  for (let k = 0; k < 44; k++) { m4.makeTranslation(520, y + 1.6, -1450 + k * 68); posts.setMatrixAt(pc++, m4); }
  for (let k = 0; k < 16; k++) { m4.makeTranslation(-420 + k * 62, y + 1.6, -1480); posts.setMatrixAt(pc++, m4); }
  for (let k = 0; k < 16; k++) { m4.makeTranslation(-420 + k * 62, y + 1.6, 1520); posts.setMatrixAt(pc++, m4); }
  posts.count = pc; posts.instanceMatrix.needsUpdate = true; group.add(posts);

  // --- Runway & approach lighting (instanced emissive spheres) -------------
  const lightGeo = new THREE.SphereGeometry(0.44, 6, 5);
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0xfff2cf, toneMapped: false });
  const edgeCount = 2 * Math.floor(2500 / 55) + 2;
  const edgeLights = new THREE.InstancedMesh(lightGeo, edgeMat, edgeCount + 8);
  let li = 0;
  for (let iz = 0; iz <= Math.floor(2500 / 55); iz++) {
    const z = -1220 + iz * 55;
    for (const sx of [-31.2, 31.2]) { m4.makeTranslation(sx, y + 0.5, z); edgeLights.setMatrixAt(li++, m4); }
  }
  // threshold bars
  for (let k = -3; k <= 3; k++) { m4.makeTranslation(k * 7, y + 0.45, 1252); edgeLights.setMatrixAt(li++, m4); }
  edgeLights.count = li; edgeLights.instanceMatrix.needsUpdate = true; group.add(edgeLights);

  const redMat = new THREE.MeshBasicMaterial({ color: 0xff4238, toneMapped: false });
  const greenMat = new THREE.MeshBasicMaterial({ color: 0x42ff84, toneMapped: false });
  const threshNorth = new THREE.InstancedMesh(lightGeo, redMat, 8);
  for (let k = 0; k < 8; k++) { m4.makeTranslation(-28 + k * 8, y + 0.5, -1220); threshNorth.setMatrixAt(k, m4); }
  group.add(threshNorth);
  const threshSouth = new THREE.InstancedMesh(lightGeo, greenMat, 8);
  for (let k = 0; k < 8; k++) { m4.makeTranslation(-28 + k * 8, y + 0.5, 1220); threshSouth.setMatrixAt(k, m4); }
  group.add(threshSouth);

  // Approach lighting system (ALSF) extending 420m south of RWY 36
  const appMat = new THREE.MeshBasicMaterial({ color: 0xfff4dc, toneMapped: false });
  const appLights = new THREE.InstancedMesh(lightGeo, appMat, 50);
  let ai = 0;
  for (let k = 0; k < 10; k++) {
    const z = 1290 + k * 42;
    for (const ox of [-6, 6, -18, 18, -30, 30]) { if (ai < 50) { m4.makeTranslation(ox, y + 0.5, z); appLights.setMatrixAt(ai++, m4); } }
    // centerline strobes (white -> red at the far end)
    if (ai < 50) { m4.makeTranslation(0, y + 0.5, z + 15); appLights.setMatrixAt(ai++, m4); }
  }
  appLights.count = ai; appLights.instanceMatrix.needsUpdate = true; group.add(appLights);
  // approach light stanchions
  const stanchionMat = new THREE.MeshStandardMaterial({ color: 0x2e3338, roughness: 0.8 });
  for (const z of [1300, 1385, 1470, 1555]) {
    for (const x of [-18, 18]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.2, 5), stanchionMat);
      pole.position.set(x, y + 0.6, z); group.add(pole);
    }
  }

  // Ground floodlight glows around apron (sprites)
  const glowMat = new THREE.SpriteMaterial({ map: getAirGlow(), color: 0xffe2b4, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55 });
  for (const [gx, gz] of [[90, -120], [110, -360], [110, -560], [420, -400], [420, -650], [110, 60]]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 22, 6), new THREE.MeshStandardMaterial({ color: 0x444c52, roughness: 0.7, metalness: 0.5 }));
    mast.position.set(gx, y + 11, gz); group.add(mast);
    const gl = new THREE.Sprite(glowMat); gl.position.set(gx, y + 22.5, gz); gl.scale.setScalar(15); group.add(gl);
    const lum = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 0.8), new THREE.MeshBasicMaterial({ color: 0xfff0d0, toneMapped: false }));
    lum.position.set(gx, y + 22.4, gz); group.add(lum);
  }

  // Windsock near threshold
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 9, 6), new THREE.MeshStandardMaterial({ color: 0xbfc4c6, roughness: 0.6, metalness: 0.4 }));
  pole.position.set(-48, y + 4.5, 1150); group.add(pole);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(1.1, 5.2, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xff7b2e, roughness: 0.8, side: THREE.DoubleSide }));
  sock.rotation.z = -Math.PI / 2; sock.position.set(-45.2, y + 8.2, 1150); group.add(sock);
  const sock2 = new THREE.Mesh(new THREE.ConeGeometry(1.12, 1.2, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.8, side: THREE.DoubleSide }));
  sock2.rotation.z = -Math.PI / 2; sock2.position.set(-48.0, y + 8.2, 1150); group.add(sock2);

  scene.add(group);

  const update = (t) => {
    radar.rotation.y = t * 0.65;
    const blink = (Math.sin(t * 2.4) > 0.2) ? 0.95 : 0.15;
    for (const b of beacons) b.material.opacity = 0.25 + 0.65 * blink;
    sock.rotation.y = Math.sin(t * 0.8) * 0.12; sock2.rotation.y = sock.rotation.y;
  };
  return { group, update };
}
