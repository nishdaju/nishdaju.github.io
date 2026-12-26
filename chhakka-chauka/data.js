/* Teams and players. Every name is a joke name. BAT, POW, BOWL and FLD rank the players by the real T20 records
   (Cricsheet, to December 2026) of the cricketers who inspired them; SPD is an estimate.
   Player row: name, role, BAT, POW, BOWL, bowling type, FLD, SPD, extras
   role: bat | wk | ar | bowl      type: F fast, M medium, O off spin, L leg spin, S left-arm spin, - none
   extras: l = left-hand bat, L = left-arm fast, c = captain, o = overseas, number = skin tone 0-5,
           b beard, m moustache, s stubble, g long hair, k bald, u curly hair, y light hair, t topknot */
(function (G) {
  const T = [
    { id: 'BRT', name: 'Biratnagar Baadshah', short: 'Baadshah', city: 'Biratnagar', motto: 'Jute mill ko shaan, chhakka ko khaan', c1: '#7a1f3d', c2: '#f2b632', ink: '#ffffff', logo: 'crown', p: [
      ['Aandre Rasilo', 'ar', 83, 99, 70, 'F', 78, 70, '5obu'],
      ['Lokesh Bam-Bam', 'wk', 74, 88, 0, '-', 80, 82, '2s'],
      ['Charitra Asal', 'ar', 76, 80, 71, 'O', 74, 76, '3lob'],
      ['Shubha Run-Jane', 'ar', 82, 74, 69, 'M', 74, 80, '2ob'],
      ['Anjulo Matthu', 'ar', 80, 72, 72, 'M', 78, 58, '4os'],
      ['Basir Ahaha', 'ar', 75, 68, 65, 'S', 76, 76, '2lb'],
      ['Rupaiya Singh', 'bat', 66, 66, 48, 'M', 78, 78, '2m'],
      ['Pratis Jissi', 'bowl', 48, 74, 66, 'L', 72, 80, '1'],
      ['Narayan Joshilo', 'bat', 34, 58, 18, 'F', 70, 78, '1s'],
      ['Subas Bhansari', 'bowl', 26, 34, 73, 'O', 70, 68, '2m'],
      ['Sandhi Ghumichhane', 'bowl', 26, 46, 93, 'L', 68, 84, '1cs']] },
    { id: 'CTN', name: 'Chitwan Gaida Gang', short: 'Gaida Gang', city: 'Chitwan', motto: 'Baato chhod, gaida aayo!', c1: '#e8641b', c2: '#1f3b2d', ink: '#ffffff', logo: 'rhino', p: [
      ['Dahi Malai', 'bat', 86, 84, 0, '-', 76, 74, '0loy'],
      ['Rabi Bhok-Para', 'ar', 81, 74, 79, 'M', 76, 58, '3ob'],
      ['Sikandar Raja', 'ar', 79, 84, 81, 'O', 80, 72, '3cob'],
      ['Khushal Halla', 'ar', 74, 80, 76, 'S', 80, 84, '1l'],
      ['Arjun Swaad', 'wk', 60, 72, 0, '-', 80, 82, '1s'],
      ['Hasaune Ali', 'ar', 68, 90, 82, 'F', 76, 80, '2os'],
      ['Bibek Yaad-Aayo', 'bat', 60, 76, 15, 'F', 78, 80, '2m'],
      ['Dev Khaana', 'bat', 50, 58, 20, 'O', 78, 80, '2'],
      ['Kamaal Hairan', 'bowl', 44, 60, 80, 'F', 72, 78, '1s'],
      ['Rijan Dhakka', 'bowl', 28, 42, 74, 'F', 80, 80, '2'],
      ['Gautam Kesi', 'bat', 28, 44, 46, 'L', 74, 72, '1g']] },
    { id: 'JNK', name: 'Janakpur Chatyang', short: 'Chatyang', city: 'Janakpur', motto: 'Chatyang jhaar, stump uda!', c1: '#d61f7a', c2: '#ffe14a', ink: '#ffffff', logo: 'bolt', p: [
      ['Kushal Pedaa', 'wk', 81, 88, 0, '-', 78, 78, '3lo'],
      ['Hari Tractor', 'ar', 78, 74, 88, 'O', 84, 76, '0oy'],
      ['Jimmy Nishaan', 'ar', 78, 88, 70, 'F', 80, 78, '0lou'],
      ['Amar Rau-Tel', 'ar', 68, 74, 64, 'M', 70, 78, '1m'],
      ['Anil Saahasi', 'bat', 58, 72, 0, '-', 95, 80, '2s'],
      ['Harek-Meet Singh', 'ar', 65, 78, 83, 'S', 74, 70, '2cob'],
      ['Mayalu Yadav', 'ar', 56, 50, 62, 'O', 76, 80, '3'],
      ['Geet Gautam', 'bat', 44, 62, 40, 'L', 74, 78, '1g'],
      ['Aaditya Mahatma', 'bowl', 34, 52, 66, 'F', 68, 78, '2b'],
      ['Bikas Aago', 'bowl', 28, 44, 70, 'F', 74, 78, '3m'],
      ['Lalit Bansuri', 'bowl', 24, 34, 85, 'S', 72, 70, '3ls']] },
    { id: 'KRN', name: 'Karnali Chauri', short: 'Chauri', city: 'Karnali', motto: 'Himal ko daam, chauri ko kaam', c1: '#0f8fa8', c2: '#f5f1e6', ink: '#ffffff', logo: 'yak', p: [
      ['Sahib-Jaada Pharar', 'bat', 84, 92, 0, '-', 82, 80, '1os'],
      ['Debid Dhikimiller', 'bat', 87, 84, 0, '-', 86, 80, '0lcos'],
      ['Husen Talaau', 'ar', 76, 72, 72, 'M', 72, 74, '2lob'],
      ['Gulsan Jhyaap', 'ar', 73, 82, 68, 'F', 82, 86, '1l'],
      ['Deepak Damru', 'wk', 63, 80, 0, '-', 80, 80, '1'],
      ['Pawan Sararara', 'ar', 62, 66, 60, 'M', 72, 82, '2s'],
      ['Sompal Kamaal', 'ar', 58, 68, 74, 'F', 76, 76, '2b'],
      ['Mark Kilo-Watt', 'bowl', 52, 70, 72, 'S', 68, 74, '0loy'],
      ['Unnis-Bis Thakuri', 'bat', 46, 62, 58, 'O', 78, 80, '1m'],
      ['Nandan Yorker-Dev', 'bowl', 40, 66, 70, 'F', 76, 80, '3L'],
      ['Yubaraj Khatra', 'bat', 24, 36, 50, 'L', 74, 74, '1g']] },
    { id: 'KTM', name: 'Kathmandu Khukuri', short: 'Khukuri', city: 'Kathmandu', motto: 'Jam ma pani, khel ma aandhi', c1: '#17573a', c2: '#e23b2e', ink: '#ffffff', logo: 'khukuri', p: [
      ['Debid Warning', 'bat', 89, 90, 0, '-', 82, 80, '0lom'],
      ['Bil Basista', 'ar', 80, 68, 80, 'O', 78, 74, '0o'],
      ['Syam Hazelnut', 'bat', 73, 78, 44, 'S', 84, 78, '0loy'],
      ['Bhim Shark', 'bat', 66, 70, 20, 'O', 80, 76, '2s'],
      ['Karan Kadak-KC', 'ar', 72, 94, 74, 'F', 76, 78, '1cg'],
      ['Jahaj-Dai Khan', 'ar', 66, 80, 66, 'F', 74, 74, '1oLb'],
      ['Aadil Alarm', 'ar', 58, 72, 70, 'F', 78, 80, '2lL'],
      ['Santosh Yaadgar', 'bowl', 50, 62, 73, 'M', 70, 78, '2m'],
      ['Sahil Pat-Til', 'wk', 42, 50, 0, '-', 78, 80, '2'],
      ['Rasid Khaaja', 'bowl', 50, 64, 60, 'F', 76, 76, '2s'],
      ['Dipesh Candle', 'bowl', 30, 48, 80, 'L', 74, 72, '1']] },
    { id: 'LMB', name: 'Lumbini Babbar', short: 'Babbar', city: 'Lumbini', motto: 'Shaanti off-field, garjan on-field', c1: '#b3261e', c2: '#ffd9a0', ink: '#ffffff', logo: 'lion', p: [
      ['Darshan Chhoto', 'ar', 86, 86, 70, 'S', 78, 70, '0lok'],
      ['Rohit Pau-Dil', 'ar', 78, 72, 87, 'O', 84, 82, '1c'],
      ['Aasif Six-Sheikh', 'wk', 74, 76, 0, '-', 84, 82, '2s'],
      ['Samim Hosiyar', 'bat', 74, 84, 44, 'O', 78, 84, '3lo'],
      ['Sundeep Jordaar', 'bat', 70, 72, 56, 'M', 82, 82, '2b'],
      ['Rubin Trumpetman', 'ar', 70, 76, 68, 'F', 78, 74, '0oLb'],
      ['Shyadli Chalaakh', 'ar', 64, 62, 72, 'F', 76, 74, '0oy'],
      ['Dilip Naach', 'bat', 60, 64, 0, '-', 74, 80, '1m'],
      ['Abhi Sesh-Chhaina', 'bowl', 44, 64, 74, 'O', 70, 78, '2s'],
      ['Sher Garjan', 'bowl', 34, 54, 84, 'O', 76, 72, '3b'],
      ['Tilak Bhandaar', 'bowl', 34, 40, 83, 'O', 72, 72, '2m']] },
    { id: 'PKR', name: 'Pokhara Badla Boys', short: 'Badla Boys', city: 'Pokhara', motto: 'Taal shaanta, badla baaki', c1: '#4b2a91', c2: '#58d5c9', ink: '#ffffff', logo: 'fishtail', p: [
      ['Khusi Bhurr-Tel', 'ar', 80, 88, 73, 'L', 84, 84, '1c0'],
      ['Chamkilo Ratna', 'ar', 82, 82, 68, 'F', 82, 82, '4ou'],
      ['Sadeera Sagarmatha', 'wk', 74, 72, 0, '-', 82, 78, '3o'],
      ['Saakib All-Round', 'ar', 75, 76, 89, 'S', 72, 70, '3los'],
      ['Dhan-Jaya Lakshya', 'ar', 72, 74, 82, 'M', 78, 78, '4lou'],
      ['Arjun Dhanush', 'bat', 62, 50, 0, '-', 78, 78, '2'],
      ['Dinesh Kharayo', 'ar', 64, 70, 70, 'O', 66, 94, '1'],
      ['Aakash Ko Chand', 'bat', 38, 60, 30, 'F', 70, 80, '2m'],
      ['Kiran Tin-Guna', 'bowl', 34, 48, 67, 'F', 78, 78, '1s'],
      ['Bipin Khatarnak', 'bowl', 30, 38, 75, 'F', 78, 76, '2b'],
      ['Sagar Chhaal', 'bat', 24, 42, 40, 'S', 72, 70, '1l']] },
    { id: 'SPR', name: 'Sudur Shahi Thaat', short: 'Shahi Thaat', city: 'Dhangadhi', motto: 'Deuda naachdai, trophy taandai', c1: '#1d3fa8', c2: '#ffcc33', ink: '#ffffff', logo: 'palace', p: [
      ['Jarj Munsi', 'bat', 81, 94, 0, '-', 80, 76, '0loy'],
      ['Dipendra Six-Airee', 'ar', 82, 80, 82, 'O', 88, 94, '1c'],
      ['Serpha Rudra-Ford', 'ar', 80, 95, 66, 'M', 76, 74, '5lou'],
      ['Binod Binodi', 'wk', 72, 74, 0, '-', 82, 76, '1s'],
      ['Saaph Jeb', 'ar', 78, 88, 76, 'S', 76, 78, '2lo'],
      ['Aaraam Sheikh', 'bat', 70, 64, 52, 'O', 74, 78, '2b'],
      ['Ishan Paan-De', 'bat', 66, 62, 58, 'L', 78, 80, '1'],
      ['Scooter Kuggel', 'ar', 74, 90, 78, 'F', 80, 76, '0ob'],
      ['Himmat Mahara', 'bat', 58, 66, 34, 'M', 76, 80, '2m'],
      ['Hemant Dhamaka', 'bowl', 24, 36, 72, 'F', 68, 80, '2'],
      ['Abinash Bahaar', 'bowl', 22, 34, 76, 'F', 66, 80, '1s']] },
  ];
  // The captain "c0" on Khusi Bhurr-Tel is vice; the armband goes to Chamkilo Ratna.
  T.forEach(t => {
    t.p = t.p.map((r, i) => {
      const x = r[8], tone = +(x.match(/\d/) || [2])[0];
      return { i, team: t.id, n: r[0], role: r[1], bat: r[2], pow: r[3], bowl: r[4], type: r[5], fld: r[6], spd: r[7],
        lh: x.includes('l'), la: x.includes('L') || r[5] === 'S', cap: x.includes('c'), os: x.includes('o'), tone,
        beard: x.includes('b') ? 2 : x.includes('s') ? 1 : 0, mou: x.includes('m'),
        hair: x.includes('k') ? 'bald' : x.includes('g') ? 'long' : x.includes('u') ? 'curly' : 'short', light: x.includes('y'),
        num: [7, 10, 18, 45, 12, 99, 33, 21, 5, 63, 25, 8, 77, 1, 17, 41][(i * 5 + t.id.charCodeAt(0)) % 16] + (i % 3 === 0 ? 0 : 0) };
    });
    const used = new Set(); t.p.forEach(p => { while (used.has(p.num)) p.num = (p.num + 11) % 99 + 1; used.add(p.num); });
  });
  T[6].p.forEach(p => { p.cap = p.n === 'Chamkilo Ratna'; if (p.i === 0) p.tone = 1; });
  G.TEAMS = T;
  G.team = id => T.find(t => t.id === id);
  G.TYPE = { F: 'Fast', M: 'Medium', O: 'Off spin', L: 'Leg spin', S: 'Left-arm spin', '-': 'Does not bowl' };
  G.ROLE = { bat: 'Batter', wk: 'Wicketkeeper', ar: 'All-rounder', bowl: 'Bowler' };
  G.overall = p => Math.round(p.role === 'bowl' ? p.bowl * .78 + p.fld * .12 + p.bat * .1 : p.role === 'ar' ? Math.max(p.bat, p.bowl) * .5 + Math.min(p.bat, p.bowl) * .3 + p.pow * .1 + p.fld * .1 : p.bat * .65 + p.pow * .2 + p.fld * .15);
  G.rating = t => { const s = f => t.p.map(f).sort((a, b) => b - a); const m = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
    return { bat: m(s(p => p.bat * .7 + p.pow * .3).slice(0, 7)), bowl: m(s(p => p.bowl).slice(0, 5)), fld: m(t.p.map(p => p.fld)) }; };
  G.TIMES = ['day', 'dusk', 'night'];
})(typeof window !== 'undefined' ? window : globalThis);
