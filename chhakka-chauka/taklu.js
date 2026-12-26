/* Taklu Dai, the voice of the league. He only says the 105 lines below, and only when a line fits what just happened.
   {g} ground, {city} its city, {bat} {bowl} the sides, {win} the winner, {h} {v} the two teams.
   Each line has a recording in voice/, made by tools/make-voice.py from tools/lines.json. */
(function (G) {
  const L = {
    1: "Welcome back to the epicenter of global cricket passion—{g} in {city} for another blockbuster Chhakka Chauka League clash!",
    2: "Look at those stands! Every seat is covered in franchise colors, and we haven't even bowled the first ball of Chhakka Chauka yet!",
    3: "You can keep your glitzy stadiums around the world—there is nothing in franchise T20 cricket that compares to the raw roar of {g}!",
    4: "{city} is buzzing today! The Chhakka Chauka League has truly captured the heartbeat of this nation!",
    5: "Listen to that noise as the teams walk out under the lights—this is Chhakka Chauka, and it is absolute box office!",
    6: "From the stands of {g} to living rooms across the globe, everyone is tuned in for this one!",
    7: "The flags are flying, the horns are blaring, and the decibel meter in the commentary box is already in the red!",
    8: "It’s not just a T20 league; it’s a celebration of Nepali cricket on the grandest domestic stage it has ever had!",
    9: "Look at the young kids climbing for a view—this is the exact moment the next generation of Chhakka Chauka superstars is born!",
    10: "Every dot ball cheered like a wicket, every boundary met with a tremor—welcome to franchise cricket, Nepali style!",
    11: "Even the mountains watching over {city} seem to be leaning in for this powerplay!",
    12: "There’s a sea of jerseys out there—you’d be hard-pressed to find a single neutral seat in that stand!",
    13: "Chhakka Chauka has brought the world to Nepal, and Nepal is putting on a show the world won’t forget!",
    14: "Standing room only? Mate, they’ve been standing since seven o'clock this morning just for this toss!",
    15: "Turn your speakers up, folks—you don’t want to miss a single second of this {city} atmosphere!",
    16: "The energy here is infectious; it’s like a World Cup final on a Tuesday afternoon!",
    17: "Right across the seven provinces, screens are lit up and arguments are starting—Chhakka Chauka fever is in full swing!",
    18: "This is why franchise cricket needs Nepal, and why Nepal deserves a league of this magnitude!",
    19: "BANG! First maximum of this Chhakka Chauka clash, and it’s landed right in the middle of the roaring crowd!",
    20: "Oh, he’s got all of that! Sent straight back over the sightscreen and into the {city} sky!",
    21: "Take a bow! That is a franchise-record-worthy strike—pure timing, pure power!",
    22: "Into the powerplay and he’s already seeing it like a football! Four more over extra cover!",
    23: "Launched! That ball is going to need a new postcode—and maybe a fresh coat of paint!",
    24: "Down the track he dances, meets the spinner on the full, and deposits it into the stands!",
    25: "Stand and deliver! When he swings through the line like that, the fielders are just spectators!",
    26: "Absolute crunch! You didn’t even need to look up—the crack off the willow told the whole story!",
    27: "Over deep mid-wicket, flat and fierce! That’s cleared the ropes by a country mile!",
    28: "Clever, wristy, and ruthless—he’s just toyed with the fine-leg boundary there!",
    29: "Back-to-back sixes! The bowler is scratching his head and the crowd is losing its collective mind!",
    30: "One bounce and into the advertising boards! The Chhakka Chauka sponsors are getting plenty of airtime on that side!",
    31: "A glorious cover drive to get off the mark—proper cricket shots in the middle of a T20 slugfest!",
    32: "He picked the slower ball in a heartbeat and deposited it into the trees!",
    33: "Oh, that’s cheeky! The ramp shot over the keeper’s head—welcome to modern Chhakka Chauka batting!",
    34: "Six more! Listen to the drums go wild behind the bowler’s arm!",
    35: "Straight as an arrow, flat as a pancake, and racing across the {g} outfield for four!",
    36: "That’s why {bat} paid top dollar at the auction—big stage, big hit!",
    37: "He’s swinging like a rusty gate? No, he’s swinging like a pendulum of pure destruction!",
    38: "Fifty up in a flash! Helmet off, bat raised, and soaking in the adoration of the Chhakka Chauka faithful!",
    39: "TIMBER! Oh, what a delivery! Right through the gate and the middle stump is doing cartwheels!",
    40: "GOT HIM! You can hear the eruption from {g} all the way across {city}!",
    41: "Up goes the finger, and pandemonium erupts in the {bowl} dugout!",
    42: "Castled! He tried to muscle it out of the ground and missed a straight one!",
    43: "Oh, what a catch! He’s plucked that out of the {city} air like a magician!",
    44: "MASSIVE wicket! The big overseas hitter departs, and this Chhakka Chauka contest is wide open again!",
    45: "Direct hit! Gone by a yard! What a piece of athleticism in the ring!",
    46: "Plumb in front! You don’t need UltraEdge or Ball Tracking to know that was crashing into leg!",
    47: "In the air... swirling in the breeze... TAKEN! The pressure finally broke the dam!",
    48: "What a nail-perfect yorker! Right in the blockhole—even the best in the world can’t dig that out!",
    49: "Drawn forward, beaten on the outside edge, and the keeper whips off the bails in a blink!",
    50: "Two in two! He’s on a hat-trick in front of a delirious {city} crowd!",
    51: "Silence falls over that half of the ground—the local hero is walking back to the pavilion!",
    52: "He’s walked right into the captain’s trap! Short ball, fine leg back, straight down his throat!",
    53: "A golden duck in a high-stakes Chhakka Chauka clash! That’s going to sting in the dugout!",
    54: "The mystery spinner strikes again! Nobody has picked the wrong’un all evening!",
    55: "Bowled him! You can’t give a seam bowler a hint of swing here and expect to survive!",
    56: "Big celebration from the bowler—he knows just how crucial that scalp is to their playoff hopes!",
    57: "Knocked him over! That’s the kind of delivery that ends up on every highlight reel of the tournament!",
    58: "Another wicket tumbles! {bat} are wobbling like a jeep on a mountain road!",
    59: "You couldn’t script this Chhakka Chauka finish if you hired every writer in Hollywood!",
    60: "Hearts in mouths stuff right here! Six balls left, two points on the line—who wants it more?",
    61: "DOT BALL! Absolute gold dust at the death in front of this roaring crowd!",
    62: "Pin-drop silence as the bowler turns at the top of his mark... twenty thousand holding their breath!",
    63: "Three runs needed, one ball to go—brace yourselves, folks, we might be heading to a Super Over!",
    64: "ABSOLUTE SCENES! Pandemonium! Bedlam out in the middle of {g}!",
    65: "{win} have stolen it! They’ve snatched victory right out of the jaws of heartbreak!",
    66: "My heart is pounding up here in the commentary box—I think I need a cup of chiya after that over!",
    67: "No ball! Oh, disaster for {bowl}! Free hit coming up with the game on the line!",
    68: "Misfield in the deep! You cannot afford to gift extra runs when the equation is this tight!",
    69: "Brilliant death bowling! Four consecutive yorkers right on the money—ice in his veins!",
    70: "They’re diving, they’re sliding, they’re throwing the stumps down—every single run is being fought for!",
    71: "Two points separated by inches! That’s the razor-thin margin of the Chhakka Chauka League!",
    72: "The required rate is climbing past twelve, and the scoreboard pressure is doing all the talking!",
    73: "Calm as you like! He’s just soaked up the pressure of a whole city and finished it with a boundary!",
    74: "Not a single fingernail left intact across the entire country right now!",
    75: "{win} have done it! The dugout has emptied, the players are sprinting onto the turf—what a moment!",
    76: "That is an instant Chhakka Chauka classic! Put that one in the archives and play it back every season!",
    77: "Unbelievable drama! This league has given us a thriller every single day!",
    78: "Handshakes, hugs, and exhausted smiles—that’s what leaving everything out on the grass looks like!",
    79: "This is the beauty of Chhakka Chauka—an uncapped Nepali teenager staring down a World Cup winner and holding his own!",
    80: "You can see the confidence growing ball by ball. Playing alongside these global stars is elevating everyone!",
    81: "Every franchise needs an anchor, and he’s playing the glue role to absolute perfection today!",
    82: "The overseas pro might have the big reputation, but it’s the local lad stealing the headlines at {g}!",
    83: "Look at that mid-pitch chat—experience guiding youth, right in the heat of battle!",
    84: "That’s two crucial points for {win} in the Chhakka Chauka table, and look what it does to their Net Run Rate!",
    85: "Playoff permutations are flying everywhere now—every single over from here matters!",
    86: "The captain’s rotated his bowlers brilliantly today; every change has brought a twist in the tale!",
    87: "A true marquee signing earning every penny of his contract in the toughest phase of the game!",
    88: "He’s been a revelation this season—remember the name, folks, because you’ll be seeing him in the national jersey for years!",
    89: "{h} against {v}! Rivalry game! You can feel the extra edge between these two franchises from the very first ball!",
    90: "From the dugout to the boundary rope, everyone in that camp believes they can lift the Chhakka Chauka trophy!",
    91: "That partnership has completely flipped the momentum of this tournament opener!",
    92: "Tactical masterclass from the coaching staff—sending in the pinch-hitter paid off handsomely!",
    93: "It’s a long tournament, folks, and squads with depth in their local bowling attack always rise to the top!",
    94: "This is why the Chhakka Chauka League is a game-changer for Associate cricket pathways worldwide!",
    95: "Ah, would you look at that! It’s fair flying off the willow under the {city} sun today!",
    96: "He’s hit that cleanly enough to wake the neighbors all the way back in Dublin!",
    97: "Well, that’s as handy as a teapot on a frosty morning!",
    98: "Don’t touch that dial—if you make a quick run to the kitchen, you’re guaranteed to miss a wicket!",
    99: "We’re having ourselves a proper day’s Chhakka Chauka cricket here, aren’t we?",
    100: "He’s cooler than a pint of Guinness on a Friday evening standing at the non-striker’s end!",
    101: "Grand bit of fielding right there—saving four vital runs on the boundary edge!",
    102: "Right, deep breath everyone in the ground and at home—final over coming up!",
    103: "What a league. What a venue. What an absolute privilege it is to sit here and call it for you!",
    104: "The stars are out over {city}, the crowds are heading home happy, and Chhakka Chauka rolls on tomorrow!",
    105: "Thank you for joining us around the world—until next time on the Chhakka Chauka League, keep the faith, and keep loving this wonderful game!",
  };
  // when each line may be used: [line, condition, weight]. c is built in ctx() and ball().
  const W = {
    intro: [[1], [2], [3], [4], [5, c => c.night, 2], [6], [7], [8], [9], [12], [13], [14], [15], [16, c => !c.night], [17], [18], [89], [90], [94]],
    over: [[10], [79], [80], [81, c => c.set], [82, c => c.localSet], [83], [85, c => c.lateLeague, 4], [86, c => c.bowlOn], [87, c => c.osSet, 2], [88, c => c.localSet], [91, c => c.opener && c.pship > 24, 4], [92, c => c.bigOver, 2], [93, c => c.league], [98], [99], [100, c => c.nsSet], [95, c => !c.night && c.bigOver, 3], [11, c => c.high && c.pp, 3]],
    chaseHot: [[72]], chaseTight: [[59], [66], [70], [74], [77]], lastOver: [[60, c => c.league && c.close, 3], [62, c => c.close], [102]], lastBall: [[63]],
    sixFirst: [[19]], sixTwice: [[29]],
    six: [[20, c => c.a < 20, 4], [21], [23], [24, c => c.d.spin && c.a < 60, 3], [25], [26], [27, c => c.hz < -35 && c.a < 110, 3], [32, c => c.d.kind === 'slow', 5], [33, c => c.a > 140, 6], [34], [36], [37, c => c.sixes > 2, 3], [95, c => !c.night], [96]],
    four: [[22, c => c.pp && c.air && c.hz > 25 && c.hz < 75, 4], [25, c => c.a < 60], [26], [28, c => c.hz < -115, 4], [30, c => c.air, 2], [31, c => c.runs === 4 && c.hz > 25 && c.hz < 75, 5], [35, c => c.a < 20 && !c.air, 5], [36, c => c.air], [95, c => !c.night]],
    finish: [[73]], fifty: [[38]], hundred: [[21], [88, c => !c.p.os]],
    bowled: [[39, c => c.d.kind !== 'york', 2], [42, c => c.loft, 2], [48, c => c.d.kind === 'york', 9], [54, c => c.d.kind === 'wrong', 5], [55, c => !c.d.spin && Math.abs(c.d.swing) > .3, 3], [57]],
    caught: [[43, null, 2], [47, c => c.air, 2], [52, c => c.d.kind === 'bounce' && c.hz < 0, 6]], behind: [[41]], lbw: [[46, null, 2], [41]], stumped: [[49]], runout: [[45]],
    wicket: [[40, null, 2], [44, c => c.p.os && c.p.pow > 74, 3], [51, c => c.homeBat && !c.p.os, 2], [56, c => c.league && c.k !== 'runout'], [58, c => c.wk > 2, 2]],
    duck: [[53]], twoInTwo: [[50]],
    nb: [[67]], fumble: [[68, c => c.deep && c.tight]], save: [[101]], dotDeath: [[61]], yorkers: [[69]], miss: [[97]],
    win: [[75, null, 2], [78]], winClose: [[64, null, 2], [65, c => c.chased, 2], [71, c => c.league && !c.chased, 2], [76], [77]], winLeague: [[84]], tie: [[59]], bye: [[103], [104, c => c.night, 3], [105, null, 2]],
  };
  const used = {}; let n = 0, six = 0, wk = { b: -1, n: 0 }, york = { b: -1, n: 0 }, A = null, next = 0, endAt = 0, lastOver = 0;
  const choose = (keys, c, fresh) => { const o = []; for (const k of keys) for (const [i, f, w] of W[k]) if ((!f || f(c)) && !(fresh && used[i] && n - used[i] < 14)) o.push([Math.random() * (w || 1) / (used[i] ? 1 + 12 / (n - used[i] + 1) : 1), i]); return o.length ? o.sort((a, b) => b[0] - a[0])[0][1] : 0; };
  // who and where: every way of filling a line in has its own recording, named after the ids used
  const vars = M => { const I = CC.cur(M), h = M.home || M.a, two = [M.a, M.b].sort(); return { g: h, city: h, bat: I.bat, bowl: I.bowl, win: M.win, h: two[0], v: two[1] }; };
  const word = (k, id) => k === 'g' ? LANDS[id].ground : k === 'city' ? (id === 'KRN' ? 'Karnali' : team(id).city) : team(id).name;
  const text = (i, M) => { const v = vars(M); return L[i].replace(/\{(\w+)\}/g, (m, k) => word(k, v[k])); };
  const file = (i, M) => { const v = vars(M), ids = [...new Set([...L[i].matchAll(/\{(\w+)\}/g)].map(m => v[m[1]]))]; return 'voice/' + [String(i).padStart(3, '0'), ...ids].join('-') + '.mp3'; }, talking = () => !!A && !A.ended && !A.paused;
  function stop() { next = 0; if (A) { A.onended = A.onerror = null; A.pause(); A = null; } SND.duck(false); }
  const T = G.TAKLU = {
    L, W, text, file, voiceOn: true, hush: stop, talking,
    play(i, M, then) { stop(); if (!T.voiceOn || !SND.on || typeof Audio === 'undefined' || document.hidden) return; const a = A = new Audio(file(i, M)); T.now = i; next = then || 0; const end = () => { if (A !== a) return; const t = next; A = null; next = 0; endAt = Date.now(); SND.duck(false); if (t) T.say(t, M); }; a.onended = a.onerror = end; SND.duck(true); const p = a.play(); if (p) p.catch(end); },
    say(i, M, then) { if (!i) return 0; used[i] = ++n; const s = text(i, M); UI.taklu(s, Math.min(9000, 2600 + s.length * 55)); T.play(i, M, then); return i; },
    ctx(M, x) { const I = CC.cur(M), home = M.home || M.a, left = M.overs * 6 - I.balls, need = I.target ? I.target - I.runs : 0, s = I.bs[I.st] || { r: 0, b: 0 }, ns = I.bs[I.ns] || { b: 0 }, p = CC.P(I.bat, I.st), h = I.hist, last = h.length ? h[h.length - 1][0] - (h.length > 1 ? h[h.length - 2][0] : 0) : 0;
      return { high: LANDS[home].himal[1] > 80, night: M.venue === 2, league: /^Round/.test(M.stage), opener: M.stage === 'Round 1', lateLeague: /^Round [5-7]/.test(M.stage), chase: !!I.target, left, need, close: !!I.target && need <= left * 2.2 && need >= left * .5, tight: !!I.target && left <= 18 && need <= left * 2.2 && need >= left * .7, pp: I.balls < M.overs * 6 * .3, wk: I.wk, pship: I.pship, set: s.b >= 10 && s.r >= 12, localSet: !p.os && s.r >= 20, osSet: p.os && s.r >= 20, nsSet: ns.b >= 6, bowlOn: Object.keys(I.bw).length > 2 && I.wk > 2, bigOver: last >= 15, homeBat: I.bat === home, ...x }; },
    start(M) { six = 0; wk = { b: -1, n: 0 }; york = { b: -1, n: 0 }; const I = CC.cur(M); if (I.balls || M.sup || M.inn.length > 1) return 0; return T.say(choose(['intro'], T.ctx(M), true) || choose(['intro'], T.ctx(M)), M); },
    // returns [the kind of moment, the line used]; [.., 0] when he stays quiet
    ball(M, d, r, ev, q, saved, dropped) {
      const I = CC.cur(M), b = I.bs[q.si] || { r: 0, s: 0 }, hz = r.hit ? r.hit.az * q.m : 0, out = ev.wicket && ev.wicket.k, S = r.k === 'six' && !saved, c = T.ctx(M, { d, k: r.k, hz, a: Math.abs(hz), air: !!(r.hit && r.hit.el > 8), loft: !!(r.shot && r.shot.loft), runs: b.r, sixes: b.s, p: CC.P(I.bat, q.si), deep: !!r.pos && Math.hypot(r.pos[0], r.pos[2] - CC.CZ) > 38 });
      six = S ? six + 1 : r.k === 'wide' ? six : 0; if (out && out !== 'runout') wk = { b: q.bi, n: wk.b === q.bi ? wk.n + 1 : 1 }; else if (r.k !== 'wide' && wk.b === q.bi) wk.n = 0;
      if (r.k !== 'wide') york = d.kind === 'york' && !(r.runs > 1) ? { b: q.bi, n: york.b === q.bi ? york.n + 1 : 1 } : { b: q.bi, n: 0 };
      const total = M.inn.reduce((t, i) => t + Object.values(i.bs).reduce((v, s) => v + s.s, 0), 0), far = r.pos && Math.hypot(r.pos[0], r.pos[2] - CC.CZ) > CC.R - 7; let k = '', keys = null, big = true;
      T.hit = r.k === 'four' && c.chase; if (ev.match) return ['end', 0]; // end() has the last word
      if (ev.fifty) k = ev.fifty === 50 ? 'fifty' : 'hundred';
      else if (out) { k = out === 'caught' && r.behind ? 'behind' : out; keys = q.b1 && out !== 'runout' ? ['duck'] : wk.n === 2 ? ['twoInTwo'] : I.wk < M.maxW ? [k, 'wicket'] : [k]; }
      else if (S) k = six === 2 ? 'sixTwice' : total === 1 ? 'sixFirst' : 'six'; else if (r.k === 'four' && !saved && !r.edge) k = 'four'; else if (d.nb) k = 'nb';
      else if (york.n === 4 && c.left < M.overs * 1.8) k = 'yorkers'; else { big = false; if (r.fumble && r.runs) k = 'fumble'; else if (far && r.k === 'field' && r.runs) k = 'save'; else if (r.k === 'dot' || r.k === 'field' && !r.runs) k = c.tight && c.left < 12 ? 'dotDeath' : r.miss && Math.random() < .25 ? 'miss' : ''; }
      if (c.chase && c.left === 1 && c.need === 3 && !big) k = 'lastBall'; if (!k || (!big && talking())) return ['quiet', 0];
      return [k, T.say(choose(keys || [k], c, !big) || (big ? choose([k, ...(out ? ['wicket'] : [])], c) : 0) || 0, M)];
    },
    over(M) { const c = T.ctx(M), k = c.left === 6 ? 'lastOver' : c.chase && c.need / c.left * 6 > 12 ? 'chaseHot' : c.tight ? 'chaseTight' : 'over'; if (talking() && k !== 'lastOver') return 0; return T.say(choose([k], c, true), M); },
    end(M, league) { const [x, y] = M.inn; if (!M.win) return T.say(choose(['tie'], T.ctx(M)), M); const ch = M.win === y.bat, close = !!M.sup || (ch ? M.overs * 6 - y.balls <= 3 : Math.abs(x.runs - y.runs) <= 6), c = T.ctx(M, { chased: ch }); return T.say(choose([ch && T.hit ? 'finish' : close ? 'winClose' : c.league && Math.random() < .5 ? 'winLeague' : 'win'], c), M, choose(['bye'], c)); },
    brk() { return 0; },
  };
})(typeof window !== 'undefined' ? window : globalThis);
