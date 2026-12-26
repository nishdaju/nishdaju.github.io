/* Human players: smooth lofted bodies on a small skeleton. Hands and feet are placed, elbows and knees follow (two-bone IK).
   Local space: facing +z, left side is +x, feet on y=0. */
(function (G) {
  const V = THREE.Vector3, C = h => new THREE.Color(h), cl = (v, a, b) => v < a ? a : v > b ? b : v;
  const SKIN = ['#f0c3a0', '#dba67c', '#c68a5e', '#a86d45', '#7f4e30', '#5b3722'];
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: 0 });
  const shine = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .32, metalness: .05 });

  /* ---- geometry builder: many shapes, one mesh, colours in the vertices ---- */
  class Geo {
    constructor() { this.p = []; this.n = []; this.c = []; this.x = []; }
    add(g, color, m) { // color: Color or function(x,y,z) => Color
      if (m) g.applyMatrix4(m); const o = this.p.length / 3, P = g.attributes.position, N = g.attributes.normal;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), c = typeof color === 'function' ? color(x, y, z) : color; this.p.push(x, y, z); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(c.r, c.g, c.b); }
      if (g.index) for (let i = 0; i < g.index.count; i++) this.x.push(g.index.getX(i) + o); else for (let i = 0; i < P.count; i++) this.x.push(i + o);
      return this;
    }
    ball(color, x, y, z, rx, ry, rz, rot, lo) { return this.add(lo ? new THREE.SphereGeometry(1, lo, Math.ceil(lo * .7)) : new THREE.SphereGeometry(1, 14, 10), color, M(x, y, z, rot, rx, ry || rx, rz || rx)); }
    box(color, x, y, z, a, b, c, rot) { return this.add(new THREE.BoxGeometry(a, b, c), color, M(x, y, z, rot)); }
    tube(color, pts, r) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V(...p))), 12, r, 6), color); }
    mesh(m) { const g = new THREE.BufferGeometry(), a = (n, d) => g.setAttribute(n, new THREE.Float32BufferAttribute(d, 3)); a('position', this.p); a('normal', this.n); a('color', this.c); g.setIndex(this.x); const h = new THREE.Mesh(g, m || mat); h.castShadow = true; h.receiveShadow = true; return h; }
  }
  const M = (x, y, z, r, a = 1, b = 1, c = 1) => new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r || [0, 0, 0]))), new V(a, b, c));
  // rings: [y, rx, rz, x, z]; smooth in between. sq > 2 squares the section off a little
  function ringAt(R, t) { const f = t * (R.length - 1), i = Math.min(R.length - 2, Math.floor(f)), u = f - i, g = (k, j) => (R[cl(k, 0, R.length - 1)][j] || 0), o = [];
    for (let j = 0; j < 5; j++) { const a = g(i - 1, j), b = g(i, j), c = g(i + 1, j), d = g(i + 2, j); o.push(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u)); } return o; }
  function loft(R, seg = 16, rows = 0, off, a0 = 0, a1 = Math.PI * 2, sq = 2) {
    rows = rows || (R.length - 1) * 3; const p = [], uv = [], x = [];
    for (let j = 0; j <= rows; j++) { const [y, rx, rz, ox, oz] = ringAt(R, j / rows);
      for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg, s = Math.sin(a), c = Math.cos(a), k = Math.pow(Math.pow(Math.abs(s), sq) + Math.pow(Math.abs(c), sq), -1 / sq);
        let X = Math.max(0, rx) * s * k, Z = Math.max(0, rz) * c * k, d = off ? off(a, y, X, Z) : 0; const l = Math.hypot(X, Z) || 1; p.push(ox + X + X / l * d, y, oz + Z + Z / l * d); uv.push(i / seg, j / rows); } }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; R[0][0] < R[R.length - 1][0] ? x.push(a, a + 1, b, b, a + 1, b + 1) : x.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(x); g.computeVertexNormals();
    if (a1 - a0 > 6.28) { const N = g.attributes.normal; for (let j = 0; j <= rows; j++) { const a = j * (seg + 1), b = a + seg, n = new V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, n.x, n.y, n.z); N.setXYZ(b, n.x, n.y, n.z); } }
    return g;
  }

  /* ---- body shapes ---- */
  const TORSO = [[-.1, .15, .1], [0, .158, .108], [.12, .15, .1], [.26, .175, .118, 0, .008], [.38, .195, .122, 0, .004], [.45, .182, .104, 0, -.006], [.495, .115, .082, 0, -.014], [.525, .068, .064, 0, -.01]];
  const HEAD = [[-.03, .062, .062, 0, -.014], [.04, .055, .058, 0, -.008], [.075, .055, .066, 0, .006], [.1, .064, .084, 0, .016], [.135, .076, .096, 0, .012], [.175, .084, .104, 0, .006], [.215, .087, .107, 0, .002], [.255, .086, .107, 0, -.002], [.295, .076, .095, 0, -.004], [.325, .05, .064, 0, -.006], [.338, .0, .0, 0, -.006]];
  function headMesh(o) {
    const g = new Geo(), skin = C(SKIN[o.tone]), dark = skin.clone().multiplyScalar(.72), hairC = C(o.umpire ? '#b9b4ab' : o.light ? '#a5713c' : o.tone > 3 ? '#17110e' : '#211813'), lip = skin.clone().lerp(C('#a4453d'), .42);
    const jaw = (x, y, z) => y < .143 + Math.min(.06, Math.max(0, .085 - z) * .75) && y > .066 && z > -.03 && !(Math.abs(x) < .024 && y > .118 && y < .136 && z > .09);
    const stub = skin.clone().lerp(hairC, .34), bd = hairC.clone().lerp(skin, .12);
    g.add(loft(HEAD, 28, 34, (a, y, X, Z) => o.beard === 2 && jaw(X, y, Z) ? .008 : (y > .2 && y < .232 && Z > .06 && Math.abs(X) > .012 && Math.abs(X) < .055 ? -.007 : 0)), (x, y, z) => jaw(x, y, z) && o.beard ? (o.beard === 2 ? bd : stub) : y < .07 ? skin.clone().multiplyScalar(.9) : skin);
    g.ball(skin, 0, .172, .106, .0135, .015, .016).ball(skin, 0, .192, .104, .0085, .026, .011, [-.25, 0, 0]).ball(dark, -.0085, .166, .109, .0055, .004, .005).ball(dark, .0085, .166, .109, .0055, .004, .005);
    for (const s of [-1, 1]) {
      g.ball(skin, s * .087, .2, -.004, .012, .028, .019, [0, s * .35, 0]).ball(dark, s * .093, .2, .001, .006, .016, .01);
      g.ball(C('#fbf7f0'), s * .034, .2165, .0885, .0178, .0122, .0108).ball(C(o.tone < 1 && o.light ? '#4a7fae' : '#3a2113'), s * .0335, .2165, .0967, .0084, .0092, .0046).ball(C('#050303'), s * .0335, .2165, .1, .0042, .0046, .002).ball(C('#ffffff'), s * .0335 + .003, .2195, .1008, .0016);
      g.ball(skin.clone().multiplyScalar(.86), s * .034, .2272, .0895, .019, .0055, .0118, [.25, 0, 0]);
      g.box(hairC, s * .035, .2425, .0985, .034, .0068, .008, [0, s * .3, s * .07]);
    }
    g.ball(lip, 0, .1295, .1035, .0225, .0052, .0085).ball(lip.clone().multiplyScalar(1.12), 0, .1205, .102, .0175, .0056, .0085).tube(C('#5a201d'), [[-.026, .1295, .1005], [-.013, .1252, .1085], [0, .1245, .1105], [.013, .1252, .1085], [.026, .1295, .1005]], .0014);
    if (o.mou || o.beard === 2) g.ball(hairC, -.0135, .1425, .1075, .0175, .0062, .0072, [0, -.18, .16]).ball(hairC, .0135, .1425, .1075, .0175, .0062, .0072, [0, .18, -.16]);
    const hat = o.hat;
    if (o.hair !== 'bald') { // hair is a shell that dips under the skin outside the hairline
      const top = hat ? .245 : .4, lg = o.hair === 'long', th = o.hair === 'curly' ? .03 : .017;
      g.add(loft(HEAD.slice(1), 40, 44, (a, y, X, Z) => { const f = Math.cos(a), line = f > .55 ? .272 + .012 * Math.cos(a * 6) : f > .1 ? .272 - (.55 - f) * .14 : f > -.25 ? .175 : lg ? .05 : .115;
        const ear = Math.abs(f) < .2 && y < .225; if (y < line || ear || y > top) return -.022; const e = cl((y - line) / .018, .15, 1); return th * e * (o.hair === 'curly' ? 1 + .35 * Math.sin(a * 9) * Math.sin(y * 170) : 1 + .12 * Math.sin(a * 17 + y * 40)) + (lg && f < 0 ? .01 : 0); }), (x, y, z) => hairC.clone().multiplyScalar(.85 + .3 * Math.abs(Math.sin(x * 130 + z * 40))));
      if (!hat) g.ball(hairC, 0, .328, -.002, .06, o.hair === 'curly' ? .035 : .024, .074).ball(hairC, .012, .318, .052, .052, .023, .034, [.3, .2, 0]);
    }
    if (o.umpire) { const w = C('#f7f3e8'); g.add(loft([[.262, .1, .122], [.3, .1, .12], [.36, .088, .105], [.37, .0, .0]], 24, 9), w).add(loft([[.262, .1, .122], [.256, .17, .195], [.262, .172, .197], [.27, .1, .122]], 28, 9), w).add(loft([[.27, .1025, .1245], [.292, .1025, .1235]], 24, 2), C('#1b2a4a')); }
    return g;
  }
  function headgear(o) {
    if (!o.hat || o.umpire) return null; const g = new Geo(), a = C(o.c1), b = C(o.c2);
    if (o.hat === 'cap') {
      const seam = a.clone().multiplyScalar(.8);
      g.add(loft([[.243, .094, .115, 0, -.002], [.28, .096, .116, 0, -.003], [.32, .085, .102, 0, -.005], [.348, .05, .06, 0, -.008], [.357, .0, .0, 0, -.008]], 28, 14), (x, y, z) => Math.abs((Math.atan2(x, z) * 3 / Math.PI + 6.5) % 1 - .5) < .03 ? seam : a).ball(b, 0, .357, -.008, .009, .006, .009);
      const br = new THREE.SphereGeometry(1, 24, 8, 0, Math.PI, 0, Math.PI); g.add(br, (x, y, z) => z > .175 ? a.clone().multiplyScalar(.85) : a, M(0, .25, .085, [.16, 0, 0], .088, .01, .108)); g.ball(b, 0, .292, .11, .023, .021, .008, [-.25, 0, 0]);
    } else {
      g.add(loft([[.165, .106, .12, 0, -.022], [.215, .11, .13, 0, -.008], [.27, .11, .134, 0, -.004], [.32, .097, .118, 0, -.006], [.358, .058, .07, 0, -.01], [.37, .0, .0, 0, -.01]], 32, 20, (an, y, X, Z) => Math.cos(an) > .28 && y < .248 ? -.03 : 0), a);
      g.add(new THREE.SphereGeometry(1, 24, 8, 0, Math.PI, 0, Math.PI), a.clone().multiplyScalar(.9), M(0, .254, .098, [.14, 0, 0], .1, .011, .076));
      const st = C('#c9ced6'); for (const y of [.205, .178, .15, .122]) { const k = .145 + (.205 - y) * .12; g.tube(st, [[-.106, y + .012, .035], [-.078, y, k - .035], [0, y - .002, k + .012], [.078, y, k - .035], [.106, y + .012, .035]], .0032); }
      g.tube(st, [[-.032, .245, .15], [-.03, .18, .163], [-.026, .118, .162]], .003).tube(st, [[.032, .245, .15], [.03, .18, .163], [.026, .118, .162]], .003).ball(b, 0, .3, .122, .024, .022, .01, [-.3, 0, 0]);
    }
    return g.mesh(shine);
  }
  const jerseyCache = {};
  function jerseyTex(o) { // left half: back with name and number; right half: chest
    const k = o.c1 + o.c2 + o.n + o.num; if (jerseyCache[k]) return jerseyCache[k];
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.textAlign = 'center'; x.fillStyle = o.ink || '#fff';
    const last = o.n.split(' ').slice(1).join(' ').toUpperCase() || o.n.toUpperCase(); x.font = '800 34px Mukta,sans-serif'; const w = x.measureText(last).width; x.save(); x.translate(128, 58); x.scale(Math.min(1, 216 / w), 1); x.fillText(last, 0, 0); x.restore();
    x.font = '800 168px Mukta,sans-serif'; x.fillText(o.num, 128, 206); x.lineWidth = 3; x.strokeStyle = o.c2; x.strokeText(o.num, 128, 206);
    x.fillStyle = o.c2; x.font = '800 42px Mukta,sans-serif'; const s = (o.short || '').toUpperCase(), z = x.measureText(s).width; x.save(); x.translate(384, 130); x.scale(Math.min(1, 200 / z), 1); x.fillText(s, 0, 0); x.restore(); x.fillStyle = o.ink || '#fff'; x.font = '800 40px Mukta,sans-serif'; x.fillText(o.num, 384, 180);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return jerseyCache[k] = t;
  }

  /* ---- poses: flat arrays, so that they blend ---- */
  const K = ['x', 'y', 'z', 'yaw', 'lean', 'cy', 'roll', 'lx', 'ly', 'lz', 'rx', 'ry', 'rz', 'ax', 'ay', 'az', 'bx', 'by', 'bz', 'hy', 'hp', 'dx', 'dy', 'dz'];
  const DEF = [0, .92, 0, 0, .03, 0, 0, .11, 0, .02, -.11, 0, -.02, .27, .84, .07, -.27, .84, .07, 0, 0, 0, -1, .1];
  const pose = (o = {}) => { const p = DEF.slice(), s = (i, v) => v && v.forEach((n, j) => p[i + j] = n);
    if (o.hip) s(0, o.hip); for (const [k, i] of [['yaw', 3], ['lean', 4], ['cy', 5], ['roll', 6], ['hy', 19], ['hp', 20]]) if (o[k] != null) p[i] = o[k]; s(7, o.fl); s(10, o.fr); s(13, o.hl); s(16, o.hr); s(21, o.bat); return p; };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const mirror = p => { const q = p.slice(); for (let j = 0; j < 3; j++) { const s = j ? 1 : -1; q[7 + j] = p[10 + j] * s; q[10 + j] = p[7 + j] * s; q[13 + j] = p[16 + j] * s; q[16 + j] = p[13 + j] * s; } for (const i of [0, 3, 5, 6, 19, 21]) q[i] = -p[i]; return q; };
  const sm = t => t * t * (3 - 2 * t);
  const at = (A, t) => { if (t <= A[0][0]) return A[0][1]; for (let i = 1; i < A.length; i++) if (t <= A[i][0]) { const u = (t - A[i - 1][0]) / (A[i][0] - A[i - 1][0]); return mix(A[i - 1][1], A[i][1], A[i][2] ? A[i][2](u) : sm(u)); } return A[A.length - 1][1]; };
  function run(ph, k = 1) { const s = Math.sin(ph), c = Math.cos(ph); return pose({ hip: [0, .87 + .035 * Math.abs(c) * k, 0], lean: .2 + .1 * k, cy: s * -.22, fl: [.08, Math.max(0, c) * .3 * k + Math.max(0, -s) * .2 * k, s * .46 * k], fr: [-.08, Math.max(0, -c) * .3 * k + Math.max(0, s) * .2 * k, -s * .46 * k], hl: [.25, 1.1 + -s * .13, .14 - s * .3 * k], hr: [-.25, 1.1 + s * .13, .14 + s * .3 * k] }); }
  const lin = u => u, out = u => 1 - (1 - u) * (1 - u), inn = u => u * u;
  const POSE = {
    stand: pose(), hips: pose({ hl: [.24, 1.02, .02], hr: [-.24, 1.02, .02], fl: [.17, 0, .02], fr: [-.17, 0, 0] }),
    ready: pose({ hip: [0, .72, -.12], lean: .72, fl: [.27, 0, .02], fr: [-.27, 0, -.02], hl: [.17, .6, .36], hr: [-.17, .6, .36], hp: -.5 }),
    keep: pose({ hip: [0, .46, -.16], lean: .62, fl: [.24, 0, .04], fr: [-.24, 0, .04], hl: [.07, .3, .42], hr: [-.07, .3, .42], hp: -.45 }),
    take: pose({ hip: [0, .72, -.1], lean: .5, fl: [.24, 0, .04], fr: [-.24, 0, .04], hl: [.06, .82, .5], hr: [-.06, .82, .5], hp: -.3 }),
    high: pose({ hip: [0, .95, 0], lean: -.08, fl: [.17, 0, .08], fr: [-.17, 0, -.1], hl: [.07, 1.98, .26], hr: [-.07, 1.98, .26], hp: -.6 }),
    chest: pose({ hip: [0, .86, -.05], lean: .16, fl: [.2, 0, .08], fr: [-.2, 0, -.05], hl: [.07, 1.28, .42], hr: [-.07, 1.28, .42] }),
    pick: pose({ hip: [0, .5, -.15], lean: 1.02, fl: [.2, 0, .22], fr: [-.18, 0, -.3], hl: [.09, .1, .42], hr: [-.09, .1, .42], hp: -.4 }),
    dive: pose({ hip: [0, .3, 0], lean: 1.35, fl: [.12, .12, -.8], fr: [-.12, .2, -.82], hl: [.1, .24, .95], hr: [-.1, .24, .95], hp: -.8 }),
    joy: pose({ hip: [0, .94, 0], lean: -.12, fl: [.15, 0, 0], fr: [-.15, 0, 0], hl: [.45, 1.95, .1], hr: [-.45, 1.95, .1], hp: -.25 }),
    joy2: pose({ hip: [0, 1.12, 0], lean: -.1, fl: [.15, .32, -.2], fr: [-.15, .16, .1], hl: [.35, 2.15, .15], hr: [-.25, 1.75, .35], hp: -.25 }),
    sad: pose({ lean: .2, hp: .45, hl: [.12, 1.72, .1], hr: [-.12, 1.72, .1] }),
    lean: pose({ hip: [0, .9, 0], hl: [.2, .95, .22], hr: [-.22, 1.0, .1] }),
    // umpire signals
    uOut: pose({ hr: [-.3, 2.05, .3], hl: [.25, .85, -.05] }), u6: pose({ hl: [.24, 2.08, .05], hr: [-.24, 2.08, .05] }), uWide: pose({ hl: [.82, 1.42, .05], hr: [-.82, 1.42, .05] }),
    u4a: pose({ hr: [-.5, 1.32, .4], hl: [.25, .85, 0] }), u4b: pose({ hr: [.2, 1.28, .5], hl: [.25, .85, 0] }), uNb: pose({ hr: [-.82, 1.42, .05] }),
    // batting (right-hander: bowler is on +x, ball line is ahead on +z)
    stance: pose({ hip: [-.02, .82, -.04], yaw: .06, lean: .42, cy: .3, fl: [.21, 0, .02], fr: [-.21, 0, 0], hr: [-.1, .78, .33], bat: [-.28, -1, -.06], hy: .95, hp: -.22 }),
    lift: pose({ hip: [-.06, .84, -.02], yaw: -.1, lean: .3, cy: -.1, fl: [.24, .05, .06], fr: [-.24, 0, 0], hr: [-.4, 1.12, .2], bat: [-.72, .62, -.2], hy: 1.2, hp: -.15 }),
    off: pose({ hip: [0, .92, 0], lean: .1, hr: [-.32, .92, .16], bat: [.1, -1, .15], hy: .7 }),
    raise: pose({ hip: [0, .92, 0], lean: -.05, hr: [-.32, 1.95, .1], bat: [0, 1, .15], hy: .5, hp: -.2 }),
  };
  const S = POSE.stance, L = POSE.lift;
  const DR = [pose({ hip: [.22, .74, .12], yaw: .1, lean: .52, cy: .28, fl: [.56, 0, .3], fr: [-.26, 0, -.02], hr: [.22, .78, .52], bat: [-.12, -1, .12], hy: .75, hp: .1 }), pose({ hip: [.28, .8, .14], yaw: .3, lean: .22, cy: .5, fl: [.56, 0, .3], fr: [-.24, .06, .02], hr: [.5, 1.42, .4], bat: [.5, .72, .1], hy: .5, hp: -.1 }), pose({ hip: [.3, .84, .14], yaw: .5, lean: .06, cy: .8, fl: [.56, 0, .3], fr: [-.2, .06, .06], hr: [.32, 1.66, .06], bat: [-.35, .35, -.85], hy: .2, hp: -.15 })];
  const SWING = {
    drive: [[0, L], [.42, pose({ hip: [.1, .78, .06], lean: .46, cy: .02, fl: [.55, 0, .28], fr: [-.25, 0, 0], hr: [-.12, 1.0, .4], bat: [-.95, -.35, .05], hy: 1 })], [.6, DR[0], inn], [.78, DR[1], lin], [1.05, DR[2], out]],
    pull: [[0, L], [.4, pose({ hip: [-.08, .86, -.06], yaw: .1, lean: .2, cy: -.25, fl: [.3, .04, .02], fr: [-.28, 0, -.05], hr: [-.38, 1.22, .28], bat: [-.75, .2, .62], hy: 1.2 })], [.6, pose({ hip: [-.06, .86, -.02], yaw: .4, lean: .2, cy: .35, fl: [.34, 0, -.06], fr: [-.24, 0, .02], hr: [.12, 1.12, .52], bat: [.45, -.18, .88], hy: .5 }), inn], [.78, pose({ hip: [-.02, .88, 0], yaw: .8, lean: .12, cy: .7, fl: [.34, 0, -.1], fr: [-.2, .05, .06], hr: [.5, 1.3, .1], bat: [.7, .25, -.65], hy: .1 }), lin], [1.05, pose({ hip: [0, .9, 0], yaw: 1.1, lean: .06, cy: .85, fl: [.3, 0, -.14], fr: [-.16, .06, .1], hr: [.32, 1.55, -.18], bat: [-.5, .3, -.8], hy: -.2 }), out]],
    cut: [[0, L], [.4, pose({ hip: [-.1, .82, .02], lean: .34, cy: -.35, fl: [.24, 0, .05], fr: [-.3, 0, .24], hr: [-.42, 1.32, .3], bat: [-.6, .75, .1], hy: 1.2 })], [.6, pose({ hip: [-.08, .8, .06], lean: .44, cy: -.05, fl: [.22, .02, .02], fr: [-.28, 0, .3], hr: [-.06, 1.0, .62], bat: [.1, -.32, .95], hy: .8 }), inn], [.8, pose({ hip: [-.06, .84, .06], lean: .28, cy: .2, fl: [.22, .02, .02], fr: [-.28, 0, .3], hr: [.26, 1.2, .55], bat: [.92, .25, .3], hy: .7 }), lin], [1.05, pose({ hip: [-.04, .88, .04], lean: .16, cy: .4, fl: [.22, 0, .02], fr: [-.26, 0, .28], hr: [.36, 1.5, .35], bat: [.45, .85, -.2], hy: .7 }), out]],
    block: [[0, L], [.6, pose({ hip: [.2, .76, .12], lean: .5, cy: .2, fl: [.5, 0, .28], fr: [-.26, 0, 0], hr: [.3, .82, .5], bat: [-.22, -1, .08], hy: .8, hp: .15 }), inn], [1.05, pose({ hip: [.2, .77, .12], lean: .48, cy: .2, fl: [.5, 0, .28], fr: [-.26, 0, 0], hr: [.32, .84, .5], bat: [-.25, -1, .08], hy: .8, hp: .1 })]],
  };
  // bowling action for a right-armer; ball leaves at t=1
  const BOWL = [[0, run(0)], [.3, pose({ hip: [0, 1.0, 0], lean: .02, cy: -.4, fl: [.08, .3, .22], fr: [-.08, .22, -.12], hl: [.06, 1.58, .3], hr: [-.08, 1.36, .28] })], [.6, pose({ hip: [0, .9, .05], lean: -.2, cy: -.85, roll: .06, fl: [.08, .42, .5], fr: [-.1, 0, -.1], hl: [.14, 2.0, .2], hr: [-.35, .9, -.42], hy: .5 })], [.8, pose({ hip: [0, .87, .22], lean: -.08, cy: -.5, roll: .12, fl: [.06, 0, .72], fr: [-.1, 0, -.12], hl: [.24, 1.6, .5], hr: [-.48, 1.55, -.42], hy: .3 }), lin], [1, pose({ hip: [0, .9, .42], lean: .14, cy: .15, roll: .16, fl: [.06, 0, .72], fr: [-.1, .12, .05], hl: [.3, 1.06, .35], hr: [-.12, 2.08, .52] }), lin], [1.2, pose({ hip: [0, .84, .62], lean: .7, cy: .7, fl: [.06, 0, .72], fr: [-.1, .3, .5], hl: [.42, 1.2, .1], hr: [.22, .72, 1.02], hp: -.4 }), lin], [1.5, pose({ hip: [0, .86, .85], lean: .5, cy: .3, fl: [.1, .12, .6], fr: [-.1, 0, 1.15], hl: [.3, 1.0, .9], hr: [-.1, .95, 1.1], hp: -.3 })], [1.9, pose({ hip: [0, .78, 1.1], lean: .5, fl: [.22, 0, 1.1], fr: [-.2, 0, 1.12], hl: [.18, .8, 1.5], hr: [-.18, .8, 1.5], hp: -.3 })]];
  const THROW = [[0, pose({ hip: [0, .86, 0], cy: -.8, lean: -.1, fl: [.08, .1, .4], fr: [-.12, 0, -.2], hl: [.3, 1.5, .4], hr: [-.42, 1.5, -.35] })], [.16, pose({ hip: [0, .86, .2], cy: .1, lean: .1, fl: [.1, 0, .5], fr: [-.12, 0, -.2], hl: [.35, 1.1, .1], hr: [-.25, 1.95, .35] }), lin], [.36, pose({ hip: [0, .82, .3], cy: .6, lean: .5, fl: [.1, 0, .5], fr: [-.12, .2, .0], hl: [.35, 1.0, -.1], hr: [.15, .95, .7] }), out]];

  /* ---- the human ---- */
  const UA = .285, FA = .262, TH = .452, SH = .438, v1 = new V(), v2 = new V(), v3 = new V(), v4 = new V(), v5 = new V(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();
  function aim(o, from, dir, fwd) { v3.copy(dir).multiplyScalar(-1).normalize(); v4.copy(fwd).addScaledVector(v3, -fwd.dot(v3)); if (v4.lengthSq() < 1e-6) v4.set(0, 0, 1).addScaledVector(v3, -v3.z); v4.normalize(); v5.crossVectors(v3, v4); m1.makeBasis(v5, v3, v4); o.quaternion.setFromRotationMatrix(m1); o.position.copy(from); }
  function limb(up, lo, s, t, a, b, pole) { // both segments live in the same parent
    const d = v1.subVectors(t, s), D = cl(d.length(), .05, a + b - .002); d.normalize(); const ca = cl((a * a + D * D - b * b) / (2 * a * D), -1, 1), e = v2.copy(pole).addScaledVector(d, -pole.dot(d)); if (e.lengthSq() < 1e-5) e.set(0, 0, 1); e.normalize();
    const mid = new V().copy(s).addScaledVector(d, a * ca).addScaledVector(e, a * Math.sqrt(1 - ca * ca)), end = new V().copy(s).addScaledVector(d, D), p = pole.clone(); aim(up, s, new V().subVectors(mid, s), p); aim(lo, mid, new V().subVectors(end, mid), p); return end;
  }
  class Human {
    // o: {n,num,tone,beard,mou,hair,light,c1,c2,ink,short,hat:'cap'|'helmet'|'',bat,keeper,umpire,scale}
    constructor(o) {
      this.o = o; const g = this.g = new THREE.Group(), a = C(o.umpire ? '#e9edf2' : o.c1), b = C(o.umpire ? '#1b2a4a' : o.c2), pant = o.umpire ? C('#1d2230') : a.clone().multiplyScalar(.82), skin = C(SKIN[o.tone]), white = C('#f4f1e8'), glove = o.keeper ? b : C('#fbf8ef');
      const hip = this.hip = new THREE.Group(), chest = this.chest = new THREE.Group(), head = this.head = new THREE.Group(); g.add(hip); hip.add(chest); chest.add(head); head.position.set(0, .478, .0); head.scale.setScalar(1.16);
      const N = (geo, par, m) => { const h = geo.mesh(m); par.add(h); return h; };
      N(new Geo().add(loft([[-.165, .0, .0], [-.15, .06, .06], [-.115, .118, .098], [-.06, .16, .118], [.03, .158, .112], [.08, .14, .1]], 22, 9), pant), hip);
      const tor = new Geo().add(loft(TORSO, 28, 28, null, 0, Math.PI * 2, 2.3), (x, y, z) => { const an = Math.abs(x) / (Math.abs(z) + .01); return an > 2.6 && y < .36 && y > .0 ? b : y > .488 ? b : y < -.075 ? b : a; }); tor.ball(a, .155, .425, -.004, .068, .062, .066).ball(a, -.155, .425, -.004, .068, .062, .066); tor.ball(skin, 0, .49, -.006, .075, .05, .068); N(tor, chest);
      if (!o.umpire && o.n) { const T = jerseyTex(o), mt = new THREE.MeshStandardMaterial({ map: T, transparent: true, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2 }); this.tex = mt;
        const patch = (c, w, u0, y0, y1) => { const G2 = loft(TORSO, 14, 40, () => .004, c - w, c + w, 2.3), p = G2.attributes.position, uv = G2.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, u0 + uv.getX(i) * .5, (p.getY(i) - y0) / (y1 - y0)); const keep = [], x = G2.index; for (let i = 0; i < x.count; i += 3) { const ys = [0, 1, 2].map(k => p.getY(x.getX(i + k))); if (Math.min(...ys) >= y0 && Math.max(...ys) <= y1) keep.push(x.getX(i), x.getX(i + 1), x.getX(i + 2)); } G2.setIndex(keep); chest.add(new THREE.Mesh(G2, mt)); };
        patch(Math.PI, .95, 0, .06, .45); patch(0, .85, .5, .06, .45); }
      N(headMesh(o), head); const hg = headgear(o); if (hg) head.add(hg);
      const arm = () => { const up = new THREE.Group(), lo = new THREE.Group(), long = o.keeper || o.umpire;
        N(new Geo().add(loft([[.03, .0, .0], [.02, .045, .045], [-.04, .06, .062], [-.13, .055, .057], [-.185, .057, .059]], 16, 12), a).add(loft([[-.17, .0585, .0605], [-.192, .0595, .0615], [-.196, .04, .04]], 16, 4), b).add(loft([[-.17, .043, .045], [-.23, .04, .042], [-UA, .036, .038], [-UA - .02, .0, .0]], 14, 8), long ? a : skin), up);
        const f = new Geo().add(loft([[.03, .0, .0], [.012, .034, .036], [-.05, .041, .042], [-.15, .033, .034], [-.235, .025, .028], [-.265, .022, .021], [-.285, .0, .0]], 14, 14), long ? a : skin);
        if (o.bat || o.keeper) { const k = o.keeper ? 1.35 : 1; f.add(loft([[-.2, .036, .04], [-.235, .043, .046], [-.26, .042, .045]], 14, 5), b).ball(glove, 0, -.295, .008, .044 * k, .055 * k, .036 * k); for (let i = 0; i < 4; i++) f.ball(glove, (-.03 + i * .02) * k, -.295 - .038 * k, .02, .0125 * k, .032 * k, .018 * k, [-.35, 0, 0]); f.ball(glove, -.045 * k, -.29, .02, .014 * k, .032 * k, .016 * k, [0, 0, -.5]); }
        else { f.ball(skin, 0, -.285, .004, .031, .045, .02); for (let i = 0; i < 4; i++) f.ball(skin, -.0225 + i * .015, -.333 - (i === 1 || i === 2 ? .006 : 0), .008, .0085, .03, .0095, [-.25, 0, 0]); f.ball(skin, -.033, -.283, .012, .0095, .027, .01, [0, 0, -.55]); }
        N(f, lo); chest.add(up, lo); return [up, lo]; };
      this.aL = arm(); this.aR = arm();
      const leg = () => { const up = new THREE.Group(), lo = new THREE.Group(), ft = new THREE.Group();
        N(new Geo().add(loft([[.06, .0, .0], [.04, .07, .075], [-.04, .092, .098], [-.2, .08, .086], [-.36, .064, .068], [-TH - .02, .058, .062], [-TH - .05, .0, .0]], 18, 20), pant), up);
        const s = new Geo().add(loft([[.04, .0, .0], [.02, .056, .06], [-.1, .062, .07, 0, -.008], [-.25, .054, .058, 0, -.004], [-.38, .048, .052], [-SH + .01, .054, .06]], 18, 18), (x, y, z) => Math.abs(x) > Math.abs(z + .004) * 1.7 && y < .0 && !o.bat && !o.keeper && !o.umpire ? b : pant);
        if (o.bat || o.keeper) { const pc = o.bat ? white : b; // pads
          s.add(loft([[.17, .045, .03, 0, .06], [.15, .064, .05, 0, .058], [.05, .074, .078, 0, .032], [-.05, .072, .088, 0, .016], [-.25, .066, .08, 0, .014], [-.4, .06, .08, 0, .02], [-.415, .03, .04, 0, .03]], 20, 22, null, -1.9, 1.9), (x, y, z) => (o.bat && (y > .02 && y < .1) && Math.floor(y * 90) % 3 === 0) ? C('#cfc9b8') : Math.abs(Math.abs(x) - .034) < .007 && y < .02 ? C('#d5cfbf').multiplyScalar(o.bat ? 1 : .8) : pc); s.box(a, 0, -.2, -.062, .1, .03, .012).box(a, 0, -.06, -.07, .11, .03, .012); }
        N(s, lo); N(new Geo().add(loft([[-.066, .046, .125, 0, .055], [-.05, .05, .132, 0, .056], [-.025, .044, .108, 0, .038], [.0, .036, .058, 0, .0], [.03, .036, .042, 0, -.004]], 18, 14, null, 0, Math.PI * 2, 2.4), (x, y, z) => y < -.052 ? C('#e4dfd2') : o.umpire ? C('#14161c') : (z > -.0 && z < .07 && y < -.03 ? b : white)).box(C('#3b3f48'), 0, -.067, .055, .07, .006, .2), ft); g.add(up, lo, ft); return [up, lo, ft]; };
      this.lL = leg(); this.lR = leg();
      if (o.bat) { const w = this.bat = new THREE.Group(), wood = C('#e6c48e'), k = new Geo();
        k.add(loft([[.16, .0, .0], [.155, .017, .019], [.0, .016, .018], [-.14, .017, .02]], 12, 9), (x, y, z) => Math.floor(y * 70) % 2 ? C(o.c1) : C(o.c1).multiplyScalar(.8));
        const bl = new THREE.BoxGeometry(.108, .56, .036, 2, 6, 2), P = bl.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), z = P.getZ(i), x = P.getX(i); if (y > .26) P.setX(i, x * .5); if (z < 0 && Math.abs(x) < .01) P.setZ(i, z - .014 - (y < 0 ? .008 : 0)); if (z > .01 && Math.abs(x) < .01) P.setZ(i, z + .004); if (y < -.27) P.setX(i, x * .88); } bl.computeVertexNormals();
        k.add(bl, wood, M(0, -.43, 0)).box(C(o.c2), 0, -.3, .0215, .085, .12, .002).box(C(o.c1), 0, -.42, .0215, .085, .03, .002).box(C(o.c1), 0, -.33, -.028, .06, .16, .002); w.add(k.mesh()); g.add(w); }
      if (o.scale) g.scale.setScalar(o.scale); this.p = POSE.stand; this.set(this.p);
    }
    set(p) {
      this.p = p; const h = this.hip, c = this.chest, V3 = (i) => new V(p[i], p[i + 1], p[i + 2]);
      h.position.set(p[0], p[1], p[2]); h.rotation.set(0, p[3], 0); c.rotation.set(p[4], p[5], p[6], 'YXZ'); c.position.set(0, .04, 0);
      this.head.rotation.set(p[20] - p[4] * .55, p[19] - (this.o.bat ? p[5] * .6 : p[5] * .8), 0, 'YXZ');
      h.updateMatrix(); c.updateMatrix(); m2.multiplyMatrices(h.matrix, c.matrix).invert();
      let hl = V3(13), hr = V3(16);
      if (this.bat) { const d = V3(21).normalize(); this.bat.position.copy(hr); hl = hr.clone().addScaledVector(d, this.o.lh ? .0 : -.12); if (this.o.lh) hr = hr.clone().addScaledVector(d, -.12); aim(this.bat, this.bat.position.clone().addScaledVector(d, -.02), d, new V(this.o.lh ? -1 : 1, .25, .4)); }
      hl.applyMatrix4(m2); hr.applyMatrix4(m2);
      // wrists stop short of the target so that the palm lands on it
      const sL = new V(.185, .425, -.004), sR = new V(-.185, .425, -.004), wrist = (t, s) => { const d = t.clone().sub(s), l = d.length(); return s.clone().addScaledVector(d, Math.max(.12, l - .055) / l); };
      const pole = new V(0, -.75, -.6).applyQuaternion(c.quaternion.clone().invert()), ar = UA, br = FA;
      limb(this.aL[0], this.aL[1], sL, wrist(hl, sL), ar, br, pole.clone().add(new V(.45, 0, 0))); limb(this.aR[0], this.aR[1], sR, wrist(hr, sR), ar, br, pole.clone().add(new V(-.45, 0, 0)));
      const cy = Math.cos(p[3]), sy = Math.sin(p[3]), leg = (L, s, i) => { const hp = new V(p[0] + s * .088 * cy, p[1] - .03, p[2] - s * .088 * sy), f = V3(i); f.y += .072; const fw = new V(sy + s * .22, 0, cy).normalize(), e = limb(L[0], L[1], hp, f, TH, SH, fw); L[2].position.copy(e); L[2].rotation.set(cl(p[i + 1] * 1.7, 0, .9), Math.atan2(fw.x, fw.z), 0, 'YXZ'); };
      leg(this.lL, 1, 7); leg(this.lR, -1, 10);
    }
    hand(right) { const v = new V(0, -.31, .02); (right ? this.aR : this.aL)[1].updateWorldMatrix(true, false); return v.applyMatrix4((right ? this.aR : this.aL)[1].matrixWorld); }
    ease(p, k) { this.set(mix(this.p, p, k)); }
    free() { this.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); if (this.tex) this.tex.dispose(); if (this.g.parent) this.g.parent.remove(this.g); }
  }
  function look(p, x = {}) { const t = G.team(p.team); return { n: p.n, num: p.num, tone: p.tone, beard: p.beard, mou: p.mou, hair: p.hair, light: p.light, lh: p.lh, c1: t.c1, c2: t.c2, ink: t.ink, short: t.short, scale: .97 + (p.num % 7) * .01, ...x }; }

  /* ---- portraits: one small renderer, results cached as images ---- */
  let pr = null; const pics = {};
  function portrait(p) {
    const k = p.team + p.i; if (pics[k]) return pics[k];
    if (!pr) { const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(220, 220); r.setPixelRatio(1); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; const s = new THREE.Scene(); s.add(new THREE.HemisphereLight('#fff3e0', '#8a6f63', 1.7)); const d = new THREE.DirectionalLight('#fff0d8', 2.6); d.position.set(-1.4, 2, 2.4); s.add(d); const e = new THREE.DirectionalLight('#9fc4ff', 1.6); e.position.set(2, 1.5, -2); s.add(e); const c = new THREE.PerspectiveCamera(24, 1, .1, 10); c.position.set(0, 1.62, 1.42); c.lookAt(0, 1.545, 0); pr = { r, s, c }; }
    const h = new Human(look(p, { hat: p.i % 3 === 1 ? 'cap' : '', scale: 1 })); h.set(pose({ cy: .28, hy: -.05, lean: 0, hl: [.3, .9, .02], hr: [-.3, .9, .02] })); h.hip.rotation.y = -.05; pr.s.add(h.g); pr.r.render(pr.s, pr.c); const u = pr.r.domElement.toDataURL('image/png'); h.free(); return pics[k] = u;
  }
  // Taklu Dai: bald, moustached, in glasses and a headset
  function announcer() {
    if (pics.taklu) return pics.taklu; portrait(G.TEAMS[0].p[0]); const h = new Human({ n: '', num: '', tone: 2, mou: true, beard: 0, hair: 'bald', c1: '#1d2f6f', c2: '#f4f1e8', hat: '', scale: 1 }), g = new Geo(), k = C('#15151c'), r = C('#c4122f');
    for (const s of [-1, 1]) { g.add(new THREE.TorusGeometry(.027, .0036, 8, 24), k, M(s * .035, .214, .112)); g.tube(k, [[s * .062, .218, .108], [s * .09, .212, .05], [s * .094, .205, 0]], .003); g.ball(k, s * .099, .2, 0, .017, .036, .034).ball(r, s * .112, .2, 0, .007, .022, .021); }
    g.tube(k, [[-.012, .216, .116], [0, .22, .118], [.012, .216, .116]], .003).tube(k, [[-.1, .23, 0], [-.085, .32, -.004], [0, .358, -.006], [.085, .32, -.004], [.1, .23, 0]], .009).tube(k, [[-.1, .185, .012], [-.092, .125, .07], [-.045, .108, .118]], .004).ball(k, -.04, .108, .12, .015, .013, .013); h.head.add(g.mesh(shine)); h.head.children[0].material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .38 });
    const t = new Geo(); t.add(loft([[.2, .012, .008, 0, .127], [.44, .026, .01, 0, .112], [.47, .02, .014, 0, .1]], 8, 6), r); h.chest.add(t.mesh()); h.set(pose({ cy: .16, hy: -.02, lean: 0, roll: -.04, hl: [.3, .9, .02], hr: [-.3, .9, .02] })); pr.s.add(h.g); pr.r.render(pr.s, pr.c); const u = pr.r.domElement.toDataURL('image/png'); h.free(); return pics.taklu = u;
  }
  Object.assign(G, { announcer, Human, HP: { pose, mix, mirror, at, run, POSE, SWING, BOWL, THROW, sm }, look, portrait, Geo, loft });
})(window);
