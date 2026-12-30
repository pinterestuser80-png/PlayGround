// Semi-realistic jet flight dynamics: thrust/drag/lift, inertia, stall, ground roll,
// takeoff/landing, crosswind turbulence and structural stress.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, onRunway, onAirbaseApron, heightAt, RUNWAY, DEG } from './noise.js';

const UP = new THREE.Vector3(0, 1, 0);
const FWD = new THREE.Vector3(0, 0, -1);
const RIGHT = new THREE.Vector3(1, 0, 0);
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
const wrapAngle = (a) => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};

export class FlightModel {
  constructor(spec) {
    this.spec = spec;
    this.position = new THREE.Vector3();
    this.quaternion = new THREE.Quaternion();
    this.velocity = new THREE.Vector3();
    this.rate = { pitch: 0, yaw: 0, roll: 0 };
    this.ctl = { pitch: 0, roll: 0, yaw: 0 };
    this.throttleTarget = 0;
    this.throttle = 0;
    this.abHeld = false;
    this.ab = 0;
    this.gearDown = true;
    this.gearT = 1;
    this.gearAnimating = false;
    this.brake = 0;
    this.onGround = false;
    this.groundPitch = 0;
    this.hdg = 0; // radians, 0 = north (-Z), positive = clockwise / east
    this.speed = 0;
    this.mach = 0;
    this.aoa = 0;
    this.gLoad = 1;
    this.stall = 0;
    this.stalled = false;
    this.health = 100;
    this.damage = 0;
    this.crashed = false;
    this.crashReason = '';
    this.airTime = 0;
    this.touchdownSink = 0;
    this.turbulence = 0;
    this.wind = { x: 0, z: 0 };
    this.events = [];
    this.time = 0;
    this.overspeed = false;
    this.rollAccum = 0;
    this.pitchAccum = 0;
    this.lastRateRoll = 0;
    this.lastRatePitch = 0;
    this.topSpeed = 0;
    this.maxG = 0;
    this.distance = 0;
    this.landings = 0;
    this.crosswind = 0;
    this.wasAb = 0;
  }

  resetCommon() {
    this.velocity.set(0, 0, 0);
    this.rate = { pitch: 0, yaw: 0, roll: 0 };
    this.ctl = { pitch: 0, roll: 0, yaw: 0 };
    this.throttleTarget = 0; this.throttle = 0; this.abHeld = false; this.ab = 0;
    this.gearDown = true; this.gearT = 1; this.gearAnimating = false; this.brake = 0;
    this.onGround = false; this.groundPitch = 0; this.hdg = 0;
    this.speed = 0; this.mach = 0; this.aoa = 0; this.gLoad = 1; this.stall = 0; this.stalled = false;
    this.health = 100; this.damage = 0; this.crashed = false; this.crashReason = ''; this.airTime = 0;
    this.touchdownSink = 0; this.turbulence = 0; this.wind = { x: 0, z: 0 }; this.events = [];
    this.overspeed = false; this.rollAccum = 0; this.pitchAccum = 0; this.topSpeed = 0; this.maxG = 0; this.distance = 0;
    this.landings = 0; this.crosswind = 0; this.wasAb = 0;
  }

  // Start parked on the runway threshold, ready for take-off.
  placeOnRunway({ x = 0, z = 860, headingDeg = 0, throttle = 0 } = {}) {
    this.resetCommon();
    this.onGround = true; this.hdg = headingDeg * DEG; this.groundPitch = 0;
    this.position.set(x, RUNWAY.y + 1.86, z);
    this.quaternion.setFromEuler(new THREE.Euler(0, -this.hdg, 0, 'YXZ'));
    this.gearDown = true; this.gearT = 1; this.throttleTarget = throttle; this.throttle = throttle;
  }

  // Start airborne at cruise speed.
  placeInAir({ x = 0, y = 500, z = 1500, headingDeg = 0, speed = 210, gearDown = false, throttle = 0.72, pitchDeg = 0, rollDeg = 0 } = {}) {
    this.resetCommon();
    this.onGround = false; this.hdg = wrapAngle(headingDeg * DEG);
    this.position.set(x, y, z);
    this.groundPitch = pitchDeg * DEG;
    const pitchRad = pitchDeg * DEG, rollRad = rollDeg * DEG;
    this.quaternion.setFromEuler(new THREE.Euler(pitchRad, -this.hdg, rollRad, 'YXZ'));
    const fwd = FWD.clone().applyQuaternion(this.quaternion);
    this.velocity.copy(fwd).multiplyScalar(speed);
    this.speed = speed;
    this.gearDown = gearDown; this.gearT = gearDown ? 1 : 0;
    this.throttleTarget = throttle; this.throttle = throttle;
    this.airTime = 5;
  }

  toggleGear() {
    if (this.crashed) return false;
    if (this.onGround && this.speed > 25) {
      this.events.push({ type: 'denied', text: 'WEIGHT ON WHEELS — GEAR RETRACTION INHIBITED' });
      return false;
    }
    this.gearDown = !this.gearDown;
    this.gearAnimating = true;
    this.events.push({ type: 'gear', down: this.gearDown });
    return true;
  }

  toggleAB(force) {
    this.abHeld = force === undefined ? !this.abHeld : !!force;
  }

  crash(reason) {
    if (this.crashed) return;
    this.crashed = true;
    this.crashReason = reason;
    this.health = 0;
    this.events.push({ type: 'crash', reason });
  }

  // Main integration step. input: {pitch, roll, yaw, throttleDelta, ab, brake, sens}
  update(dt, input = {}, env = {}) {
    dt = Math.min(Math.max(dt, 0.0001), 0.05);
    this.time += dt;
    const spec = this.spec;
    const turb = env.turbulence ?? this.turbulence ?? 0.12;
    const wind = env.wind || this.wind || { x: 0, z: 0 };
    this.turbulence = turb; this.wind = wind;
    this.crosswind = wind.x || 0;
    if (this.crashed) { this.speed = this.velocity.length(); return; }

    // ----- control smoothing & throttle spooling -----
    const sens = input.sens ?? 1;
    const inPitch = clamp((input.pitch || 0) * sens, -1, 1);
    const inRoll = clamp((input.roll || 0) * sens, -1, 1);
    const inYaw = clamp((input.yaw || 0) * sens, -1, 1);
    const attack = 10, release = 7;
    this.ctl.pitch = damp(this.ctl.pitch, inPitch, inPitch !== 0 && Math.sign(inPitch) === Math.sign(this.ctl.pitch) ? attack : release, dt);
    this.ctl.roll = damp(this.ctl.roll, inRoll, inRoll !== 0 && Math.sign(inRoll) === Math.sign(this.ctl.roll) ? attack : release, dt);
    this.ctl.yaw = damp(this.ctl.yaw, inYaw, 9, dt);

    const throttleDelta = input.throttleDelta || 0;
    this.throttleTarget = clamp(this.throttleTarget + throttleDelta * dt * 0.82, 0, 1);
    this.abHeld = !!input.ab;
    if (this.abHeld) this.throttleTarget = Math.max(this.throttleTarget, 0.94);
    if (input.ab === false && input.throttleDelta === 0) this.throttleTarget = Math.min(this.throttleTarget, 0.92);
    const tRate = this.throttleTarget > this.throttle ? 0.58 : 0.72;
    this.throttle = clamp(this.throttle + Math.sign(this.throttleTarget - this.throttle) * Math.min(Math.abs(this.throttleTarget - this.throttle), tRate * dt), 0, 1);
    const abTarget = this.abHeld && this.throttle > 0.8 ? 1 : 0;
    this.ab = damp(this.ab, abTarget, abTarget ? 5 : 3.2, dt);
    if (this.ab > 0.2 && this.wasAb <= 0.2) this.events.push({ type: 'afterburner' });
    this.wasAb = this.ab;
    this.brake = damp(this.brake, input.brake ? 1 : 0, 8, dt);

    // gear animation
    if (this.gearAnimating) {
      const target = this.gearDown ? 1 : 0;
      this.gearT = clamp(this.gearT + Math.sign(target - this.gearT) * dt / 1.6, 0, 1);
      if (Math.abs(this.gearT - target) < 0.002) { this.gearT = target; this.gearAnimating = false; this.events.push({ type: 'gearStop', down: this.gearDown }); }
    }

    if (this.onGround) this.updateGround(dt, turb, wind);
    else this.updateAir(dt, turb, wind);

    // Derived flight data
    const fwd = FWD.clone().applyQuaternion(this.quaternion);
    const up = UP.clone().applyQuaternion(this.quaternion);
    const right = RIGHT.clone().applyQuaternion(this.quaternion);
    this.forward = fwd; this.up = up; this.right = right;
    this.speed = this.velocity.length();
    this.topSpeed = Math.max(this.topSpeed, this.speed);
    const rho = Math.exp(-Math.max(this.position.y, 0) / 9500);
    this.mach = this.speed / (340 * Math.sqrt(Math.max(0.25, rho)) * 0.86 + 30);
    this.pitchAngle = Math.asin(clamp(fwd.y, -1, 1));
    this.bankAngle = Math.atan2(-right.y, up.y);
    this.heading = ((Math.atan2(fwd.x, -fwd.z) / DEG) + 360) % 360;
    this.gLoad = this.gLoad || 1;
  }

  updateAir(dt, turb, wind) {
    const spec = this.spec;
    const pos = this.position, vel = this.velocity;
    const prevSpeed = vel.length();
    this.airTime += dt;
    let fwd = FWD.clone().applyQuaternion(this.quaternion);
    let up = UP.clone().applyQuaternion(this.quaternion);

    // Angle of attack (velocity relative to nose)
    _q.copy(this.quaternion).invert();
    const lv = vel.clone().applyQuaternion(_q);
    this.aoa = Math.atan2(-lv.y, Math.max(2, -lv.z));

    // Stall model
    const lowSpeed = 1 - smoothstep(spec.stallSpeed * 0.80, spec.stallSpeed * 1.06, prevSpeed);
    const highAoa = smoothstep(0.36, 0.62, this.aoa) * (1 - smoothstep(170, 230, prevSpeed)) * (1 - smoothstep(spec.stallSpeed * 1.5, spec.stallSpeed * 2.2, prevSpeed));
    const stall = clamp(Math.max(lowSpeed, highAoa), 0, 1);
    if (stall > 0.5 && this.stall <= 0.5) this.events.push({ type: 'stall' });
    this.stall = damp(this.stall, stall, 5, dt);
    this.stalled = this.stall > 0.45;

    // Control authority envelope
    const stallAuth = 1 - 0.62 * this.stall;
    const speedPitchScale = clamp(260 / Math.max(prevSpeed, 135), 0.5, 1.12);
    const speedRollScale = clamp(330 / Math.max(prevSpeed, 150), 0.62, 1.1);
    const baseAuth = clamp((prevSpeed - spec.stallSpeed * 0.35) / (spec.stallSpeed * 1.15), 0.1, 1.0);
    const authPitch = baseAuth * stallAuth * speedPitchScale;
    const authRoll = baseAuth * stallAuth * speedRollScale;
    const authYaw = baseAuth * stallAuth * clamp(280 / Math.max(prevSpeed, 140), 0.5, 1.0);

    // Turbulence noise (smooth pseudo-random)
    const t = this.time;
    const nRoll = Math.sin(t * 1.73 + 0.4) * 0.6 + Math.sin(t * 3.11 + 1.2) * 0.3 + Math.sin(t * 5.7) * 0.1;
    const nPitch = Math.sin(t * 1.29 + 2.1) * 0.65 + Math.sin(t * 2.87 + 0.3) * 0.35;
    const nYaw = Math.sin(t * 1.63 + 4.2) * 0.7 + Math.sin(t * 3.7 + 2.0) * 0.3;
    const turbAuth = clamp(prevSpeed / 160, 0.25, 1.2);
    const turbRoll = turb * 0.055 * nRoll * turbAuth;
    const turbPitch = turb * 0.032 * nPitch * turbAuth;
    const turbYaw = turb * 0.018 * nYaw * turbAuth;

    // Stall nose-drop and wing rock
    const stallPitch = -this.stall * 0.48 * (1 - Math.abs(this.ctl.pitch) * 0.35);
    const stallRoll = this.stall * 0.28 * Math.sin(t * 5.3 + 1.1);

    const pitchTarget = this.ctl.pitch * spec.pitchRate * authPitch + stallPitch + turbPitch;
    const rollTarget = this.ctl.roll * spec.rollRate * authRoll + stallRoll + turbRoll;
    const yawTarget = this.ctl.yaw * spec.yawRate * authYaw + turbYaw + this.stall * 0.08 * Math.sin(t * 2.2);

    this.rate.pitch = damp(this.rate.pitch, pitchTarget, 7.5, dt);
    this.rate.roll = damp(this.rate.roll, rollTarget, 8.5, dt);
    this.rate.yaw = damp(this.rate.yaw, yawTarget, 6.5, dt);

    // Apply rotation: +pitch = nose up, +yaw(right) = -Y, +roll(right) = -Z
    _e.set(this.rate.pitch * dt, -this.rate.yaw * dt, -this.rate.roll * dt, 'XYZ');
    _q.setFromEuler(_e);
    this.quaternion.multiply(_q).normalize();

    // Accumulate aerobatic rotations for mission objectives
    this.rollAccum += this.rate.roll * dt;
    this.pitchAccum += this.rate.pitch * dt;

    fwd = FWD.clone().applyQuaternion(this.quaternion);
    up = UP.clone().applyQuaternion(this.quaternion);

    // Coordinated bank-to-turn: a banked wing converts lift into a horizontal turn even
    // without stick input (pull back for a tighter turn). The flight path follows the nose.
    if (up.y > 0.12 && prevSpeed > 35) {
      const bSin = clamp(up.x / Math.hypot(up.x, up.y), -0.94, 0.94);
      const bCos = Math.sqrt(1 - bSin * bSin);
      const turnRate = clamp((9.81 * (bSin / bCos)) / Math.max(prevSpeed, 75), -0.5, 0.5) * 3.0 * (1 - 0.55 * this.stall);
      if (Math.abs(turnRate) > 1e-4) {
        const a = -turnRate * dt; // right bank (bSin > 0) => clockwise heading => negative Y rotation
        _q.setFromAxisAngle(UP, a);
        this.quaternion.premultiply(_q).normalize();
        const cs = Math.cos(a), sn = Math.sin(a);
        const vx = vel.x, vz = vel.z;
        vel.x = vx * cs + vz * sn;
        vel.z = -vx * sn + vz * cs;
        fwd = FWD.clone().applyQuaternion(this.quaternion);
        up = UP.clone().applyQuaternion(this.quaternion);
      }
    }

    // Environment factors
    const rho = Math.exp(-Math.max(pos.y, 0) / 9500);
    const thrustFactor = 0.74 + 0.26 * rho;
    const dragFactor = 0.55 + 0.45 * rho;
    const speed = prevSpeed;
    const milPower = 0.045 + 0.955 * Math.pow(this.throttle, 1.08);
    const abMult = 1 + this.ab * (spec.ab - 1);
    let thrustAccel = spec.maxThrust * milPower * abMult * thrustFactor;
    if (this.onGround) thrustAccel *= 1.0;

    // Drag (base + gear + speedbrake + induced AoA)
    const gearDrag = 1 + this.gearT * 0.38;
    const speedBrakeDrag = 1 + this.brake * 0.9;
    const inducedDrag = 1 + Math.min(1.2, Math.abs(this.aoa) * 1.4) + this.stall * 0.55;
    const dragAccel = spec.dragK * dragFactor * speed * speed * gearDrag * speedBrakeDrag * inducedDrag;

    // Linear accelerations
    vel.addScaledVector(fwd, thrustAccel * dt);
    if (speed > 0.5) vel.addScaledVector(vel.clone().normalize(), -Math.min(dragAccel * dt, speed * 0.9));
    vel.y -= 9.81 * dt;
    // Lift acts along aircraft up; prototype is capped at 1 g so level flight is neutral.
    const liftCap = clamp(speed / spec.stallSpeed, 0, 1);
    const liftAccel = 9.81 * liftCap * liftCap * (1 - 0.82 * this.stall);
    vel.addScaledVector(up, liftAccel * dt);

    // Crosswind + gusting turbulence (world-space acceleration)
    const gust = turb * 0.55;
    vel.x += (wind.x * 0.12 + Math.sin(t * 2.3 + 1.7) * gust) * dt;
    vel.z += (wind.z * 0.12 + Math.sin(t * 1.9 + 0.6) * gust) * dt;

    // Inertia: lateral velocity decays as the nose tracks the flight path (reduced in stall)
    const along = fwd.clone().multiplyScalar(vel.dot(fwd));
    const lateral = vel.clone().sub(along);
    const grip = spec.grip * (0.35 + 0.65 * baseAuth) * (1 - 0.78 * this.stall);
    lateral.multiplyScalar(Math.max(0, 1 - grip * dt));
    vel.copy(along).add(lateral);

    // Position integration
    const prevPos = pos.clone();
    pos.addScaledVector(vel, dt);
    this.distance += prevPos.distanceTo(pos);

    // Displayed G load: gravity + pitch/roll acceleration approximations
    const rawG = 1 + Math.max(0, this.rate.pitch) * speed / 9.81 * 0.46 + Math.abs(this.rate.roll) * 0.16 * (0.4 + speed / 420);
    this.gLoad = damp(this.gLoad || 1, rawG, 8, dt);
    this.maxG = Math.max(this.maxG, this.gLoad);

    // Overspeed / overstress structural damage
    this.overspeed = speed > 700;
    let stress = 0;
    if (this.gLoad > 10.5) stress += (this.gLoad - 10.5) * 0.55;
    if (speed > 710) stress += (speed - 710) * 0.02;
    if (stress > 0) {
      this.damage = clamp(this.damage + stress * dt, 0, 100);
      this.health = 100 - this.damage;
      if (this.damage >= 100) { this.crash('AIRFRAME OVERSTRESS — STRUCTURAL FAILURE'); return; }
    } else if (this.damage > 0) {
      this.damage = Math.max(0, this.damage - dt * 0.6);
      this.health = 100 - this.damage;
    }

    // Terrain / water / runway proximity
    const clearance = lerp(0.92, 1.86, this.gearT);
    const overRunway = onRunway(pos.x, pos.z, 6);
    const overApron = onAirbaseApron(pos.x, pos.z);
    const groundH = overRunway || overApron ? RUNWAY.y : heightAt(pos.x, pos.z);
    const surface = Math.max(groundH, 0); // ocean surface at y = 0
    const alt = pos.y - clearance - surface;

    if (alt <= 0) {
      const sink = -vel.y;
      const hSpeed = Math.hypot(vel.x, vel.z);
      const fwdHoriz = new THREE.Vector3(fwd.x, 0, fwd.z).normalize();
      const travelDir = hSpeed > 1 ? new THREE.Vector3(vel.x, 0, vel.z).normalize() : fwdHoriz;
      const hdgOk = fwdHoriz.dot(travelDir) > 0.62;
      const bank = Math.abs(this.bankAngle);
      const validRunway = overRunway && this.gearT > 0.86 && this.gearDown;
      if (validRunway && sink <= 9.5 && bank < 0.26 && hSpeed > 18 && hdgOk && fwd.y > -0.12 && this.airTime > 0.8) {
        // Touchdown
        this.position.y = RUNWAY.y + 1.86;
        this.onGround = true;
        this.groundPitch = 0;
        this.hdg = Math.atan2(fwd.x, -fwd.z);
        this.touchdownSink = sink;
        this.touchdownSpeed = hSpeed;
        this.touchdownOffset = Math.abs(pos.x - RUNWAY.x);
        this.quaternion.setFromEuler(new THREE.Euler(0, -this.hdg, 0, 'YXZ'));
        this.velocity.set(fwdHoriz.x * hSpeed, 0, fwdHoriz.z * hSpeed);
        this.rate = { pitch: 0, yaw: 0, roll: 0 };
        this.ctl = { pitch: 0, roll: 0, yaw: 0 };
        this.airTime = 0;
        this.landings++;
        if (sink > 5.5) { this.damage = clamp(this.damage + (sink - 5.5) * 5, 0, 80); this.health = 100 - this.damage; }
        this.events.push({ type: 'landing', sink, speed: hSpeed, offset: this.touchdownOffset, hard: sink > 5.5 });
        return;
      }
      let reason = 'TERRAIN IMPACT';
      if (surface <= 0.01) reason = 'WATER IMPACT';
      else if (overRunway && !this.gearDown) reason = 'GEAR-UP LANDING';
      else if (overRunway && bank >= 0.26) reason = 'WING STRIKE ON TOUCHDOWN';
      else if (overRunway && sink > 9.5) reason = 'EXCESSIVE SINK RATE ON TOUCHDOWN';
      else if (overRunway && !hdgOk) reason = 'RUNWAY EXCURSION';
      this.position.y = surface + clearance - alt; // pin to surface for wreck
      this.crash(reason);
      return;
    }

    // Cheap mid-segment mountain collision while flying fast
    if (prevPos.distanceToSquared(pos) > 900 && !overRunway && !overApron) {
      const mid = prevPos.clone().add(pos).multiplyScalar(0.5);
      const mh = heightAt(mid.x, mid.z);
      if (mid.y - clearance < Math.max(mh, 0)) {
        this.position.copy(mid); this.position.y = Math.max(mh, 0) + clearance;
        this.crash(mh > 0.5 ? 'TERRAIN IMPACT' : 'WATER IMPACT');
        return;
      }
    }
  }

  updateGround(dt, turb, wind) {
    const spec = this.spec;
    const pos = this.position, vel = this.velocity;
    const t = this.time;
    this.stalled = false; this.stall = 0;

    // Heading / nosewheel steering
    const steerInput = this.ctl.yaw * 0.55 + this.ctl.roll * 0.3;
    const groundSpeed0 = Math.hypot(vel.x, vel.z);
    const steerAuth = clamp(groundSpeed0 / 18, 0.12, 1) * (1 - clamp(groundSpeed0 / 170, 0, 0.75));
    // steering moments are inverted if rolling backwards
    const dirSign = (vel.x * -Math.sin(this.hdg) + vel.z * -Math.cos(this.hdg)) >= -0.5 ? 1 : -1;
    this.hdg = wrapAngle(this.hdg + steerInput * steerAuth * 0.62 * dirSign * dt);
    // Crosswind weathervane
    this.hdg = wrapAngle(this.hdg + (wind.x * Math.cos(this.hdg) * 0.0004) * dt);

    // Forces along runway heading
    const fwdH = new THREE.Vector3(-Math.sin(this.hdg), 0, -Math.cos(this.hdg));
    let gs = vel.dot(fwdH);
    const milPower = 0.045 + 0.955 * Math.pow(this.throttle, 1.08);
    const abMult = 1 + this.ab * (spec.ab - 1);
    const thrustAccel = spec.maxThrust * milPower * abMult;
    const dragAccel = spec.dragK * gs * gs * 1.35;
    let friction = 0;
    if (gs > 0.5) friction = 0.3 + this.brake * 11.5 + (this.throttle < 0.08 ? 0.35 : 0);
    let accel = gs >= -0.2 ? thrustAccel - dragAccel - friction : thrustAccel * 0.2;
    gs = Math.max(0, gs + accel * dt);
    if (gs <= 0.25 && this.brake > 0.3) gs = 0;

    // Nose gear rotation for takeoff
    const wantRotate = this.ctl.pitch > 0.18 && gs > spec.stallSpeed * 0.82;
    const pitchTarget = wantRotate ? 0.16 + this.ctl.pitch * 0.06 : 0;
    this.groundPitch = damp(this.groundPitch, pitchTarget, wantRotate ? 4 : 6, dt);
    // Nose settles if speed decays
    if (gs < spec.stallSpeed * 0.75) this.groundPitch = damp(this.groundPitch, 0, 6, dt);

    // Rotation & liftoff
    this.quaternion.setFromEuler(new THREE.Euler(this.groundPitch, -this.hdg, 0, 'YXZ'));
    this.velocity.set(fwdH.x * gs, 0, fwdH.z * gs);
    // position along ground
    const overRunway = onRunway(pos.x, pos.z, 8);
    const overApron = onAirbaseApron(pos.x, pos.z);
    const groundH = overRunway || overApron ? RUNWAY.y : heightAt(pos.x, pos.z);
    if (!overRunway && !overApron && groundH < RUNWAY.y + 3) {
      // Allow rolling onto the flat apron/base plateau
      const surf = Math.max(groundH, RUNWAY.y - 0.4);
      pos.y = surf + 1.86;
    } else {
      pos.y = Math.max(groundH, RUNWAY.y) + 1.86;
    }
    pos.x += this.velocity.x * dt; pos.z += this.velocity.z * dt;
    this.distance += gs * dt;

    if (gs > 0.3) this.airTime = 0;
    // Liftoff when wing can carry the jet and nose is rotated
    if (gs > spec.stallSpeed * 1.03 && this.groundPitch > 0.075 && wantRotate) {
      this.onGround = false;
      this.airTime = 0.01;
      const fwd = FWD.clone().applyQuaternion(this.quaternion);
      this.velocity.copy(fwd).multiplyScalar(gs);
      this.velocity.y = Math.max(2.2, fwd.y * gs);
      this.events.push({ type: 'liftoff', speed: gs });
    }
    this.gLoad = 1;
    this.speed = this.velocity.length();
  }
}

// Simple deterministic 3D value noise for camera shake / clouds etc.
export function smoothNoise1(x) {
  const i = Math.floor(x), f = x - i;
  const u = f * f * (3 - 2 * f);
  const h = (n) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  return lerp(h(i), h(i + 1), u) * 2 - 1;
}
