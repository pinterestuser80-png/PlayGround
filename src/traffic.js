// Ambient city traffic, pedestrians and traffic-stop target management.
import * as THREE from 'three';
import { BLOCK, GRID_MIN, GRID_MAX, ROAD_Y, roadHalf, clamp, angleLerp, pick } from './data.js';
import { createVehicle, civilianSpec, updateVehicleVisuals } from './models-vehicle.js';
import { createHuman, animateHuman, randomCivilian } from './models-human.js';
import { VEH_COLORS, VEH_MAKES, STREETS, VIOLATIONS } from './calls.js';
import { randomPerson, makePlate, randomVehicleRecord, colorHexToName } from './state.js';

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const inBounds = (i, j) => i >= GRID_MIN && i <= GRID_MAX && j >= GRID_MIN && j <= GRID_MAX;
const isSignal = (i, j) => Math.abs(i) <= 2 && Math.abs(j) <= 2;
const wrapAngle = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class TrafficSystem {
  constructor(world, scene) {
    this.world = world; this.scene = scene;
    this.cars = []; this.peds = [];
    this.spawnCars(12);
    // Pedestrians are managed by AmbientSystem (sidewalk graph, crosswalks, bus commuters).
  }

  spawnCars(n, opts = {}) {
    let made = 0, attempts = 0;
    const tries = Math.max(n * 14, 60);
    while (made < n && attempts++ < tries) {
      const roll = Math.random();
      const cls = roll < 0.44 ? 'sedan' : roll < 0.68 ? 'suv' : roll < 0.84 ? 'pickup' : 'van';
      const colorHex = pick(VEH_COLORS);
      const spec = civilianSpec({ cls, paint: colorHex });
      const root = createVehicle(spec, { npc: true });
      const colorName = colorHexToName(colorHex);
      const record = randomVehicleRecord({ plate: makePlate(), color: colorName, cls });
      const [make, model] = pick(VEH_MAKES);
      record.make = make; record.model = `${make} ${model}`;
      let i0, j0, dir, ni, nj, guard = 0;
      do {
        i0 = Math.floor(Math.random() * (GRID_MAX - GRID_MIN + 1)) + GRID_MIN;
        j0 = Math.floor(Math.random() * (GRID_MAX - GRID_MIN + 1)) + GRID_MIN;
        dir = pick(DIRS);
        ni = clamp(i0 + dir[0], GRID_MIN, GRID_MAX); nj = clamp(j0 + dir[1], GRID_MIN, GRID_MAX);
      } while ((ni === i0 && nj === j0) && guard++ < 8);
      if (ni === i0 && nj === j0) { root.removeFromParent(); continue; }
      const t = 0.15 + Math.random() * 0.65;
      const nx = i0 * BLOCK + (ni - i0) * BLOCK * t, nz = j0 * BLOCK + (nj - j0) * BLOCK * t;
      const right = [-dir[1], dir[0]];
      const car = {
        root, spec, record, driver: randomPerson(), colorName,
        x: nx + right[0] * 3.1, z: nz + right[1] * 3.1, yaw: Math.atan2(dir[0], dir[1]), speed: 0,
        cruise: 9.2 + Math.random() * 4.8, cur: { i: i0, j: j0 }, next: { i: ni, j: nj },
        pulledOver: false, pullDone: false, pull: null, lastYaw: 0, stuckT: 0,
        plannedNext: null, turn: 0, extra: !!opts.extra,
      };
      // keep the immediate player spawn area clear
      if (Math.hypot(car.x + 150, car.z + 196) < 16) { root.removeFromParent(); continue; }
      root.position.set(car.x, ROAD_Y, car.z); root.rotation.y = car.yaw;
      this.scene.add(root);
      this.cars.push(car);
      made++;
    }
    return made;
  }

  spawnPeds(n) {
    const good = new Set(['downtown', 'commercial', 'park', 'station', 'hospital', 'mall', 'residential']);
    const blocks = this.world.blocks.filter(b => good.has(b.district));
    if (!blocks.length) return;
    for (let k = 0; k < n; k++) {
      const b = pick(blocks);
      const civic = Math.random() < 0.22;
      const styleOpts = {};
      if (civic && Math.random() < 0.5) { styleOpts.phone = true; }
      const look = randomCivilian(styleOpts);
      const root = createHuman(look);
      root.userData.look.phone = !!styleOpts.phone;
      const pad = 2.6;
      const rx0 = b.x0 - pad, rx1 = b.x1 + pad, rz0 = b.z0 - pad, rz1 = b.z1 + pad;
      const w = rx1 - rx0, d = rz1 - rz0, perim = 2 * (w + d);
      const ped = {
        root, look, rx0, rx1, rz0, rz1, w, d, perim,
        t: Math.random() * perim, speed: 1.15 + Math.random() * 0.55, dir: Math.random() < 0.5 ? 1 : -1, pauseT: 0, yaw: 0,
      };
      this.placePed(ped, 0, true);
      root.position.y = 0.19;
      this.scene.add(root);
      this.peds.push(ped);
    }
  }

  pedPerimeterPoint(p, t) {
    const tt = ((t % p.perim) + p.perim) % p.perim;
    if (tt < p.w) return { x: p.rx0 + tt, z: p.rz0 };
    if (tt < p.w + p.d) return { x: p.rx1, z: p.rz0 + (tt - p.w) };
    if (tt < 2 * p.w + p.d) return { x: p.rx1 - (tt - p.w - p.d), z: p.rz1 };
    return { x: p.rx0, z: p.rz1 - (tt - 2 * p.w - p.d) };
  }
  placePed(p, dt, snap = false) {
    const a = this.pedPerimeterPoint(p, p.t);
    const b = this.pedPerimeterPoint(p, p.t + 0.6 * p.dir);
    if (!snap) {
      const dx = b.x - a.x, dz = b.z - a.z;
      if (dx * dx + dz * dz > 0.0001) p.yaw = Math.atan2(dx, dz);
    } else {
      const dx = b.x - a.x, dz = b.z - a.z;
      p.yaw = Math.atan2(dx, dz);
    }
    p.root.position.x = a.x; p.root.position.z = a.z; p.root.rotation.y = p.yaw;
  }

  // Returns the best traffic-stop candidate near the player's patrol vehicle.
  findStopCandidate(px, pz, yaw, maxD = 32) {
    let best = null, bestScore = Infinity;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    for (const car of this.cars) {
      if (car.pulledOver) continue;
      const dx = car.x - px, dz = car.z - pz, d = Math.hypot(dx, dz);
      if (d > maxD || d < 4) continue;
      const dot = (dx * fx + dz * fz) / d;
      if (dot < -0.15 && d > 13) continue;
      const score = d - dot * 8;
      if (score < bestScore) { bestScore = score; best = car; }
    }
    return best;
  }

  startPullOver(car, playerPos, playerYaw) {
    if (!car || car.pulledOver) return false;
    const dirX = Math.sin(car.yaw), dirZ = Math.cos(car.yaw);
    let tx, tz;
    if (Math.abs(dirX) >= Math.abs(dirZ)) {
      const line = clamp(Math.round(car.z / BLOCK), GRID_MIN, GRID_MAX);
      const half = roadHalf(line);
      const rightZ = dirX >= 0 ? 1 : -1;
      tx = car.x + Math.sign(dirX || 1) * 6.5;
      tz = line * BLOCK + rightZ * (half - 2.5);
    } else {
      const line = clamp(Math.round(car.x / BLOCK), GRID_MIN, GRID_MAX);
      const half = roadHalf(line);
      const rightX = dirZ >= 0 ? -1 : 1;
      tx = line * BLOCK + rightX * (half - 2.5);
      tz = car.z + Math.sign(dirZ || 1) * 6.5;
    }
    // Move target along road a bit so the stop occurs on the shoulder ahead
    const tgt = { x: tx, z: tz };
    this.world.resolveCircle(tgt, 1.2);
    car.pulledOver = true; car.pullDone = false;
    car.pull = { x0: car.x, z0: car.z, y0: car.yaw, tx: tgt.x, tz: tgt.z, t: 0, dur: 2.3, axisYaw: car.yaw };
    return true;
  }

  releaseCar(car) {
    if (!car) return;
    car.pulledOver = false; car.pullDone = false; car.pull = null; car.speed = 0; car.plannedNext = null; car.turn = 0;
    const i = clamp(Math.round(car.x / BLOCK), GRID_MIN, GRID_MAX);
    const j = clamp(Math.round(car.z / BLOCK), GRID_MIN, GRID_MAX);
    car.cur = { i, j };
    const dir = pick(DIRS);
    let ni = i + dir[0], nj = j + dir[1];
    if (!inBounds(ni, nj)) { ni = i - dir[0]; nj = j - dir[1]; }
    car.next = { i: ni, j: nj };
    car.x = clamp(car.x, -700, 700); car.z = clamp(car.z, -700, 700);
  }

  makeStopRecord(car) {
    const v = [...VIOLATIONS].sort(() => Math.random() - 0.5).slice(0, Math.random() < 0.45 ? 2 : 1);
    const flags = {
      registration: Math.random() < 0.26 ? 'Expired — 4 months' : 'Valid',
      insurance: Math.random() < 0.16 ? 'Lapsed — no active policy' : 'Valid',
      license: Math.random() < 0.1 ? 'Suspended' : 'Valid',
      warrants: Math.random() < 0.17 ? pick(['Failure to Appear — Harris County', 'Outstanding traffic warrant', 'Probation violation warrant']) : null,
    };
    return {
      vehicle: { ...car.record, color: car.colorName },
      driver: car.driver || (car.driver = randomPerson()),
      violations: v,
      flags,
      docs: false, queried: false, miranda: false,
      resolved: false, outcome: null, notes: [], time: Date.now(),
      location: this.roadLabel(car.x, car.z),
    };
  }

  roadLabel(x, z) {
    const ix = clamp(Math.round(x / BLOCK), GRID_MIN, GRID_MAX), jz = clamp(Math.round(z / BLOCK), GRID_MIN, GRID_MAX);
    const dv = Math.abs(x - ix * BLOCK), dh = Math.abs(z - jz * BLOCK);
    const street = dv < dh ? STREETS[(Math.abs(ix * 5 + jz * 3 + 7)) % STREETS.length] : STREETS[(Math.abs(jz * 7 + ix * 2 + 3)) % STREETS.length];
    return `${street} near ${Math.abs(Math.round(x / 10) * 10)} block, Houston, TX`;
  }

  update(dt, player, opts = {}) {
    const night = !!opts.night, wet = !!opts.wet;
    const pPos = player.pos, pInVeh = player.inVehicle, pSpeed = player.speed || 0;
    const pFx = Math.sin(player.yaw || 0), pFz = Math.cos(player.yaw || 0);

    // ---- cars ----
    for (const car of this.cars) {
      const vInfo = car.root.userData.vehicle;
      if (car.pulledOver) {
        const pl = car.pull;
        if (pl && !car.pullDone) {
          pl.t = Math.min(1, pl.t + dt / pl.dur);
          const e = pl.t * pl.t * (3 - 2 * pl.t);
          car.x = pl.x0 + (pl.tx - pl.x0) * e; car.z = pl.z0 + (pl.tz - pl.z0) * e;
          car.yaw = angleLerp(pl.y0, pl.axisYaw, e); car.speed = 0;
          if (pl.t >= 1) { car.pullDone = true; }
          updateVehicleVisuals(car.root, dt, { speed: 2, steer: 0.2 * Math.sin(e * Math.PI), braking: pl.t > 0.2, night: night || wet, emergency: false, doorOpen: false, trunkOpen: false });
        } else {
          car.speed = 0;
          updateVehicleVisuals(car.root, dt, { speed: 0, steer: 0, braking: false, night: night || wet, emergency: false });
        }
        car.root.position.set(car.x, ROAD_Y, car.z); car.root.rotation.y = car.yaw;
        continue;
      }

      const dirX = car.next.i - car.cur.i, dirZ = car.next.j - car.cur.j;
      const rightX = -dirZ, rightZ = dirX;
      const lane = 3.1;
      const tx = car.next.i * BLOCK + rightX * lane, tz = car.next.j * BLOCK + rightZ * lane;
      const dx = tx - car.x, dz = tz - car.z, dist = Math.hypot(dx, dz);
      const desiredYaw = dist > 0.01 ? Math.atan2(dx, dz) : car.yaw;
      let targetSpeed = car.cruise;

      // red lights: if approaching intersection node, check signal for travel axis
      const axisNS = Math.abs(dirZ) > Math.abs(dirX);
      const nx = car.next.i * BLOCK, nz = car.next.j * BLOCK;
      const distToNode = Math.hypot(nx - car.x, nz - car.z);
      if (isSignal(car.next.i, car.next.j) && distToNode < 22) {
        const st = this.world.signalState; const light = axisNS ? st.ns : st.ew;
        if (light === 'red' || (light === 'yellow' && distToNode > 9)) targetSpeed = 0;
      }
      // plan the turn before the intersection so indicators blink in advance
      if (distToNode < 28 && !car.plannedNext) {
        const back = { i: car.next.i - dirX, j: car.next.j - dirZ };
        const options = DIRS.map(([di, dj]) => ({ i: car.next.i + di, j: car.next.j + dj })).filter(n => inBounds(n.i, n.j) && !(n.i === back.i && n.j === back.j));
        if (options.length) {
          const straight = options.find(n => n.i === car.next.i + dirX && n.j === car.next.j + dirZ);
          const r = Math.random();
          car.plannedNext = (straight && r < 0.58) ? straight : pick(options);
          const ndx = car.plannedNext.i - car.next.i, ndz = car.plannedNext.j - car.next.j;
          const cross = dirX * ndz - dirZ * ndx;
          car.turn = cross > 0.5 ? 1 : cross < -0.5 ? -1 : 0;
        } else car.plannedNext = { ...back };
      }
      // yield to emergency vehicle running lights/siren nearby
      const emergency = !!opts.emergency;
      {
        const ddx = pPos.x - car.x, ddz = pPos.z - car.z, dd = Math.hypot(ddx, ddz);
        const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
        const ahead = ddx * fx + ddz * fz;
        if (emergency && dd < 20) targetSpeed = 0;
        else if (ahead > 0 && ahead < (pInVeh ? 13 : 7) && Math.abs(ddx * fz - ddz * fx) < 2.4 && dd < 15) targetSpeed = 0;
      }
      // yield to city buses ahead
      if (this.ambient) {
        const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
        for (const bus of this.ambient.buses) {
          const ox = bus.x - car.x, oz = bus.z - car.z;
          const ahead = ox * fx + oz * fz, side = Math.abs(ox * fz - oz * fx);
          if (ahead > 0 && ahead < 14 && side < 3.0) targetSpeed = Math.min(targetSpeed, Math.max(0, (ahead - 9) * 1.6));
        }
      }
      // yield to cars ahead
      for (const other of this.cars) {
        if (other === car || other.pulledOver) continue;
        const ox = other.x - car.x, oz = other.z - car.z; if (Math.abs(ox) > 12 || Math.abs(oz) > 12) continue;
        const dd = Math.hypot(ox, oz); if (dd > 10) continue;
        const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
        const ahead = ox * fx + oz * fz, side = Math.abs(ox * fz - oz * fx);
        if (ahead > 0 && side < 2.2 && dd < 9) targetSpeed = Math.min(targetSpeed, Math.max(0, (dd - 5) * 2));
      }

      // steer & speed
      const yawErr = wrapAngle(desiredYaw - car.yaw);
      car.yaw += clamp(yawErr, -1, 1) * Math.min(1, dt * (2.6 + car.speed * 0.12));
      const accel = targetSpeed > car.speed ? 3.6 : 7.5;
      car.speed += clamp(targetSpeed - car.speed, -accel * dt, accel * dt);
      car.x += Math.sin(car.yaw) * car.speed * dt;
      car.z += Math.cos(car.yaw) * car.speed * dt;

      if (dist < 2.6) {
        // advance to the next node
        car.cur = { ...car.next };
        const back = { i: car.cur.i - dirX, j: car.cur.j - dirZ };
        let next = car.plannedNext;
        if (!next || next.i === back.i && next.j === back.j) {
          const options = DIRS.map(([di, dj]) => ({ i: car.cur.i + di, j: car.cur.j + dj })).filter(n => inBounds(n.i, n.j) && !(n.i === back.i && n.j === back.j));
          if (!options.length) next = { ...back };
          else {
            const straight = options.find(n => n.i === car.cur.i + dirX && n.j === car.cur.j + dirZ);
            const r = Math.random();
            next = straight && r < 0.58 ? straight : pick(options);
          }
        }
        car.next = next; car.plannedNext = null;
      }
      car.root.position.set(car.x, ROAD_Y, car.z); car.root.rotation.y = car.yaw;
      const steerVis = clamp(yawErr * 0.6, -0.5, 0.5);
      const signal = distToNode < 24 && car.turn !== 0 && car.speed > 0.5;
      updateVehicleVisuals(car.root, dt, {
        speed: car.speed, steer: steerVis, braking: targetSpeed < car.speed - 0.6, night: night || wet,
        emergency: false, doorOpen: false, trunkOpen: false, turnL: signal && car.turn < 0, turnR: signal && car.turn > 0,
      });
      if (vInfo) vInfo.lights.on = night || wet;
    }

    // ---- pedestrians ----
    for (const p of this.peds) {
      let speed = p.speed;
      if (p.pauseT > 0) { p.pauseT -= dt; speed = 0; }
      else if (Math.random() < dt * 0.025) p.pauseT = 1.5 + Math.random() * 2.5;
      // brief pause if player stands directly in front
      const pdx = pPos.x - p.root.position.x, pdz = pPos.z - p.root.position.z, pd = Math.hypot(pdx, pdz);
      if (pd < 1.1 && !pInVeh) speed = 0;
      p.t += speed * p.dir * dt;
      this.placePed(p, dt);
      p.root.position.y = 0.19;
      const mode = speed > 0.1 ? 'walk' : 'idle';
      animateHuman(p.root, dt, speed, mode);
    }

    // ---- ambient city life (buses, crosswalk pedestrians, commuters) ----
    if (this.ambient) this.ambient.update(dt, player, opts);
  }

  // Offset positions of scene props etc. are handled elsewhere.
  dispose() {
    for (const c of this.cars) c.root.removeFromParent();
    for (const p of this.peds) p.root.removeFromParent();
    this.cars.length = 0; this.peds.length = 0;
  }
}

export function disposeObject(root) {
  if (!root) return;
  root.removeFromParent();
  root.traverse?.(o => {
    if (o.isMesh) {
      if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose?.();
    }
  });
}
