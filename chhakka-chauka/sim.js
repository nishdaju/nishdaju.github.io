/* Cricket engine. No drawing here: same code runs a played ball and a simulated one.
   World: striker's stumps at z=0, bowler's stumps at z=-20.1, +x is screen right from behind the striker.
   "Batter coords" mirror x so that + is always the off side. */
(function (G) {
  const R = 62, CZ = -10, PITCH = 20.1, HIT_Z = -1.3, STEP = 1 / 60, RUN_T = 2.4;
  const rnd = Math.random, cl = (v, a, b) => v < a ? a : v > b ? b : v, pick = a => a[Math.floor(rnd() * a.length)];
  const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rnd(); return (s - 3) * 1.414; };
  const P = (t, i) => G.team(t).p[i];
  // win: timing window, slow: ball flight, sure: how far outside the window a swing still connects, edge: where clean hits end, life: chance to survive a straight miss, hands: how well catches stick, aim: penalty for hitting across the line, pow: bat speed
  const DIFF = [{ n: 'Gully', win: 2.4, slow: 1.6, sure: 3, edge: .95, life: .75, hands: .88, aim: .15, pow: 1.04, run: .2, ai: -.05, bowl: -30 }, { n: 'Keertipur', win: 1.85, slow: 1.4, sure: 1.8, edge: .9, life: .5, hands: .95, aim: .3, pow: 1.02, run: .1, ai: 0, bowl: -18 }, { n: 'Sagarmatha', win: 1.4, slow: 1.18, sure: 1.2, edge: .84, life: .25, hands: 1, aim: .6, pow: 1, run: 0, ai: .05, bowl: -6 }], FAIR = { sure: 0, edge: .76, life: 0, hands: 1, aim: 1, pow: 1, run: 0 };
  const ease = M => M.user && cur(M).bat === M.user ? DIFF[M.diff] : FAIR;
  const ovs = b => Math.floor(b / 6) + '.' + b % 6;

  /* ---------- match state (plain JSON, so it can be saved) ---------- */
  function innings(bat, bowl, target) {
    return { bat, bowl, runs: 0, wk: 0, balls: 0, ex: 0, st: 0, ns: 1, next: 2, bs: {}, bw: {}, bowler: -1, last: -1, over: [], hist: [], fow: [], fh: false, target: target || 0, done: false, pship: 0 };
  }
  function newMatch(o) { // {a,b,overs,user,diff,first,maxW,sup}
    return { a: o.a, b: o.b, overs: o.overs, maxW: o.maxW || 10, user: o.user || null, diff: o.diff == null ? 1 : o.diff, sup: o.sup || 0, stage: o.stage || '', venue: o.venue || 0, home: o.home || o.a,
      inn: [innings(o.first, o.first === o.a ? o.b : o.a)], done: false, win: null, how: '' };
  }
  const cur = M => M.inn[M.inn.length - 1];
  const quota = M => Math.max(1, Math.ceil(M.overs / 5));
  const bstat = (I, i) => I.bs[i] || (I.bs[i] = { r: 0, b: 0, f: 0, s: 0, out: '' });
  const wstat = (I, i) => I.bw[i] || (I.bw[i] = { b: 0, r: 0, w: 0, d: 0 });
  function bowlers(M) { // who may bowl the next over
    const I = cur(M), q = quota(M) * 6;
    let l = G.team(I.bowl).p.filter(p => p.type !== '-' && (I.bw[p.i] ? I.bw[p.i].b : 0) < q && p.i !== I.last);
    if (!l.length) l = G.team(I.bowl).p.filter(p => p.type !== '-' && p.i !== I.last);
    return l.sort((x, y) => y.bowl - x.bowl);
  }
  function aiBowler(M) { // keep the best for the start and the death, and never paint into a corner
    const I = cur(M), l = bowlers(M), left = M.overs - Math.floor(I.balls / 6), q = quota(M) * 6;
    const main = l.filter(p => p.bowl >= 55), c = main.length ? main : l, prog = 1 - left / M.overs;
    const sc = p => p.bowl + (p.type === 'F' && (prog < .25 || prog > .75) ? 10 : 0) + ('OLS'.includes(p.type) && prog >= .25 && prog <= .75 ? 10 : 0)
      + (q - (I.bw[p.i] ? I.bw[p.i].b : 0)) * .8 - (I.bw[p.i] && I.bw[p.i].b ? (I.bw[p.i].r / I.bw[p.i].b - 1.3) * 7 : 0) + rnd() * 8;
    return c.map(p => [sc(p), p]).sort((x, y) => y[0] - x[0])[0][1].i;
  }

  /* ---------- bowling ---------- */
  const KINDS = {
    F: { stock: ['Good length', 6.6], out: ['Outswinger', 6], in: ['Inswinger', 5.6], york: ['Yorker', 1.5], bounce: ['Bouncer', 10.4], slow: ['Slower ball', 5.6] },
    O: { stock: ['Off break', 5], wrong: ['Doosra', 5], quick: ['Arm ball', 5.8], loop: ['Flighted', 3.8] },
    L: { stock: ['Leg break', 5], wrong: ['Googly', 5], quick: ['Flipper', 5.8], loop: ['Flighted', 3.8] },
    S: { stock: ['Orthodox', 5], wrong: ['Arm ball', 5.4], quick: ['Quicker one', 6], loop: ['Flighted', 3.8] },
  };
  KINDS.M = KINDS.F;
  const isSpin = p => 'OLS'.includes(p.type);
  // err: 0 perfect .. 1 awful. line in batter coords, len = metres in front of the stumps
  function delivery(M, o) {
    const I = cur(M), b = P(I.bowl, I.bowler), s = P(I.bat, I.st), spin = isSpin(b), K = KINDS[b.type][o.kind];
    const err = cl(o.err, 0, 1), wob = err * (1.25 - b.bowl / 160);
    const len = cl((o.len == null ? K[1] : o.len) + gauss() * wob * 3.2, .3, 12), aimed = (o.line == null ? .2 : o.line) + gauss() * wob * .62;
    let swing = 0, turn = 0, sk = b.bowl / 100;
    // side the ball moves to, in world x, for a right-arm bowler
    if (!spin) { swing = o.kind === 'out' ? .55 * sk : o.kind === 'in' ? -.5 * sk : (rnd() - .5) * .22; if (b.la) swing *= 1; turn = (rnd() - .5) * .18; }
    else {
      const dir = b.type === 'O' ? -1 : 1, m = s.lh ? -1 : 1; // off break turns to world -x; leg break and left-arm spin to +x
      turn = (o.kind === 'wrong' ? (b.type === 'S' ? .1 : -.8) : o.kind === 'quick' ? .2 : o.kind === 'loop' ? 1.15 : 1) * dir * (.2 + .42 * sk) * m;
      swing = -turn * .35;
    }
    const base = b.type === 'F' ? 126 + b.bowl * .24 : b.type === 'M' ? 118 + b.bowl * .1 : 82 + b.bowl * .08;
    const kmh = Math.round(base * (o.kind === 'slow' ? .8 : o.kind === 'quick' ? 1.12 : o.kind === 'loop' ? .92 : 1) + gauss() * 2.5);
    const T = cl(118 / kmh, .78, 1.42) * (M.user === I.bat ? DIFF[M.diff].slow : 1) + (o.kind === 'slow' ? .06 : 0); // slower than life, so that people can hit it
    const line = aimed + (o.pitch ? turn * .6 * (s.lh ? -1 : 1) : 0); // people aim at the turf, so the ball still turns from there
    const wide = line > 1.02 || line < -.62 || (len > 11.4);
    const mv = Math.min(1, Math.abs(swing) + Math.abs(turn));
    let th = len < .8 ? .12 : len < 2.3 ? .8 : len < 4.2 ? .3 : len < 7.6 ? .52 : len < 9 ? .36 : .56;
    th += mv * .2 + (b.bowl - 62) / 190 + (kmh > 140 ? .06 : 0) + (o.kind === 'slow' || o.kind === 'wrong' ? .1 : 0) - err * .22 - (Math.abs(line) > .7 ? .05 : 0);
    if (M.user && I.bowl !== M.user) th += DIFF[M.diff].bowl / 100;
    const h = len > 9 ? 1.45 : len > 7.6 ? 1.1 : len > 4.2 ? .75 : len > 2.3 ? .42 : len > .8 ? .16 : .5;
    return { kind: o.kind, label: K[0], line, len, swing, turn, kmh, T, wide, nb: !!o.nb, th: cl(th, .05, .98), h, spin };
  }
  function aiDelivery(M) {
    const I = cur(M), b = P(I.bowl, I.bowler), prog = I.balls / (M.overs * 6), ks = Object.keys(KINDS[b.type]);
    const w = isSpin(b) ? { stock: 5, wrong: b.bowl / 35, quick: 1.6, loop: 1.6 } : { stock: 4, out: prog < .3 ? 3 : 1, in: prog < .3 ? 3 : 1, york: prog > .7 ? 4 : .6, bounce: 1.2, slow: prog > .4 ? 1.6 : .4 };
    let r = rnd() * ks.reduce((s, k) => s + w[k], 0), kind = ks[0];
    for (const k of ks) { r -= w[k]; if (r <= 0) { kind = k; break; } }
    return delivery(M, { kind, err: cl(Math.abs(gauss()) * (.62 - b.bowl / 230), 0, 1), line: pick([-.02, .08, .2, .3, .45]), nb: rnd() < .006 });
  }

  /* ---------- fields: [angle from straight, metres], + is the off side ---------- */
  const FIELDS = {
    attack: ['Attacking', [[166, 13], [88, 26], [52, 27], [18, 28], [-18, 28], [-55, 27], [-92, 26], [138, 50], [-112, 52]]],
    normal: ['Balanced', [[86, 27], [46, 28], [15, 30], [-46, 28], [-140, 25], [66, 60], [-17, 66], [-62, 62], [-102, 54]]],
    defend: ['Defensive', [[50, 28], [94, 27], [-44, 28], [-140, 26], [17, 66], [-17, 66], [63, 61], [-60, 61], [-104, 54]]],
  };
  function fielders(M, preset) { // 9 fielders + keeper + bowler, each {x,z,i}
    const I = cur(M), m = P(I.bat, I.st).lh ? -1 : 1, sq = G.team(I.bowl).p, wk = sq.find(p => p.role === 'wk') || sq[0], spin = isSpin(P(I.bowl, I.bowler));
    const rest = sq.filter(p => p !== wk && p.i !== I.bowler);
    const out = FIELDS[preset][1].map(([a, d], k) => { let r = a * Math.PI / 180, x = Math.sin(r) * d * m, z = -Math.cos(r) * d; const q = Math.hypot(x, z - CZ); if (q > R - 3) { x *= (R - 3) / q; z = CZ + (z - CZ) * (R - 3) / q; } return { x, z, i: rest[k].i }; });
    out.push({ x: .25 * m, z: spin ? 1.6 : 8.5, i: wk.i, wk: true }, { x: sq[I.bowler].la ? -.6 : .6, z: -16.5, i: I.bowler, bowler: true });
    return out;
  }
  function autoField(M) { const I = cur(M), p = I.balls / (M.overs * 6); return p < .3 ? 'attack' : p > .72 ? 'defend' : 'normal'; }

  /* ---------- ball flight and fielding ---------- */
  const inside = (x, z) => x * x + (z - CZ) * (z - CZ) < R * R;
  function flight(h) {
    const e = h.el * Math.PI / 180, a = h.az * Math.PI / 180, path = []; let x = h.x, y = h.y, z = HIT_Z, vy = h.v * Math.sin(e), vh = h.v * Math.cos(e), b = -1, end = null;
    const dx = Math.sin(a), dz = -Math.cos(a);
    for (let i = 0; i < 660; i++) {
      path.push([x, y, z]); 
      if (!inside(x, z) && !end) end = { t: i * STEP, k: b < 0 ? 'six' : 'four', n: i };
      if (end && i > end.n + 55) break;
      if (vh < .25 && y < .06) break;
      const air = y > .06 || vy > 0;
      if (air) { vy -= 9.8 * STEP; vh *= 1 - .0016 * vh * STEP * 2.6; } else vh -= (1.3 + vh * .1) * STEP;
      if (vh < 0) vh = 0;
      x += dx * vh * STEP; z += dz * vh * STEP; y += vy * STEP;
      if (y < .036 && vy < 0) { y = .036; if (b < 0) b = i; if (vy < -1) { vy *= -.44; vh *= .8; } else vy = 0; }
    }
    return { path, bounce: b < 0 ? 1e9 : b, end };
  }
  function field(M, h, fs) {
    const I = cur(M), f = flight(h), lim = f.end ? f.end.n : f.path.length - 1; let best = null;
    for (const q of fs) {
      const p = P(I.bowl, q.i), v = 4.3 + p.spd * .028, rt = q.bowler ? .6 : .34, rc = .45 + p.fld * .004;
      for (let n = 4; n <= lim; n++) {
        if (best && n >= best.n) break;
        const s = f.path[n], air = n < f.bounce; if (s[1] > 2.6) continue;
        const d = Math.hypot(s[0] - q.x, s[2] - q.z), need = Math.max(0, d - rc) / v + rt, slack = n * STEP - need;
        if (d < rc ? n * STEP > .16 : slack >= 0) {
          if (!best || n < best.n) best = { n, q, p, air, slack: d < rc ? n * STEP - .2 : slack, d };
          break;
        }
      }
    }
    const res = { path: f.path, bounce: f.bounce, end: f.end, fs };
    if (!best) {
      if (f.end) { res.k = f.end.k; res.runs = f.end.k === 'six' ? 6 : 4; return res; }
      const s = f.path[lim], q = fs.map(q => [Math.hypot(q.x - s[0], q.z - s[2]), q]).sort((a, b) => a[0] - b[0])[0];
      best = { n: lim, q: q[1], p: P(I.bowl, q[1].i), air: false, extra: q[0] / 6.5 };
    }
    let tf = best.n * STEP + (best.extra || 0), s = f.path[best.n];
    if (best.air) {
      const spd = h.v, ch = cl(.46 + (best.p.fld - 55) * .0155 + best.slack * .16 - (spd > 26 && best.n * STEP < 1.1 ? .28 : 0) - (best.d > .9 && best.slack < .12 ? .16 : 0), .22, .97) * ease(M).hands;
      if (best.p.fld > 60 || rnd() < ch) { res.k = 'caught'; // a good fielder who gets there always holds it
        res.runs = 0; res.t = tf; res.by = best.q; res.pos = s; return res; }
      res.drop = true; tf += 1.1;
    } else if (rnd() < .035 + (80 - best.p.fld) * .003) { res.fumble = true; tf += .8; }
    res.k = 'field'; res.t = tf; res.n = best.n; res.by = best.q; res.pos = [s[0], .1, s[2]];
    const dk = Math.hypot(s[0], s[2]), db = Math.hypot(s[0], s[2] + PITCH), near = Math.min(dk, db);
    res.end2 = dk <= db ? 0 : 1; res.tball = tf + .47 + near / (22 + best.p.fld * .06);
    const pace = RUN_T * (1.08 - (P(I.bat, I.st).spd + P(I.bat, I.ns).spd) / 2 / 640); res.pace = pace;
    res.runs = cl(Math.floor((res.tball - .12) / pace), 0, 3);
    return res;
  }

  /* ---------- bat on ball ---------- */
  function swingWindow(M, d) { const p = P(cur(M).bat, cur(M).st); return .172 * (.47 + p.bat / 145) * (1.28 - .5 * d.th) * (M.user === cur(M).bat ? DIFF[M.diff].win : 1); }
  // shot: null (left alone) or {dt seconds early(-)/late(+), aim degrees in batter coords, loft}
  function resolve(M, d, shot, fs) {
    const I = cur(M), p = P(I.bat, I.st), m = p.lh ? -1 : 1, W = swingWindow(M, d), E = ease(M), onStumps = Math.abs(d.line + (d.turn * .3)) < .19 && d.h < .8;
    const wk = fs.find(f => f.wk), own = E !== FAIR; let ec = shot ? shot.dt / W : 0; if (own && shot) { if (shot.soft) ec /= 1.5; if (Math.abs(ec) > E.edge * .78 && Math.abs(ec) <= (p.bat < 50 && !shot.soft ? Math.min(E.sure, 1 + (E.sure > 2 ? 1 : .2)) : E.sure)) ec = Math.sign(ec) * E.edge * .78; if (shot.soft && Math.abs(ec) <= 1) ec *= .5; }
    const base = { shot, W, fs, e: ec };
    if (d.wide && (!shot || Math.abs(shot.dt / W) > 1)) return { ...base, k: 'wide', runs: 1 };
    if (!shot) return { ...base, k: onStumps && rnd() >= E.life ? 'bowled' : 'dot', runs: 0, leave: true };
    const e = Math.abs(ec);
    if (e > 1) {
      if (onStumps && rnd() >= E.life) return { ...base, k: rnd() < .72 || d.len < 2 ? 'bowled' : rnd() < .6 ? 'lbw' : 'dot', runs: 0, miss: true };
      if (d.spin && !onStumps && shot.loft && d.len < 6 && rnd() >= E.life && rnd() < .14 + P(I.bowl, wk.i).fld / 500) return { ...base, k: 'stumped', runs: 0, miss: true, by: wk };
      return { ...base, k: 'dot', runs: 0, miss: true };
    }
    let az, el, v, q, edge = '';
    if (e > E.edge) { // edges
      const r = rnd(); q = .15;
      if (r < .4) { edge = 'outside edge'; if (rnd() < (.55 + (P(I.bowl, wk.i).fld - 70) * .012) * E.hands) return { ...base, k: 'caught', runs: 0, edge, behind: true, by: wk, q }; az = 132 + rnd() * 34; v = 13 + rnd() * 9; el = 2 + rnd() * 16; }
      else if (r < .72) { edge = 'inside edge'; if (onStumps && rnd() < .3 * (1 - E.life)) return { ...base, k: 'bowled', runs: 0, edge, q, miss: true }; az = -105 - rnd() * 50; v = 9 + rnd() * 9; el = 0; }
      else { edge = 'top edge'; az = shot.aim + gauss() * 45; v = 16 + rnd() * 5; el = 52 + rnd() * 18; }
    } else {
      const ideal = d.line * 75 + (d.len > 8 ? -20 : 0), mis = Math.min(1, Math.abs(shot.aim - ideal) / 170);
      q = cl(1 - Math.pow(e / (E.edge + .04), 1.7) * .72 - mis * .22 * E.aim - d.th * .1 + (p.bat - 70) / 420, .08, 1);
      if (shot.loft && d.len < 2.3 && d.len > .8) q *= .66;
      if (d.h > 1.3 && Math.abs(shot.aim) < 40) q *= .72;
      const pw = .21 + p.pow / 100 * 1.02;
      v = (shot.loft ? 12.5 + 19 * pw : 9 + 21 * pw) * (.42 + .6 * q) * E.pow * (shot.soft ? .4 : 1);
      if (Math.abs(shot.aim) > 105) v *= .86;
      el = shot.loft ? 19 + rnd() * 17 + (1 - q) * rnd() * 26 : q < .4 && rnd() < .3 ? rnd() * (1 - q) * 24 : -1.5 - cl(d.h, 0, 1.5) * 4.5 - rnd() * 2;
      if (shot.soft) el = 0;
      az = shot.aim + ec * 34 * (own ? .6 : 1) + gauss() * (3 + (1 - q) * 12);
    }
    const hit = { v, el, az: az * m, x: d.line * m, y: cl(d.h, .15, 1.4) }, r = field(M, hit, fs);
    return { ...base, ...r, hit, q, edge, perfect: !edge && e < .26 };
  }
  function aiShot(M, d, fs) {
    const I = cur(M), p = P(I.bat, I.st), left = M.overs * 6 - I.balls, wk = M.maxW - I.wk, prog = I.balls / (M.overs * 6);
    if (d.wide && rnd() < .85) return null;
    let ag = .34 + (20 - M.overs) * .024 + prog * prog * .42 - (4 - Math.min(4, wk)) * .06 + (p.pow - 65) * .004;
    if (I.target) { const rr = (I.target - I.runs) / Math.max(1, left) * 6; ag += (rr - 8.6 - (20 - M.overs) * .19) * .04; }
    if (bstat(I, I.st).b < 4) ag -= .1;
    ag = cl(ag + (.4 - d.th) * .3, .04, .95);
    const W = swingWindow(M, d); let s = .36 - (p.bat - 60) * .0036 + d.th * .1 + (I.fh ? -.05 : 0);
    if (M.user && M.user !== I.bat) s -= DIFF[M.diff].ai;
    const loft = rnd() < ag * ag * .95, soft = !loft && rnd() < (.42 - ag) * .5;
    if (soft) s *= .72; if (loft) s *= 1.08;
    const m = p.lh ? -1 : 1, gaps = [-95, -70, -50, -28, -8, 12, 32, 55, 78, 100].map(a => {
      const g = Math.min(...fs.filter(f => !f.wk && !f.bowler && Math.hypot(f.x, f.z) < 40 !== loft).map(f => Math.abs(Math.atan2(f.x * m, -f.z) * 57.3 - a)).concat(60));
      return [g * .5 - Math.abs(a - d.line * 75) * .2 + rnd() * 22, a];
    }).sort((x, y) => y[0] - x[0]);
    return { dt: gauss() * s * W, aim: gaps[0][1] + gauss() * 6, loft, soft };
  }

  /* ---------- scoring ---------- */
  function apply(M, d, r) { // returns events for the screen
    const I = cur(M), b = bstat(I, I.st), w = wstat(I, I.bowler), ev = { over: false, wicket: null, inn: false, match: false, fifty: 0 }, fh = I.fh;
    bstat(I, I.ns);
    if (d.nb) { I.runs++; I.ex++; w.r++; }
    let runs = r.runs || 0, mark;
    const isOut = ['bowled', 'caught', 'lbw', 'stumped'].includes(r.k) && !(fh || d.nb), ro = r.k === 'runout';
    if (r.k === 'wide') { I.runs++; I.ex++; w.r++; mark = 'Wd'; }
    else {
      const legal = !d.nb; b.b++;
      if (legal) { I.balls++; w.b++; if (!runs) w.d++; }
      if (['bowled', 'caught', 'lbw', 'stumped'].includes(r.k)) runs = 0;
      const pre = b.r; I.runs += runs; b.r += runs; w.r += runs; I.pship += runs; if (runs === 4 && r.k === 'four') b.f++; if (r.k === 'six') b.s++;
      if (pre < 50 && b.r >= 50) ev.fifty = 50; if (pre < 100 && b.r >= 100) ev.fifty = 100;
      mark = isOut || ro ? 'W' : d.nb ? 'N' + (runs || '') : String(runs);
      if (isOut || ro) {
        const who = ro && r.outNs ? I.ns : I.st, B = G.team(I.bowl).p, bn = B[I.bowler].n, fn = r.by ? B[r.by.i].n : '';
        const txt = r.k === 'bowled' ? 'b ' + bn : r.k === 'lbw' ? 'lbw b ' + bn : r.k === 'stumped' ? 'st ' + fn + ' b ' + bn : ro ? 'run out (' + fn + ')' : r.by.i === I.bowler ? 'c & b ' + bn : 'c ' + fn + ' b ' + bn;
        bstat(I, who).out = txt; I.wk++; if (!ro) w.w++; I.fow.push([I.runs, I.wk, ovs(I.balls), who]); I.pship = 0; ev.wicket = { who, txt, k: r.k };
        if (runs % 2) { const t = I.st; I.st = I.ns; I.ns = t; }
        if (I.wk < M.maxW && I.next < 11) { const n = I.next++; if (I.st === who) I.st = n; else I.ns = n; bstat(I, n); }
      } else if (runs % 2) { const t = I.st; I.st = I.ns; I.ns = t; }
    }
    I.fh = d.nb || (fh && r.k === 'wide'); I.over.push(mark);
    const won = I.target && I.runs >= I.target;
    if (I.balls % 6 === 0 && I.balls && r.k !== 'wide' && !d.nb) { ev.over = true; I.hist.push([I.runs, I.wk]); if (!won) { I.last = I.bowler; I.bowler = -1; ev.marks = I.over; I.over = []; const t = I.st; I.st = I.ns; I.ns = t; } }
    if (won || I.wk >= M.maxW || I.balls >= M.overs * 6) {
      I.done = true; ev.inn = true; if (!ev.over) I.hist.push([I.runs, I.wk]);
      if (M.inn.length === 2) finish(M, ev);
    }
    return ev;
  }
  function finish(M, ev) {
    const [x, y] = M.inn; M.done = true; ev.match = true;
    if (y.runs > x.runs) { M.win = y.bat; const w = M.maxW - y.wk; M.how = `won by ${w} wicket${w > 1 ? 's' : ''}`; }
    else if (x.runs > y.runs) { M.win = x.bat; const n = x.runs - y.runs; M.how = `won by ${n} run${n > 1 ? 's' : ''}`; }
    else M.how = 'Match tied';
    if (M.win && M.sup) M.how = 'won the super over';
  }
  function second(M) { const x = M.inn[0]; M.inn.push(innings(x.bowl, x.bat, x.runs + 1)); }
  // one more run than is safe: made, or run out by the throw. bonus is extra time in hand
  function oneMore(r, bonus) {
    const m = extraRun(r).margin + (bonus || 0); if (m + gauss() * .2 > 0) return { ...r, runs: r.runs + 1, ext: true };
    return { ...r, k: 'runout', outNs: (r.end2 === 1) !== (r.runs % 2 === 0), ext: true, tried: r.runs + 1 };
  }
  function aiRuns(r) { return r.k === 'field' && r.runs < 3 && extraRun(r).margin > 0 && rnd() < .22 ? oneMore(r) : r; } // batters who back themselves
  function simBall(M) {
    const I = cur(M); if (I.bowler < 0) I.bowler = aiBowler(M);
    const fs = fielders(M, autoField(M)), d = aiDelivery(M), r = aiRuns(resolve(M, d, aiShot(M, d, fs), fs)); return apply(M, d, r);
  }
  function simInnings(M) { while (!cur(M).done) simBall(M); }
  function simMatch(M) { while (!M.done) { if (cur(M).done) second(M); simInnings(M); } return M; }
  function superOver(M) { // the side that batted second bats first
    return newMatch({ a: M.a, b: M.b, overs: 1, maxW: 2, user: M.user, diff: M.diff, first: M.inn[1].bat, sup: (M.sup || 0) + 1, stage: M.stage, venue: M.venue, home: M.home });
  }
  // extra run called by the user: success if the runners beat the throw
  function extraRun(res) {
    const need = (res.runs + 1) * res.pace, margin = res.tball + .35 - need; // how much time is in hand
    return { ok: margin + gauss() * .28 > 0, margin };
  }
  function motm(M) {
    let best = null; const acc = {};
    M.inn.forEach(I => { for (const i in I.bs) { const s = I.bs[i], k = I.bat + i; acc[k] = (acc[k] || 0) + s.r + s.s * 2 + s.f + (s.b > 5 ? (s.r / s.b - 1.3) * s.b * .5 : 0); }
      for (const i in I.bw) { const s = I.bw[i], k = I.bowl + i; acc[k] = (acc[k] || 0) + s.w * 24 + (s.b * 1.4 - s.r) * .8; } });
    for (const k in acc) { const v = acc[k] + (k.slice(0, 3) === M.win ? 14 : 0); if (!best || v > best[0]) best = [v, k.slice(0, 3), +k.slice(3)]; }
    return { team: best[1], i: best[2] };
  }

  /* ---------- league ---------- */
  function newLeague(user, overs, diff) {
    const t = G.TEAMS.map(x => x.id).sort(() => rnd() - .5), rounds = [];
    for (let r = 0; r < 7; r++) { const g = []; for (let i = 0; i < 4; i++) g.push(i || r & 1 ? { a: t[i], b: t[7 - i] } : { a: t[7], b: t[0] }); rounds.push(g); t.splice(1, 0, t.pop()); }
    return { user, overs, diff, rounds, r: 0, po: null, bat: {}, bowl: {}, champ: null, tab: Object.fromEntries(G.TEAMS.map(x => [x.id, { p: 0, w: 0, l: 0, t: 0, pts: 0, rf: 0, bf: 0, ra: 0, ba: 0, form: '' }])) };
  }
  const nrr = s => (s.bf ? s.rf / s.bf * 6 : 0) - (s.ba ? s.ra / s.ba * 6 : 0);
  const table = L => Object.entries(L.tab).map(([id, s]) => ({ id, ...s, nrr: nrr(s) })).sort((x, y) => y.pts - x.pts || y.nrr - x.nrr);
  const brief = M => ({ s: M.inn.map(I => [I.bat, I.runs, I.wk, ovs(I.balls)]), win: M.win, how: M.how });
  function record(L, g, M, group) {
    g.res = brief(M);
    M.inn.forEach(I => {
      for (const i in I.bs) { const s = I.bs[i], k = I.bat + i, o = L.bat[k] || (L.bat[k] = { r: 0, b: 0, s: 0, m: 0, hs: 0 }); o.r += s.r; o.b += s.b; o.s += s.s; o.m++; o.hs = Math.max(o.hs, s.r); }
      for (const i in I.bw) { const s = I.bw[i], k = I.bowl + i, o = L.bowl[k] || (L.bowl[k] = { w: 0, r: 0, b: 0, m: 0 }); o.w += s.w; o.r += s.r; o.b += s.b; o.m++; }
    });
    if (!group) return;
    const [x, y] = M.inn, bl = I => I.wk >= M.maxW ? M.overs * 6 : I.balls;
    [[x, y], [y, x]].forEach(([I, J]) => { const s = L.tab[I.bat]; s.p++; s.rf += I.runs; s.bf += bl(I); s.ra += J.runs; s.ba += bl(J);
      const w = M.win === I.bat ? 'W' : M.win ? 'L' : 'T'; s[w.toLowerCase()]++; s.pts += w === 'W' ? 2 : w === 'T' ? 1 : 0; s.form = (s.form + w).slice(-5); });
  }
  const loser = g => g.res.win === g.a ? g.b : g.a;
  function simGame(L, g, group) { let M = simMatch(newMatch({ a: g.a, b: g.b, overs: L.overs, first: rnd() < .5 ? g.a : g.b })); if (!M.win && !group) { let S = M; do S = simMatch(superOver(S)); while (!S.win); M.win = S.win; M.how = 'won the super over'; } record(L, g, M, group); return M; }
  function nextGame(L) { // the user's next game, or null when the league is over for them
    if (L.champ) return null;
    if (L.r < 7) return { g: L.rounds[L.r].find(g => g.a === L.user || g.b === L.user), stage: 'Round ' + (L.r + 1), group: true };
    const g = L.po.find(g => !g.res); return g && (g.a === L.user || g.b === L.user) ? { g, stage: g.n } : null;
  }
  function advance(L) { // call after the user's game, or to move on when they have none
    if (L.r < 7) { L.rounds[L.r].forEach(g => { if (!g.res) simGame(L, g, true); }); L.r++; if (L.r < 7) return; const t = table(L); L.po = [{ n: 'Qualifier 1', a: t[0].id, b: t[1].id }, { n: 'Eliminator', a: t[2].id, b: t[3].id }]; }
    for (;;) {
      const [q, e, q2, f] = L.po;
      if (q.res && e.res && !q2) L.po.push({ n: 'Qualifier 2', a: loser(q), b: e.res.win });
      else if (q2 && q2.res && !f) L.po.push({ n: 'Final', a: q.res.win, b: q2.res.win });
      else if (f && f.res) { L.champ = f.res.win; return; }
      const g = L.po.find(g => !g.res); if (!g || g.a === L.user || g.b === L.user) return; simGame(L, g, false);
    }
  }
  G.CC = { R, CZ, PITCH, HIT_Z, STEP, DIFF, KINDS, FIELDS, P, cur, quota, ovs, isSpin, newMatch, bowlers, aiBowler, delivery, aiDelivery, fielders, autoField, swingWindow, resolve, aiShot, apply, second, simBall, simInnings, simMatch, superOver, extraRun, oneMore, aiRuns, ease, motm, newLeague, table, record, nextGame, advance, cl, pick, gauss };
})(typeof window !== 'undefined' ? window : globalThis);
