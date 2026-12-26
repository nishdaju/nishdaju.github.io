/* Shared by the home page and every game: who is playing, and sending plays and scores.
   A game page loads this with data-game="slug". Games call ARCADE.play(), .score(n, live) and .home(show). */
(() => {
  const game = document.currentScript.dataset.game, API = (window.ARCADE_API || '').replace(/\/$/, ''), KEY = 'nepaliGames.player';
  let player = null, blocked = false;
  try { player = JSON.parse(localStorage.getItem(KEY)); } catch (e) { blocked = true; }
  if (!player || !player.name || !player.country) player = null;

  const A = window.ARCADE = {
    api: API, get player() { return player; }, get name() { return player ? player.name : ''; },
    setPlayer(name, country) { player = { name, country }; try { localStorage.setItem(KEY, JSON.stringify(player)); return true; } catch (e) { return false; } },
  };
  if (!game) return;
  // No name and country yet: go and choose them first. (If the browser blocks storage we cannot remember a name, so just let them play.)
  if (!player && !blocked) { location.replace('../?play=' + game); return; }

  // text/plain keeps these "simple" requests, so they also work while the page is closing
  const post = (path, body) => fetch(API + path, { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'text/plain' }, keepalive: true }).then(r => r.ok ? r.json() : Promise.reject(r.status));
  let run = null; // { id: promise, val: resolved id, best, sent, timer }
  const on = API && player;

  function send(r) {
    clearTimeout(r.timer); r.timer = 0;
    if (r.best <= r.sent) return;
    const score = r.sent = r.best;
    const go = id => post('/score', { id, score }).then(x => { if (x.record && !r.told) { r.told = 1; note('New world record!'); } });
    (r.val ? go(r.val) : r.id.then(go)).catch(() => { if (r.sent === score) r.sent = -1; });
  }
  A.play = () => {
    A.home(false); if (!on) return;
    if (run) send(run);
    const r = run = { best: 0, sent: 0, timer: 0 };
    r.id = post('/play', { game, name: player.name, country: player.country }).then(x => r.val = x.id); r.id.catch(() => {});
  };
  // live: the score is still climbing, so send it at most every 20 seconds
  A.score = (n, live) => {
    n = Math.round(n); if (!run || !(n > run.best || run.best > run.sent)) return;
    run.best = Math.max(run.best, n);
    if (!live) send(run); else if (!run.timer) { const r = run; r.timer = setTimeout(() => send(r), 20000); }
  };
  addEventListener('visibilitychange', () => { if (document.hidden && run) send(run); });
  addEventListener('pagehide', () => { if (run) send(run); });

  const css = document.createElement('style');
  css.textContent = '#arcHome,#arcNote{position:fixed;z-index:99999;font:600 15px/1 Mukta,system-ui,sans-serif;color:#fff;background:#0b1026e6;border-radius:999px;text-decoration:none}#arcHome{left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));padding:13px 17px;border:1px solid #ffffff55}#arcHome.tr{left:auto;bottom:auto;right:max(12px,env(safe-area-inset-right));top:12px}#arcHome:hover{background:#c8102e}#arcHome:focus-visible{outline:3px solid #ffb81c;outline-offset:2px}#arcHome[hidden]{display:none}#arcNote{top:70px;left:50%;transform:translateX(-50%);padding:14px 22px;background:#c8102e;pointer-events:none}';
  const a = document.createElement('a'); a.id = 'arcHome'; a.href = '../'; a.textContent = '← All games'; if (game === 'dhulo-daud') a.className = 'tr'; // its menu fills the bottom left
  document.head.append(css); let show = true;
  A.home = v => { show = v; a.hidden = !v; };
  function note(t) { const d = document.createElement('div'); d.id = 'arcNote'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 5000); }
  const add = () => { a.hidden = !show; document.body.append(a); };
  document.body ? add() : addEventListener('DOMContentLoaded', add);
})();
