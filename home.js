(() => {
  const { GAMES, COUNTRIES, cleanName, goodName } = window.SITE, $ = i => document.getElementById(i), A = window.ARCADE;
  const names = new Intl.DisplayNames(['en'], { type: 'region' }), land = c => names.of(c) || c, num = n => Number(n || 0).toLocaleString('en');
  const el = (t, text, cls) => { const e = document.createElement(t); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  let next = null, stats = null, tab = GAMES[0].slug;

  /* games */
  for (const g of GAMES) {
    const a = el('a', null, 'g'); a.href = g.slug + '/'; a.dataset.slug = g.slug;
    const im = el('img'); im.src = `shots/${g.slug}.jpg`; im.alt = ''; im.width = 960; im.height = 540;
    const b = el('div', null, 'b'), h = el('h3', g.name + ' '), np = el('span', g.np); np.lang = 'ne'; h.append(np);
    const dl = el('dl'), plays = el('dd', '–'), best = el('dd', '–'); plays.id = 'p-' + g.slug; best.id = 'b-' + g.slug;
    dl.append(el('dt', 'Played'), plays, el('dt', 'High score'), best);
    b.append(h, el('p', g.about), dl, el('span', 'Play', 'play')); a.append(im, b); $('games').append(a);
    a.onclick = e => { if (!A.player) { e.preventDefault(); ask(g.slug); } };
    const t = el('button', g.name); t.onclick = () => { tab = g.slug; board(); }; t.dataset.t = g.slug; $('tabs').append(t);
  }

  /* name and country */
  const sel = $('land'); sel.append(new Option('Choose a country', ''));
  const rest = COUNTRIES.filter(c => c !== 'NP').map(c => [c, land(c)]).sort((a, b) => a[1].localeCompare(b[1]));
  for (const [c, n] of [['NP', 'Nepal'], ...rest]) sel.append(new Option(n, c));
  function who() { const p = A.player; $('who').hidden = !p; if (p) $('who').firstElementChild.textContent = `Playing as ${p.name}, ${land(p.country)}`; }
  function ask(slug) { next = slug || null; const p = A.player; $('name').value = p ? p.name : ''; sel.value = p ? p.country : ''; $('err').textContent = ''; $('ok').textContent = next ? 'Play' : 'Save'; $('dlg').showModal(); $('name').focus(); }
  $('change').onclick = () => ask(); $('cancel').onclick = () => $('dlg').close();
  $('form').onsubmit = e => {
    e.preventDefault(); const n = cleanName($('name').value);
    if (!goodName(n)) { $('err').textContent = 'Use letters and numbers for your name, up to 14.'; return $('name').focus(); }
    if (!A.setPlayer(n, sel.value) && !next) $('err').textContent = 'Your browser is blocking storage, so the name cannot be remembered.';
    who(); $('dlg').close(); board(); if (next) location.href = next + '/';
  };

  /* numbers */
  function board() {
    for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.t === tab);
    const g = GAMES.find(x => x.slug === tab), ol = $('top'), p = A.player; $('unit').textContent = `Most ${g.unit}`; ol.textContent = '';
    if (!stats) return ol.append(el('li', A.api ? 'Scores could not be loaded. Try again in a minute.' : 'Scores are not switched on yet.', 'none'));
    const l = stats.games[tab]?.top || []; if (!l.length) return ol.append(el('li', 'No scores yet. The top spot is yours to take.', 'none'));
    l.forEach((s, i) => { const li = el('li'), n = el('span', s.name); if (p && p.name.toLowerCase() === s.name.toLowerCase() && p.country === s.country) li.className = 'me'; n.append(el('small', land(s.country))); li.append(el('span', i + 1), n, el('b', num(s.score))); ol.append(li); });
  }
  function paint() {
    for (const g of GAMES) { const s = stats.games[g.slug], t = s?.top[0], n = s?.plays || 0; $('p-' + g.slug).textContent = `${num(n)} ${n === 1 ? 'time' : 'times'}`; $('b-' + g.slug).textContent = t ? `${num(t.score)} by ${t.name}, ${land(t.country)}` : 'Not set yet'; }
    const { plays, players } = stats.totals, c = stats.countries; $('world').hidden = !c.length;
    $('totals').textContent = `${num(players)} ${players === 1 ? 'player' : 'players'}, ${num(plays)} ${plays === 1 ? 'game' : 'games'} played, ${c.length} ${c.length === 1 ? 'country' : 'countries'}.`;
    $('lands').replaceChildren(...c.map(x => { const li = el('li', land(x.country)); li.append(el('b', num(x.plays))); return li; }));
  }
  const load = () => A.api && fetch(A.api + '/stats').then(r => r.ok ? r.json() : Promise.reject()).then(s => { stats = s; paint(); board(); }).catch(() => {});
  $('world').hidden = true; who(); board(); load();
  addEventListener('pageshow', e => { if (e.persisted) load(); });

  const want = new URLSearchParams(location.search).get('play');
  if (GAMES.some(g => g.slug === want)) { history.replaceState(null, '', './'); ask(want); }
})();
