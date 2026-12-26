/* The played match: people, ball, cameras, input. Rules and results come from sim.js. */
(function (G) {
  const V = THREE.Vector3, { cur, HIT_Z, STEP, PITCH, CZ, R, cl, isSpin } = CC, { POSE, SWING, BOWL, THROW, at, run, mix, mirror } = HP, $ = i => document.getElementById(i);
  const lerp = (a, b, t) => a + (b - a) * t, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  let ren, scene, cam, S = null, Skey = '', T0 = 0, clock = 0, last = 0, mode = 'title', hero = null, small = false;
  const look3 = new V(0, 1, -10), camP = new V(0, 3, 8); let fov = 40;
  let X = null; // the running match view

  function init() {
    small = Math.min(innerWidth, innerHeight) < 560;
    ren = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.75)); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(40, 1, .1, 1800); addEventListener('resize', size); size();
    ball = new THREE.Mesh(new THREE.SphereGeometry(.05, 20, 14), new THREE.MeshStandardMaterial({ color: '#fffef8', roughness: .35, emissive: '#ffffff', emissiveIntensity: .25 })); ball.castShadow = true; ball.visible = false; scene.add(ball);
    for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(ball.geometry, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .32 * (1 - i / 14), depthWrite: false })); m.visible = false; trail.push(m); scene.add(m); }
    const rg = new THREE.RingGeometry(.92, 1, 48); ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .8, side: THREE.DoubleSide, depthTest: false })); ring.visible = false; scene.add(ring);
    ring2 = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffd23e', transparent: true, opacity: .9, side: THREE.DoubleSide, depthTest: false })); ring2.visible = false; scene.add(ring2);
    const s = new THREE.Shape(); s.moveTo(-.1, .5); s.lineTo(-.14, 4.2); s.lineTo(-.45, 4.2); s.lineTo(0, 5.3); s.lineTo(.45, 4.2); s.lineTo(.14, 4.2); s.lineTo(.1, .5); arrow = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: '#ffd23e', transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 })); arrow.rotation.order = 'YXZ'; arrow.visible = false; scene.add(arrow);
    mark = new THREE.Group(); const mm = new THREE.MeshBasicMaterial({ color: '#ff2d55', transparent: true, opacity: .95, depthWrite: false, depthTest: false, side: THREE.DoubleSide }); mark.add(new THREE.Mesh(new THREE.RingGeometry(.2, .27, 40), mm), new THREE.Mesh(new THREE.CircleGeometry(.08, 24), mm)); mark.rotation.x = -Math.PI / 2; mark.scale.y = 1.9; mark.position.y = .03; mark.visible = false; scene.add(mark);
    const c = $('c'); c.addEventListener('pointermove', e => point(e)); c.addEventListener('pointerdown', e => { SND.init(); point(e); if (e.pointerType === 'touch' && X && X.userBowls()) { X.touchAim = true; return; } press(e.button === 2 ? 'loft' : null); }); c.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('keydown', key); addEventListener('keyup', e => { delete held[e.code]; }); addEventListener('blur', () => { for (const k in held) delete held[k]; });
    requestAnimationFrame(frame);
  }
  let ball, ring, ring2, arrow, mark; const trail = [], tp = [], held = {};
  function size() { const w = innerWidth, h = innerHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  function ground(venueMode, a, b, land) { land = land || a; if (land === b) [a, b] = [b, a]; const k = venueMode + land + a + b; if (k === Skey) return; if (S) S.free(); S = buildStadium(scene, venueMode, land, G.team(a), G.team(b)); Skey = k; ren.toneMappingExposure = S.m.ex; }

  /* ---------- input ---------- */
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(), pl = new THREE.Plane(new V(0, 1, 0), 0), hitP = new V();
  function point(e) { if (!X || X.paused) return; nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(nd, cam); const ok = ray.ray.intersectPlane(pl, hitP); X.pointer(ok ? hitP : null, ray.ray.direction); }
  function press(loft) { if (X && !X.paused) X.press(loft); }
  const BAT = { KeyA: 'block', KeyS: 'loft', KeyD: 'ground' };
  function key(e) {
    if (!X || X.paused || e.target.matches('input,select,textarea')) return; const k = e.code; const first = !held[k]; held[k] = 1;
    if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab'].includes(k)) e.preventDefault(); if (!first) return; SND.init();
    if (k === 'Space' || k === 'Enter') { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); X.space(); } else if (BAT[k] && X.userBats()) press(BAT[k]); else if (/^Digit[1-6]$/.test(k)) X.kind(+k[5] - 1); else if (k === 'KeyF') UI.cycleField(); else if (k === 'Tab') UI.card(); else if (k === 'Escape' || k === 'KeyP') UI.pause();
  }

  /* ---------- people ---------- */
  class Actor { // a human with a job: walks to places, blends poses, plays clips
    constructor(o, p) { this.h = new Human(o); this.p = p; this.pose = POSE.stand; this.to = null; this.clip = null; this.ph = Math.random() * 6; this.face = 0; this.v = 0; this.pose0 = null; scene.add(this.h.g); }
    get x() { return this.h.g.position.x; } get z() { return this.h.g.position.z; }
    put(x, z, face) { this.h.g.position.set(x, 0, z); if (face != null) this.h.g.rotation.y = this.face = face; this.to = null; this.clip = null; return this; }
    go(x, z, sp, then) { this.to = { x, z, sp, then }; this.clip = null; }
    look(x, z) { this.face = Math.atan2(x - this.x, z - this.z); }
    play(A, rate = 1, m = false, t = 0) { this.clip = { A, t, rate, m }; this.to = null; }
    tick(dt) { const g = this.h.g; let want = this.pose, k = 9;
      if (this.to) { const dx = this.to.x - g.position.x, dz = this.to.z - g.position.z, d = Math.hypot(dx, dz), s = this.to.sp * dt; if (d <= s + .01) { g.position.x = this.to.x; g.position.z = this.to.z; const f = this.to.then; this.to = null; if (f) f(); } else { g.position.x += dx / d * s; g.position.z += dz / d * s; this.face = Math.atan2(dx, dz); this.ph += dt * (3.2 + this.to.sp * 1.55); want = run(this.ph, cl(this.to.sp / 6, .35, 1.1)); if (this.h.o.bat) { want = want.slice(); want[21] = .15; want[22] = -.35; want[23] = .9; } k = 16; } }
      if (this.clip) { const c = this.clip; c.t += dt * c.rate; let p = at(c.A, c.t); if (c.m) p = mirror(p); this.h.set(p); if (c.t > c.A[c.A.length - 1][0] + .02 && c.end) { const e = c.end; c.end = null; e(); } }
      else { const p = this.h.p; let e = 0; for (let i = 0; i < p.length; i++) e = Math.max(e, Math.abs(p[i] - want[i])); if (e > .002) this.h.ease(want, 1 - Math.exp(-k * dt)); }
      let df = this.face - g.rotation.y; df = Math.atan2(Math.sin(df), Math.cos(df)); g.rotation.y += df * (1 - Math.exp(-12 * dt)); }
    free() { this.h.free(); }
  }

  /* ---------- the match ---------- */
  class Play {
    constructor(M, onEnd) { this.M = M; this.onEnd = onEnd; this.paused = false; this.aim = 0; this.mode = 'ground'; this.fieldK = 'auto'; this.kindI = 0; this.mk = { x: .15, z: -6 }; this.men = []; this.bats = {}; this.fast = false; this.st = 'idle'; this.t = 0; this.setup(); }
    get loft() { return this.mode === 'loft'; }
    I() { return cur(this.M); }
    userBats() { return this.I().bat === this.M.user; } userBowls() { return this.I().bowl === this.M.user; }
    setup() { // people for this innings
      this.clear(); const I = this.I(), sq = G.team(I.bowl).p, U = { umpire: true, n: '', hat: '', hair: 'short', c1: '#fff', c2: '#123' };
      this.men = sq.map(p => new Actor(look(p, { hat: 'cap', keeper: p.role === 'wk' }), p)); this.ump = [new Actor({ ...U, tone: 2, mou: true }), new Actor({ ...U, tone: 3, beard: 1 })];
      this.ump[0].put(-.15, -23.4, 0); this.ump[1].put(-17, 0, Math.PI / 2); this.ump.forEach(u => u.pose = POSE.stand); this.trophy = false; S.wickets.forEach(w => w.reset());
    }
    batter(i) { const I = this.I(); if (!this.bats[i]) { const p = CC.P(I.bat, i); this.bats[i] = new Actor(look(p, { hat: 'helmet', bat: true }), p); } return this.bats[i]; }
    clear() { this.men.forEach(a => a.free()); (this.ump || []).forEach(a => a.free()); Object.values(this.bats).forEach(a => a.free()); this.men = []; this.bats = {}; this.ump = null; }
    stop() { this.clear(); ball.visible = ring.visible = ring2.visible = arrow.visible = mark.visible = false; trail.forEach(t => t.visible = false); X = null; }

    /* before each ball */
    next() {
      const M = this.M, I = this.I(); this.r = null; this.d = null; this.shot = null; this.said = false; this.runBtn = this.noRun = false; ball.visible = false; tp.length = 0; UI.hud(M);
      if (I.bowler < 0) { if (this.userBowls()) { this.st = 'pick'; UI.pickBowler(M, i => { I.bowler = i; this.next(); }); return; } I.bowler = CC.aiBowler(M); }
      S.wickets.forEach(w => w.reset()); this.fs = CC.fielders(M, this.field()); this.place(); this.st = 'wait'; this.t = 0; const s = CC.P(I.bat, I.st); this.m = s.lh ? -1 : 1; this.bw = CC.P(I.bowl, I.bowler); this.kinds = Object.keys(CC.KINDS[this.bw.type]); if (this.kindI >= this.kinds.length) this.kindI = 0;
      if (this.userBowls()) { mark.visible = true; this.err = .5; this.locked = null; UI.meter(false); this.markIt(); } else mark.visible = false; arrow.visible = this.userBats(); UI.hud(M); this.camera(true);
    }
    field() { return this.userBowls() && this.fieldK !== 'auto' ? this.fieldK : CC.autoField(this.M); }
    refield() { if (this.st !== 'wait') return; this.fs = CC.fielders(this.M, this.field()); this.place(true); UI.hud(this.M); }
    place(walk) {
      const I = this.I(); for (const f of this.fs) { const a = this.men[f.i]; f.a = a; if (f.bowler) continue; const face = Math.atan2(-f.x, -f.z - 1); if (walk || Math.hypot(a.x - f.x, a.z - f.z) < 9 && a.z) a.go(f.x, f.z, 6, () => { a.face = face; }); else a.put(f.x, f.z, face); a.pose = POSE.hips; if (f.wk) { a.put(f.x, f.z, Math.PI); a.pose = POSE.stand; } }
      const b = CC.P(I.bowl, I.bowler), B = this.men[I.bowler], sp = isSpin(b), side = b.la ? -1 : 1; this.B = B; this.ru = { z0: sp ? -25.5 : -33, z1: -19.05, x: .55 * side, T: sp ? 1.05 : 1.5 }; B.put(.55 * side + (sp ? .3 : .5) * side, this.ru.z0, 0); B.pose = POSE.stand; B.h.g.visible = true;
      const s = this.batter(I.st), n = this.batter(I.ns); for (const k in this.bats) this.bats[k].h.g.visible = +k === I.st || +k === I.ns; const m = s.p.lh ? -1 : 1; s.put(-.62 * m, -1.15, Math.PI / 2 * m); s.pose = m < 0 ? mirror(POSE.stance) : POSE.stance; s.h.set(s.pose); n.put(-1.05 * side, -PITCH + 1.35, 0); n.pose = POSE.lean; n.h.set(n.pose); this.ump[0].put(-.15, -23.4, 0); this.ump[0].pose = POSE.stand; this.ump[1].put(-17 * m, 0, Math.PI / 2 * m);
    }
    pointer(p, dir) {
      if (this.userBats()) { if (p && Math.hypot(p.x, p.z) < 160) this.aim = Math.atan2(p.x + .3 * this.m, -(p.z + 1.2)) * 57.3; else this.aim = Math.atan2(dir.x, -dir.z) * 57.3; this.aim = cl(this.aim, -165, 165); }
      else if (this.st === 'wait' && p) { this.mk.x = cl(p.x, -1.25, 1.25); this.mk.z = cl(p.z, -11.3, -.6); this.markIt(); }
    }
    markIt() { mark.position.x = this.mk.x; mark.position.z = this.mk.z; const l = -this.mk.z; UI.length(l < .9 ? 'Full toss' : l < 2.3 ? 'Yorker' : l < 4.2 ? 'Full' : l < 7.6 ? 'Good length' : l < 9 ? 'Short of a length' : 'Bouncer'); }
    kind(i) { if (this.st === 'wait' && this.userBowls() && i < this.kinds.length) { this.kindI = i; const k = this.kinds[i]; this.mk.z = -CC.KINDS[this.bw.type][k][1]; this.markIt(); UI.hud(this.M); SND.click(); } }
    space() { // batting: run. bowling: run in and release
      if (!this.userBats()) return this.press(); if (this.st === 'flight') return; if (this.st !== 'play') return this.press(); if (this.runBtn) this.callRun(); else if (this.r.k === 'field' && !this.noRun) { this.noRun = true; UI.toast('No more runs there'); } }
    press(how) { // how: 'block', 'ground' or 'loft'; nothing means the one picked on screen
      if (how === true) how = 'loft'; else if (how === false) how = 'ground'; how = how || this.mode;
      if (this.st === 'wait') { if (this.userBowls()) this.startRun(); else if (this.t < .9 && this.t > .15) this.t = .9; return; }
      if (this.userBowls()) { if (this.st === 'runup' && this.locked == null) this.lock(); else if (this.st === 'after') this.fast = true; return; }
      if (this.st === 'flight' && !this.shot) { const t = this.t; if (t < this.d.T * .35) return; this.swing({ dt: t - this.d.T - .03, aim: how === 'block' ? 0 : this.aim * this.m, loft: how === 'loft', soft: how === 'block' }); }
      else if (this.st === 'after') this.fast = true;
    }
    lock() { const v = this.meter; this.locked = v; const e = v < .76 ? (.76 - v) / .5 : v > .9 ? (v - .9) / .14 : 0; this.err = cl(e, 0, 1); this.nb = v > .965; UI.meter(true, v, this.err === 0 ? 'Perfect!' : this.nb ? 'No ball!' : v < .76 ? 'Early' : 'Late'); SND.lock(this.err === 0); }
    startRun() { this.st = 'runup'; this.t = 0; this.meter = 0; this.nb = false; this.fast = false; for (const f of this.fs) if (!f.bowler) f.a.pose = f.wk ? POSE.keep : POSE.ready; if (this.userBowls()) UI.meter(true, 0); }
    release() {
      const M = this.M; if (this.userBowls()) { if (this.locked == null) { this.err = .6; UI.meter(true, 1, 'Missed'); } this.d = CC.delivery(M, { kind: this.kinds[this.kindI], len: -this.mk.z, line: this.mk.x * this.m, err: this.err, nb: this.nb, pitch: true }); mark.visible = false; setTimeout(() => UI.meter(false), 500); } else this.d = CC.aiDelivery(M); if (this.userBats()) UI.swing(this.d.T + .03, CC.swingWindow(M, this.d), CC.ease(M).edge);
      const d = this.d, hp = this.B.h.hand(!this.bw.la); this.p0 = hp.y > 1.2 ? hp : new V(this.ru.x, 2.05, -18.5); this.tb = Math.max(.1, d.T * (-d.len - this.p0.z) / (HIT_Z - this.p0.z)); this.st = 'flight'; this.t = 0; ball.visible = true; this.bounced = false; SND.whoosh(); UI.speed(d);
      if (!this.userBats()) { const s = CC.aiShot(M, d, this.fs); if (s) { this.plan = s; this.planT = Math.max(.1, d.T + s.dt - .02); } else this.plan = null; }
    }
    bp(t, o) { // where a delivered ball is t seconds after release
      const d = this.d, p = this.p0, u = t / d.T, tb = this.tb, xT = d.line * this.m, x1 = xT - d.turn; let z = p.z + (HIT_Z - p.z) * u, x = p.x + (x1 - p.x) * u + d.swing * (u * u - u) * 1.1, y; const g = 7;
      if (t < tb) { const vy = (.04 - p.y + .5 * g * tb * tb) / tb; y = p.y + vy * t - .5 * g * t * t; } else { const s = t - tb, S1 = Math.max(.12, d.T - tb), k = tb < d.T - .12 ? (d.h - .04 + .5 * g * S1 * S1) / S1 : 1.4; y = Math.max(.04, .04 + k * s - .5 * g * s * s); x += d.turn * Math.min(1.8, s / S1); }
      if (t > d.T && this.r && this.r.k === 'bowled') x = lerp(x, cl(x, -.09, .09), cl((t - d.T) * 20, 0, 1)); return o.set(x, y, z);
    }
    swing(shot) {
      this.shot = shot; const M = this.M, d = this.d, r = this.r = CC.resolve(M, d, shot, this.fs), s = this.batter(this.I().st); this.tp = this.t; const sp = Math.max(this.t + .085, d.T - .02 - (this.userBats() ? .06 : 0)); this.tc = sp; const a = Math.abs(shot.aim), nm = shot.soft ? 'block' : a < 62 && d.h < 1.2 ? 'drive' : shot.aim < 0 ? 'pull' : 'cut';
      s.play(SWING[nm], .6 / Math.max(.085, sp - this.t), this.m < 0); this.follow = false;
      if (this.userBats()) UI.timing(r.e, r.perfect, shot.soft);
      if (!this.userBats()) this.r = CC.aiRuns(r);
    }
    callRun() { const r = this.r; if (!this.runBtn || !r || r.k !== 'field' || r.ext || r.runs >= 3) return; this.runBtn = false; UI.runBtn(null); this.r = CC.oneMore(r, CC.ease(this.M).run); if (this.r.k === 'field') { this.r.ext = false; this.offer(); } SND.click(); }
    offer() { const r = this.r; if (r.runs >= 3) return; const m = this.margin(r); if (m > -.4) { this.runBtn = true; UI.runBtn(m > .4 ? 'Good chance' : m > .1 ? 'Risky' : 'Very risky'); } }
    margin(r) { return CC.extraRun(r).margin + CC.ease(this.M).run; } // seconds in hand for one more; kinder on the easier levels

    /* once per frame */
    tick(dt) {
      if (this.paused) return; const M = this.M; if (this.fast && this.st === 'after') dt *= 3; this.t += dt; const t = this.t;
      if (held.ArrowLeft || held.ArrowRight || held.ArrowUp || held.ArrowDown) { const x = (held.ArrowRight ? 1 : 0) - (held.ArrowLeft ? 1 : 0), y = (held.ArrowUp ? 1 : 0) - (held.ArrowDown ? 1 : 0); if (this.userBats()) this.aim = cl(this.aim + x * dt * 150, -165, 165); else if (this.st === 'wait') { this.mk.x = cl(this.mk.x - x * dt * 1.3, -1.25, 1.25); this.mk.z = cl(this.mk.z + y * dt * 6, -11.3, -.6); this.markIt(); } }
      if (this.st === 'wait' && !this.userBowls() && t > 1.15) this.startRun();
      if (this.st === 'runup') { const U = this.ru, A = .62, total = U.T + A; this.meter = cl(t / total * 1.02, 0, 1); if (this.userBowls() && this.locked == null) UI.meter(true, this.meter);
        const g = this.B.h.g; if (t < U.T) { const u = t / U.T; g.position.z = lerp(U.z0, U.z1 - 2.2, u); g.position.x = damp(g.position.x, U.x, 3, dt); this.B.ph += dt * (isSpin(this.bw) ? 9.5 : 13.5); this.B.h.set(run(this.B.ph, isSpin(this.bw) ? .55 : 1)); g.rotation.y = 0; } else { const u = Math.min(1, (t - U.T) / A); g.position.z = lerp(U.z1 - 2.2, U.z1, u); g.position.x = U.x; if (!this.B.clip) { this.B.play(BOWL, 1 / A, this.bw.la, .05); } }
        if (t > U.T + .2) { const s = this.batter(this.I().st); s.pose = this.m < 0 ? mirror(POSE.lift) : POSE.lift; } if (t >= total) this.release(); }
      else if (this.st === 'flight') this.fly(t);
      else if (this.st === 'play') this.live(t, dt);
      else if (this.st === 'after' && t > this.dur) this.settle();
      this.men.forEach(a => a !== this.B || this.st !== 'runup' || a.clip ? a.tick(dt) : 0); for (const k in this.bats) this.bats[k].tick(dt); this.ump.forEach(a => a.tick(dt));
      this.hum(); this.marks(this.t); this.camera(false, dt);
    }
    hum() { const s = this.st, r = this.r; SND.murmur(s === 'runup' ? .5 : s === 'flight' ? .6 : s === 'play' ? (r && r.hit && r.hit.el > 14 && !this.picked ? 1 : .6) : s === 'after' ? .5 : .32); }
    fly(t) {
      const d = this.d; this.bp(t, ball.position); if (!this.bounced && t > this.tb) { this.bounced = true; SND.bounce(); }
      if (this.plan && !this.shot && t >= this.planT) { const s = this.plan; this.plan = null; this.swing(s); }
      if (this.shot && t >= this.tc && !this.r.miss && this.r.hit) return this.contact();
      if (this.r && this.r.behind && t >= this.tc && !this.snick) { this.snick = true; SND.edge(); }
      if (!this.r && t > d.T + .2) { this.r = CC.resolve(this.M, d, null, this.fs); if (this.userBats()) UI.timing(null); }
      const r = this.r, z = ball.position.z; if (!r) return; const W = S.wickets[0];
      if (r.k === 'lbw' && z > -1.0) return this.finish('lbw');
      if (r.k === 'bowled' && z > -.05) { W.dir = 1; W.hit = clock; SND.stumps(); return this.finish('bowled'); }
      const wk = this.fs.find(f => f.wk); if (z > wk.z - .35) { SND.thud(); wk.a.pose = POSE.take; if (r.k === 'stumped') { W.dir = -1; W.hit = clock + .2; setTimeout(() => SND.stumps(), 200); } return this.finish(r.k); }
      if (z > wk.z - 6) { wk.a.pose = POSE.take; wk.a.h.g.position.x = damp(wk.a.x, ball.position.x, 9, .016); }
    }
    contact() {
      const r = this.r; this.st = 'play'; this.t = 0; this.c0 = ball.position.clone().sub(new V(...r.path[0])); r.edge ? SND.edge() : SND.bat(r.q); this.snick = false; if (r.perfect && r.hit.v > 20) SND.clap(.4);
      const I = this.I(), s = this.batter(I.st), n = this.batter(I.ns); const lane = s.p.lh ? 1 : -1; this.runners = [{ a: s, x: lane * -1.0, z0: -1.2, z1: -PITCH + 1.2 }, { a: n, x: n.x, z0: -PITCH + 1.35, z1: -1.2 }]; this.picked = this.thrown = this.gone = false; this.follow = true;
      if (r.k === 'field' || r.k === 'caught' || r.k === 'runout') { const f = r.by, a = f.a, p = r.pos, tx = p[0], tz = p[2], d = Math.hypot(tx - f.x, tz - f.z), lead = .42, k = Math.max(0, d - lead) / Math.max(.01, d), gx = f.x + (tx - f.x) * k, gz = f.z + (tz - f.z) * k, tt = Math.max(.12, r.t - .28 - (r.drop ? 1.1 : 0)); this.gx = gx; this.gz = gz; if (d > .7) setTimeout(() => { if (X === this && this.st === 'play') a.go(gx, gz, Math.max(1.5, Math.hypot(gx - a.x, gz - a.z) / tt), () => { a.look(tx, tz); }); }, 180); }
      const e = r.path[Math.min(r.path.length - 1, 150)]; for (const f of this.fs) { if (f === r.by) continue; if (f.wk) { f.a.go(.2, .55, 5.5, () => { f.a.face = Math.PI; f.a.pose = POSE.stand; }); continue; } if (f.bowler) { f.a.clip = null; f.a.go(.35, -PITCH - .5, 4, () => { f.a.face = 0; f.a.pose = POSE.stand; }); continue; } const dx = e[0] - f.x, dz = e[2] - f.z, d = Math.hypot(dx, dz), near = r.end && d < 34; const go = near ? Math.min(d, 22) : Math.min(d * .12, 4); if (d > 3) f.a.go(f.x + dx / d * go, f.z + dz / d * go, near ? 6.4 : 3); }
      if (this.userBats() && r.k === 'field') this.offer();
    }
    live(t, dt) {
      const r = this.r, P = r.path, b = ball.position, n = t / STEP, i = Math.min(P.length - 1, Math.floor(n)), j = Math.min(P.length - 1, i + 1), f = Math.min(1, n - i), fade = Math.max(0, 1 - t * 6); const far = r.t == null ? 1e9 : r.t;
      if (!this.picked) b.set(lerp(P[i][0], P[j][0], f) + this.c0.x * fade, lerp(P[i][1], P[j][1], f) + this.c0.y * fade, lerp(P[i][2], P[j][2], f) + this.c0.z * fade);
      if (i === r.bounce) SND.bounce();
      // runs
      const want = r.k === 'runout' ? r.tried : r.k === 'field' ? r.runs : r.end && r.end.t > 1.8 && r.k === 'four' ? 1 : 0, pc = r.pace || 2.5, rt = t - .22; if (this.runBtn && rt > r.runs * pc + .55) { this.runBtn = false; UI.runBtn(null); }
      if (this.runners && rt > 0) this.runners.forEach((q, k) => { const leg = Math.floor(rt / pc), a = q.a; if (k === 0 && t < .45) return; if (leg < want) { const u = rt / pc - leg, back = leg % 2, z = back ? lerp(q.z1, q.z0, u) : lerp(q.z0, q.z1, u); a.clip = null; a.to = null; const g = a.h.g; const vz = z - g.position.z; g.position.z += cl(vz, -13 * dt, 13 * dt); g.position.x = damp(g.position.x, q.x, 5, .016); a.face = back === (k ? 1 : 0) ? Math.PI : 0; a.ph += .21; const p = run(a.ph, 1).slice(); p[21] = .15; p[22] = -.35; p[23] = .9; a.pose = p; q.ran = true; } else if (q.ran) { a.pose = POSE.off; a.h.g.position.z = want % 2 ? q.z1 : q.z0; a.face = want % 2 === (k ? 0 : 1) ? 0 : Math.PI; } });
      if (r.k === 'six' || r.k === 'four') { if (t > r.end.t && !this.gone) { this.gone = true; const six = r.k === 'six'; { const v = (six ? 1 : .8) * (this.M.home === this.I().bowl ? .62 : 1); SND.cheer(v); } SND.madal(six ? 3 : 2); S.cheer(six ? 1.1 : .8); if (six) for (let k = 0; k < 4; k++) setTimeout(() => X === this && S.burst((Math.random() - .5) * 90, 34 + Math.random() * 16, CZ + (b.z > CZ ? 1 : -1) * 75, 90, 19, [['#ffd23e', '#ff5a3c', '#ffffff'], ['#ff3d8b', '#7ad7ff', '#ffffff']][k & 1], 7, .8), k * 260); this.finish(r.k, 1.9); } return; }
      const dt0 = r.drop ? 1.1 : 0; if (r.drop && t > far - dt0 && !this.dropd) { this.dropd = true; r.by.a.to = null; r.by.a.pose = POSE.chest; SND.groan(); } if (this.dropd && !this.picked) { const q = P[Math.min(P.length - 1, r.n)]; b.set(q[0], Math.max(.05, q[1] * (1 - (t - far + dt0) * 2.2)), q[2]); }
      const pre = far - dt0 - t; if (pre < .3 && pre > 0 && !r.by.a.to) r.by.a.pose = P[Math.min(P.length - 1, Math.round((far - dt0) / STEP))][1] > 1.5 ? POSE.high : P[Math.min(P.length - 1, Math.round((far - dt0) / STEP))][1] > .5 ? POSE.chest : POSE.pick;
      if (!this.picked && t >= far) { this.picked = true; if (r.k === 'caught') { SND.thud(); r.by.a.to = null; b.copy(r.by.a.h.hand(true)); this.held = r.by.a; return this.finish('caught', 2.3); } SND.thud(); r.by.a.to = null; r.by.a.pose = POSE.pick; }
      if (this.picked && r.k !== 'caught') { const u = t - far, z = r.end2 ? -PITCH : 0, a = r.by.a, t1 = r.tball - far; if (u < .3) b.copy(a.h.hand(true)); else { if (!this.thrown) { this.thrown = true; a.face = Math.atan2(-a.x, z - a.z); a.play(THROW, 1.2); this.th = b.clone(); } const k = cl((u - .3) / Math.max(.15, t1 - .3), 0, 1), D = Math.hypot(this.th.x, this.th.z - z); b.set(lerp(this.th.x, 0, k), lerp(Math.max(1.2, this.th.y), .75, k) + D * .11 * 4 * k * (1 - k), lerp(this.th.z, z, k)); }
        const endT = Math.max(r.tball, .25 + want * pc); if (t >= r.tball && r.k === 'runout' && !this.ro) { this.ro = true; const w = S.wickets[r.end2]; w.dir = r.end2 ? -1 : 1; w.hit = clock; SND.stumps(); return this.finish('runout', 2.2); } if (t >= endT && r.k === 'field') { this.finish(this.dropd ? 'drop2' : r.runs ? 'run' : 'dot', .55); } }
    }
    finish(k, dur) { // ball is dead: score it, tell everyone
      const M = this.M, I = this.I(), r = this.r, d = this.d; UI.runBtn(null); this.runBtn = false; this.dropd = this.ro = this.gone = false; const saved = (d.nb || I.fh) && ['bowled', 'caught', 'lbw', 'stumped'].includes(r.k); const st = I.st, who = { bat: CC.P(I.bat, st).n, bowl: this.bw.n, bi: this.bw.i, by: r.by ? CC.P(I.bowl, r.by.i).n : '', m: this.m, si: st, b1: !(I.bs[st] && I.bs[st].b) }; const ev = CC.apply(M, d, r); this.ev = ev; this.st = 'after'; this.t = 0; this.dur = dur || (ev.wicket ? 2.2 : 1.0); this.fast = false; this.kEnd = k; this.snick = false;
      const u = this.ump[0], U = this.userBats(), good = v => { if (v) SND.cheer(.7); else SND.groan(); };
      if (ev.wicket) { this.shotCam = this.held || (r.k === 'runout' ? r.by.a : this.B); this.B.pose = POSE.joy; this.B.clip = null; this.men.forEach((a, i) => { if (Math.hypot(a.x, a.z + 10) < 34) { a.to = null; a.clip = null; a.joy = i; a.pose = i % 2 ? POSE.joy : POSE.joy2; } }); if (this.held) this.held.pose = POSE.joy; const bt = this.batter(ev.wicket.who); bt.pose = this.m < 0 ? mirror(POSE.off) : POSE.off; bt.clip = r.k === 'bowled' ? bt.clip : null; u.pose = POSE.uOut; if (M.home === I.bat) { SND.groan(); SND.cheer(.35); } else SND.cheer(M.home === I.bowl ? 1 : .75); S.cheer(U ? .5 : 1); UI.splash('out', ev.wicket.k); }
      else if (r.k === 'six') { u.pose = POSE.u6; UI.splash('six'); } else if (r.k === 'four') { u.play([[0, POSE.u4a], [.3, POSE.u4b], [.6, POSE.u4a], [.9, POSE.u4b], [1.2, POSE.u4a], [1.5, POSE.u4b]]); UI.splash('four'); }
      else if (r.k === 'wide') u.pose = POSE.uWide; else if (d.nb) u.pose = POSE.uNb;
      if (ev.fifty) { const a = this.batter(st); a.clip = null; a.pose = POSE.raise; this.shotCam = a; this.dur = 2.6; UI.splash(ev.fifty === 50 ? 'fifty' : 'hundred'); SND.madal(3); S.cheer(1); }
      if (!ev.wicket && r.k === 'field' && r.runs) SND.clap(.12 + r.runs * .09); TAKLU.ball(M, d, r, ev, who, saved, r.drop && r.k !== 'runout'); this.held = this.held && ev.wicket ? this.held : null; UI.hud(M); UI.save();
    }
    settle() { const ev = this.ev; this.shotCam = null; this.held = null; const M = this.M; if (ev.inn || ev.match) { this.st = 'pause'; ball.visible = false; ring.visible = ring2.visible = arrow.visible = false; this.onEnd(ev.match ? 'match' : 'innings'); return; } if (ev.over) { this.st = 'pause'; UI.overEnd(M, () => this.next()); return; } this.next(); }

    marks(t) { // trail, rings, arrow
      const inFlight = this.st === 'flight', mv = ball.visible && (inFlight || this.st === 'play'); if (mv) { tp.unshift(ball.position.clone()); if (tp.length > 15) tp.pop(); } else tp.length = 0; trail.forEach((m, i) => { const p = tp[i + 1]; m.visible = !!p; if (p) { m.position.copy(p); m.scale.setScalar((1 - i / 15) * (this.st === 'play' ? 1.5 : 1)); } });
      const far = ball.position.distanceTo(cam.position); ball.scale.setScalar(cl(far / 10, 1, 8)); if (this.st === 'play') trail.forEach((m, i) => m.scale.setScalar(m.scale.x * cl(far / 11, 1, 7)));
      const show = inFlight && this.userBats() && !this.shot; ring.visible = ring2.visible = show && this.M.diff < 2; if (show) { const d = this.d, u = cl(1 - t / d.T, 0, 1), p = this.bp(d.T, new V()); ring2.position.copy(p); ring2.scale.setScalar(.17); ring.position.copy(p); ring.scale.setScalar(.17 + u * 1.5); ring.quaternion.copy(cam.quaternion); ring2.quaternion.copy(cam.quaternion); ring.material.opacity = cl((1 - u) * 1.6, 0, .95); if (!this.shot) UI.swingAt(t); ring.material.color.set(Math.abs(t - d.T - .03) < CC.swingWindow(this.M, d) * .26 ? '#4dff88' : Math.abs(t - d.T - .03) < CC.swingWindow(this.M, d) * .6 ? '#ffe14a' : '#ffffff'); }
      const ab = this.userBats() && ['wait', 'runup', 'flight'].includes(this.st) && !this.shot; arrow.visible = ab; if (ab) { arrow.position.set(-.1 * this.m, .03, HIT_Z); arrow.rotation.set(-Math.PI / 2, -this.aim / 57.3, 0); arrow.material.color.set(this.loft ? '#ff5a8a' : '#ffd23e'); }
      if (mark.visible) mark.children[0].scale.setScalar(1 + .08 * Math.sin(clock * 6)); UI.radar(this); UI.live(!['play', 'after'].includes(this.st) && !(inFlight && !this.userBats()));
    }
    camera(cut, dt = .016) {
      const por = cam.aspect < 1, b = ball.position, st = this.st; let p = new V(), l = new V(), f = 40, k = 5; const wk = this.fs && this.fs.find(q => q.wk);
      const batV = !this.userBowls(); if (batV) { p.set(.28 * this.m, 2.35, 6.1); l.set(.12 * this.m, por ? -.6 : .2, -12); f = por ? 60 : 42; } else { p.set(-1.2, 8.6, -39); l.set(0, por ? -1.6 : -1.05, -6.4); f = por ? 35 : 21; }
      if (wk && wk.a) wk.a.h.g.visible = !(batV && (['wait', 'runup', 'flight'].includes(st) || (st === 'play' && this.t < .24)));
      if (st === 'play' || (st === 'after' && this.follow && !this.shotCam && this.r.hit)) { const up = this.r.hit ? Math.abs(this.r.hit.az) < 95 : true, d = Math.hypot(b.x, b.z); if (this.t > .22 || st === 'after') { const by = Math.min(b.y, 30); p.set(b.x * .3, 5.5 + d * .1 + by * .12, up ? 11 : -PITCH - 13); l.set(b.x, Math.max(.6, by * .85), b.z); f = lerp(por ? 56 : 42, por ? 28 : 17, cl(d / 75, 0, 1)); const behind = up ? cam.position.z < 0 : cam.position.z > -PITCH; if (behind) cut = true; k = 7; } else { l.set(b.x * .4, 1 + b.y * .3, batV ? -12 : -4); } }
      if (st === 'after' && this.shotCam && this.t > .55) { const a = this.shotCam, q = a.h.g.position, s = q.z > -10 ? 1 : 1; if (this.camA !== a) { cut = true; this.camA = a; } p.set(q.x + 1.6 * (q.x > 0 ? -1 : 1), 1.75, q.z + 3.9 * s); l.set(q.x, 1.25, q.z); a.face = Math.atan2(p.x - q.x, p.z - q.z); f = por ? 52 : 36; } else if (st !== 'after') this.camA = null;
      if (st === 'after' && this.camA && !this.shotCam) return;
      if (cut) { camP.copy(p); look3.copy(l); fov = f; } else { for (const c of ['x', 'y', 'z']) { camP[c] = damp(camP[c], p[c], k * .7, dt); look3[c] = damp(look3[c], l[c], k * 1.5, dt); } fov = damp(fov, f, 3, dt); }
    }
  }

  /* ---------- title scene ---------- */
  function title() { mode = 'title'; SND.murmur(.12); if (X) X.stop(); const me = CCUI.db.set.team, opp = me === 'KTM' ? 'PKR' : 'KTM'; if (hero && hero.p.team !== me) { [hero.b, hero.k, hero].forEach(a => a.free()); hero = null; } if (!hero) { const p = [...G.team(me).p].sort((a, b) => b.bat + b.pow - a.bat - a.pow).find(p => !p.lh) || G.team(me).p[0]; hero = new Actor(look(p, { hat: 'helmet', bat: true }), p); hero.b = new Actor(look(G.team(opp).p[7], { hat: 'cap' }), null); hero.k = new Actor(look(G.team(opp).p.find(p => p.role === 'wk'), { hat: 'cap', keeper: true }), null); } ground(['day', 'dusk', 'night'][new Date().getHours() < 6 || new Date().getHours() > 18 ? 2 : new Date().getHours() > 15 ? 1 : 0], me, opp); hero.put(-.62, -1.15, Math.PI / 2); hero.pose = POSE.stance; hero.b.put(.9, -9, 0); hero.k.put(.7, 1.9, Math.PI); hero.k.pose = POSE.keep; S.wickets.forEach(w => w.reset()); hero.t = 0; hero.b.pose = POSE.hips; }
  function titleTick(dt) { hero.t += dt; const u = hero.t % 5; if (u < dt * 1.5) { hero.clip = null; hero.pose = POSE.stance; } if (u > 1.6 && u < 1.6 + dt * 1.5) hero.pose = POSE.lift; if (u > 2.2 && u < 2.2 + dt * 1.5) hero.play(SWING[['drive', 'pull', 'cut'][Math.floor(hero.t / 5) % 3]], 1.5); hero.tick(dt); hero.b.tick(dt); hero.k.tick(dt);
    const por = cam.aspect < 1, a = Math.sin(clock * .12) * .16, w = document.body.dataset.menu; const x = por ? 1.0 : 2.0; camP.set(x + a, 1.45, por ? 4.1 : 1.65); look3.set(por ? -.35 : -1.75 + a * .3, por ? .55 : 1.12, -2.6); if (por) { camP.set(1.7 + a, 1.45, -5.6); look3.set(-.35, .45, -.6); } else { camP.set(1.75 + a, 1.4, -3.9); look3.set(.75, 1.12, -.9); } fov = por ? 46 : 40; }
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; step(dt); if (document.hidden) return; ren.render(scene, cam);
  }
  function step(dt) { clock += dt; if (!S) return; if (X) X.tick(dt); else if (hero) titleTick(dt); S.tick(clock, dt); S.wickets.forEach(w => w.tick(clock)); cam.position.copy(camP); if (S.sun) { const c = X && X.st === 'play' ? ball.position : null, tx = c ? c.x : 0, tz = c ? c.z : (X && X.userBowls() ? -14 : -9); const tg = S.sun.target.position; tg.x = tx; tg.z = tz; S.sun.position.set(S.m.sp[0] + tx, S.m.sp[1], S.m.sp[2] + tz); } cam.lookAt(look3); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
  function start(M, onEnd) { if (X) X.stop(); if (hero) { [hero.b, hero.k, hero].forEach(a => a.free()); hero = null; } ground(TIMES[M.venue], M.a, M.b, M.home); mode = 'match'; X = new Play(M, onEnd); G.GAME.x = X; return X; }
  G.GAME = { init, title, start, press, step, x: null, get on() { return !!X; }, stop() { if (X) X.stop(); this.x = null; } };
})(window);
