/* Everything but the crowd is synthesised: bat, stumps, a madal and a small tune of our own. */
(function (G) {
  let A = null, out, on = true, musicT = 0, playing = false, beat = 0;
  const now = () => A.currentTime;
  function init() { if (A) { if (A.state === 'suspended') A.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return; A = new X(); out = A.createGain(); out.gain.value = on ? .8 : 0; const c = A.createDynamicsCompressor(); out.connect(c); c.connect(A.destination);
    loadCrowd(); }
  /* ---- the stands: real crowd recordings from crowd.js (see CREDITS.txt). A quiet background, and reactions on top. ---- */
  const CB = {}; let beatT = 0; const rr = (a, b) => a + Math.random() * (b - a);
  let bedG = null, bedOn = true, bedV = .3;
  function loop(b, x) { const n = Math.floor(x * b.sampleRate), c = Math.floor(.08 * b.sampleRate), len = b.length - n - 2 * c, r = A.createBuffer(b.numberOfChannels, len, b.sampleRate); for (let k = 0; k < b.numberOfChannels; k++) { const q = b.getChannelData(k).subarray(c), d = r.getChannelData(k); d.set(q.subarray(0, len)); for (let i = 0; i < n; i++) { const u = i / n * Math.PI / 2; d[i] = q[i] * Math.sin(u) + q[len + i] * Math.cos(u); } } return r; } // the end melts into the start
  async function loadCrowd() {
    await Promise.all(Object.entries(G.CROWD || {}).map(async ([k, v]) => { try { const u = Uint8Array.from(atob(v), c => c.charCodeAt(0)); CB[k] = await A.decodeAudioData(u.buffer); } catch (e) { console.warn('Crowd sound missing:', k); } })); G.CROWD = null;
    if (CB.bed) { const q = A.createBufferSource(); bedG = A.createGain(); bedG.gain.value = 0; q.buffer = CB.bed = loop(CB.bed, 2.5); q.loop = true; q.connect(bedG); bedG.connect(out); q.start(); level(); }
  }
  const level = (tc = .5) => { if (bedG) bedG.gain.setTargetAtTime(bedOn ? bedV : 0, now(), tc); };
  let last = null; // one cheer at a time: a new one takes over from the old
  function shot(k, t, g) { if (!CB[k] || A.state !== 'running') return; const s = A.createBufferSource(), v = A.createGain(); s.buffer = CB[k]; s.playbackRate.value = k === 'beat' ? 1 : rr(.97, 1.03); v.gain.value = g; s.connect(v); v.connect(out); s.start(t); if (last && last.end > t) last.v.gain.setTargetAtTime(0, t, .25); last = { v, end: t + s.buffer.duration }; }
  document.addEventListener('visibilitychange', () => { if (A) document.hidden ? A.suspend() : A.resume(); });
  function noise(t, dur, fr, q, g, type) { const n = A.sampleRate * dur | 0, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5); const s = A.createBufferSource(); s.buffer = b; const f = A.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.value = fr; f.Q.value = q; const k = A.createGain(); k.gain.value = g; s.connect(f); f.connect(k); k.connect(out); s.start(t); }
  function tone(t, f0, f1, dur, g, type) { const o = A.createOscillator(), k = A.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + .004); k.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(k); k.connect(out); o.start(t); o.stop(t + dur + .02); }
  const dha = t => { tone(t, 170, 72, .32, .5); noise(t, .03, 900, 1, .25); }, tin = (t, g = .22) => { tone(t, 430, 385, .12, g); noise(t, .02, 2600, 1, g * .6); };
  const flute = (t, f, d, g) => { tone(t, f, f * 1.002, d, g, 'triangle'); tone(t, f * 2, f * 2, d * .7, g * .16); };
  const S = {
    bat(q) { noise(now(), .05, 1500 + q * 900, 1.2, .9 + q * .8); tone(now(), 330 + q * 160, 140, .07, .55); if (q > .8) tone(now(), 980, 700, .05, .2); },
    edge() { noise(now(), .025, 3400, 3, .8); }, bounce() { tone(now(), 120, 60, .05, .16); }, thud() { noise(now(), .07, 420, 1, .7); },
    stumps() { for (let i = 0; i < 4; i++) { noise(now() + i * .045, .06, 1900 + i * 420, 4, 1 - i * .18); tone(now() + i * .045, 900 + i * 210, 500, .08, .22); } },
    whoosh() { noise(now(), .16, 700, .8, .3); }, click() { tone(now(), 620, 480, .05, .14, 'triangle'); }, coin() { [1900, 2500, 3100].forEach((f, i) => tone(now() + i * .05, f, f, .5, .1)); }, lock(g) { tone(now(), g ? 880 : 300, g ? 1320 : 200, .12, .2, 'triangle'); },
    // v: 0 polite applause .. 1 the whole ground on its feet
    cheer(v) { const n = k => k + (1 + Math.floor(Math.random() * (k === 'big' ? 3 : 2))); shot(v > .85 ? n('big') : v > .45 ? n('mid') : 'clap', now() + .05, .55 + v * .4); },
groan() { shot('ohh', now() + .02, 1.9); }, clap(v) { shot('clap', now() + .1, v); },
    beat() { if (now() > beatT) { beatT = now() + 25; shot('beat', now() + .2, .6); } },
    duck(v) { out.gain.setTargetAtTime(v ? .6 : .8, now(), .12); }, // quieter while Taklu Dai talks
    murmur(v) { if (bedV !== v) { bedV = v; level(v > .5 ? .25 : .9); } }, // how loud the background is: rises as the bowler runs in and when the ball is in the air
    madal(n) { const t = now() + .05, s = .135; for (let b = 0; b < n; b++) { const q = t + b * s * 6; dha(q); tin(q + s * 2); tin(q + s * 3, .16); dha(q + s * 4); tin(q + s * 5); } },
  };
  // title tune: 6/8, pentatonic, original
  const TUNE = [0, , 2, 4, , 2, 5, , 4, 2, , 0, 2, , 4, 5, , 7, 5, 4, 2, 4, , , 7, , 5, 4, , 2, 5, , 4, 2, , 0, 2, 4, 2, 0, , -2, 0, , , , , ,], SC = d => 392 * Math.pow(2, ([0, 2, 4, 7, 9][((d % 5) + 5) % 5] + Math.floor(d / 5) * 12) / 12);
  setInterval(() => { if (!A || !playing || A.state !== 'running') return; while (musicT < now() + .25) { if (musicT < now()) musicT = now() + .05; const i = beat % 48, p = beat % 6; if (p === 0 || p === 4) dhaSoft(musicT); else if (p !== 1) tin(musicT, .07); if (TUNE[i] != null) flute(musicT, SC(TUNE[i]), .3, .075); musicT += .17; beat++; } }, 90);
  const dhaSoft = t => tone(t, 160, 74, .28, .16);
  const safe = {}; for (const k in S) safe[k] = (...a) => { if (A && on) S[k](...a); };
  G.SND = { ...safe, init, get parts() { return CB; }, music(v) { playing = v; }, background(v) { bedOn = v; if (A) level(.2); }, get on() { return on; }, set(v) { on = v; if (A) { out.gain.cancelScheduledValues(now()); out.gain.setValueAtTime(v ? .8 : 0, now()); } } };
})(window);
