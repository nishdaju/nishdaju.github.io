/* ---------- helpers ---------- */
const $=id=>document.getElementById(id),TAU=Math.PI*2,{hypot,sin,cos,atan2,abs,min,max,floor,round,random}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,pick=(a,r=random)=>a[floor(r()*a.length)];
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const RUP=n=>'Rs '+round(n).toLocaleString('en-IN');

/* ---------- cities ---------- */
const CITIES={
 ktm:{name:'Kathmandu',dev:'काठमाडौं',lon:85.32,lat:27.71,seed:77,nx:7,ny:7,sp:[370,150],gap:.24,
  blurb:'Tight lanes, bold monkeys, and a traffic jam older than you.',
  walls:['#b5583c','#a84a34','#c97b54','#d9a27a','#e6cfa8','#c65f49'],roofs:['#c8b8a4','#b9a896','#a99a8c','#cfc3b2'],tile:.3,road:'#5b5a62',grass:'#7d9a4b',
  spec:[['stupa','the Big White Stupa'],['pagoda','the Leaning-ish Pagoda'],['pagoda','Monkey Steps Temple'],['clock','the Late Clock Tower'],['cricket','the Dusty Ground']],mix:{res:9,park:1},
  traf:{bike:5,scooter:4,taxi:5,car:2,tempo:2,micro:3,truck:1,bus:1},dens:27,cows:16,monkeys:7},
 pkr:{name:'Pokhara',dev:'पोखरा',lon:83.99,lat:28.21,seed:412,nx:7,ny:6,sp:[420,150],gap:.12,lake:1,
  blurb:'Lake on one side, paragliders overhead, and trousers falling from the sky.',
  walls:['#f0ddb8','#8cc7c4','#e8a07a','#f3efe2','#d98b9a','#9fbf8b'],roofs:['#d4cabb','#c2b6a5','#3f7f8c','#b95a40'],tile:.35,road:'#62636b',grass:'#6fa552',
  spec:[['pagoda','the Lakeside Shrine'],['park','Banyan Picnic Park'],['bigpark','Paraglider Landing Field'],['cricket','the Mountain View Ground']],mix:{res:7,park:2,field:2},
  traf:{bike:4,scooter:6,taxi:4,car:2,micro:2,bus:2,truck:1},dens:20,cows:15,monkeys:0},
 bgj:{name:'Birgunj',dev:'वीरगञ्ज',lon:84.87,lat:27.2,seed:903,nx:7,ny:6,sp:[410,160],gap:.16,
  blurb:'Every truck in the country is here, and every one of them is honking.',
  walls:['#e9c98a','#d98f5a','#c9d4c0','#efe0c0','#b86b52','#93b0b5'],roofs:['#d8cdb8','#c4b59d','#b3a48e'],tile:.08,road:'#67625f',grass:'#93a64c',
  spec:[['gate','the Very Official Gate'],['clock','the Ghanta Ghar (always 4:20)'],['factory','Grandfather Biscuit Factory'],['pond','Ox Bath Pond']],mix:{res:7,field:2,park:1},
  traf:{bike:4,rick:5,truck:6,car:1,taxi:2,tempo:3,bus:2},dens:23,cows:19,monkeys:0},
 jnk:{name:'Janakpur',dev:'जनकपुर',lon:85.95,lat:26.95,seed:58,nx:6,ny:6,sp:[440,150],gap:.18,
  blurb:'Ponds, palaces and more weddings than there are parking spots.',
  walls:['#f4d7a1','#f2b8a0','#e98f6d','#f7ecd2','#c4d9b5','#e9b2c0'],roofs:['#dccfb7','#c8b79e','#b7a68e'],tile:.12,road:'#6a6361',grass:'#83a84d',
  spec:[['palace','the Marble Wedding Palace'],['pond','Duck Parliament Pond'],['pond','Sacred Splash Pond'],['pagoda','the Little Brick Temple']],mix:{res:6,field:2,pond:1,park:1},
  traf:{bike:4,rick:7,tempo:4,taxi:2,car:1,truck:1,bus:1},dens:19,cows:18,monkeys:3},
 brt:{name:'Biratnagar',dev:'विराटनगर',lon:87.2,lat:26.75,seed:1337,nx:7,ny:6,sp:[420,170],gap:.12,
  blurb:'Mills, chimneys and cows with stronger opinions than the management.',
  walls:['#cfd6d2','#c98a62','#e4c792','#a9b9ae','#d9705a','#efe3c6'],roofs:['#8fa0a4','#c9bda7','#b1a48f','#a4604c'],tile:.05,road:'#605f63',grass:'#7fa349',
  spec:[['factory','the Jolly Jute Mill'],['factory','Clangy Steel Works'],['cricket','the Sixer Ground'],['pond','Lunch Break Pond']],mix:{res:6,field:3,park:1},
  traf:{bike:5,rick:5,truck:4,car:2,taxi:2,micro:2,bus:2},dens:22,cows:21,monkeys:0},
 npj:{name:'Nepalgunj',dev:'नेपालगञ्ज',lon:81.62,lat:28.3,seed:2024,nx:6,ny:6,sp:[430,170],gap:.2,
  blurb:'Hot enough to fry an egg on your fuel tank. Goats have right of way.',
  walls:['#edc98b','#e3a566','#d5e0c8','#f3e6c4','#c97a56','#a8c3c9'],roofs:['#e0d3b8','#cdbd9f','#bba98a'],tile:.06,road:'#70675f',grass:'#a5a64e',
  spec:[['clock','the Sunstroke Tower'],['pagoda','the Shady Temple'],['bigpark','the Goat Assembly Ground'],['pond','Lukewarm Pond']],mix:{res:6,field:3,park:1},
  traf:{bike:5,rick:7,tempo:2,taxi:2,truck:2,car:1,bus:1},dens:18,cows:20,monkeys:0}
};
const BORDER=[[80.06,28.83],[80.3,29.2],[80.24,29.55],[80.42,29.8],[80.88,30.13],[81.02,30.22],[81.42,30.4],[81.62,30.44],[82.15,30.33],[82.3,30.08],[82.9,29.68],[83.2,29.62],[83.55,29.2],[84.1,29.27],[84.24,28.9],[84.95,28.6],[85.2,28.33],[85.72,28.35],[85.95,27.95],[86.2,28.13],[86.6,28.08],[86.95,27.96],[87.4,27.84],[87.8,27.93],[88.14,27.87],[88.04,27.45],[87.98,27.1],[88.16,26.75],[88.08,26.4],[87.5,26.42],[87.1,26.48],[86.7,26.43],[86.05,26.65],[85.75,26.66],[85.2,26.78],[84.9,26.9],[84.68,27.04],[84.62,27.35],[84.1,27.5],[83.85,27.36],[83.35,27.35],[82.75,27.5],[82.45,27.68],[82.06,27.92],[81.88,27.86],[81.3,28.13],[80.9,28.45],[80.55,28.67]];
const TOLES=['Dhulo Chowk','Khalto Chowk','Pani Aayena Tole','Bijuli Gayo Galli','Jam Marg','Horn Nabajau Road','Bholi Aunu Office','Sasto Bazaar','Naya Purano Chowk','Lost Slipper Lane','Aunty Watch Corner','Half-Built Heights','Three Cousin Tole','Loose Wire Chowk','Shortcut (Not Really)','Noodle Junction','Umbrella Repair Lane','Barking Dog Tole','Free Wifi Corner','Uncle Parking Marg','Under Construction Marg','Pressure Cooker Tole','Ludo Stadium','Second Helping Road','Sleepy Guard Colony','Wrong Turn Chowk','Kite String Lane','Mango Dispute Tole','Backbencher School','Slightly Haunted Hostel','Queue Colony','Badminton Alley'];
const SHOPS=['Momo Mahal','No Change Kirana','Didi Dal Bhat','Nearly New Phones','Uncle Abroad Visa','Photocopy & Philosophy','2-Minute Tailor','Cousin Travels','Suspicious Noodles','Sasto Sweets','Maybe Open Bank','Hair Today Saloon','Loud Speakers','Fan & More Fan','Tomorrow Hardware','Lucky Slippers','Extra Achar','Genuine Copy Shoes','Gupshup Books','One Star Hotel','Ok Ok Pharmacy','Pressure Cookers','Same Same Fashion','Jhilke Beauty','Pani Puri Lab','Chatpate Corner','Quiet Drums','Big Small Store'];

/* ---------- vehicles ---------- */
const VT={
 bike:{n:'Motorbike',L:34,W:13,max:345,acc:330,turn:3.5,two:1,cols:['#d92f2a','#2360b8','#22222a','#e88a16','#3b8f4f'],cruise:120},
 scooter:{n:'Scooter',L:30,W:13,max:280,acc:300,turn:3.9,two:1,cols:['#f2689a','#f4ede0','#3fb7b0','#f2c230'],cruise:105},
 taxi:{n:'Taxi',L:47,W:24,max:315,acc:260,turn:3,cols:['#f6f4ec'],cruise:115},
 car:{n:'Small car',L:48,W:24,max:325,acc:260,turn:3,cols:['#b3202a','#6d7f8c','#2d4c7a','#d8d2c4'],cruise:110},
 tempo:{n:'Electric tempo',L:42,W:25,max:190,acc:170,turn:3.2,cols:['#2f9b57','#2f7fc4'],cruise:80},
 rick:{n:'Cycle rickshaw',L:42,W:21,max:155,acc:170,turn:3.2,cols:['#e2382c','#17a99f','#8a4fb5'],cruise:58},
 micro:{n:'Microbus',L:62,W:27,max:290,acc:210,turn:2.6,cols:['#eef0ee','#dfe7ee'],cruise:112},
 truck:{n:'Painted truck',L:88,W:33,max:235,acc:150,turn:2,cols:['#e8731c','#1f8a83','#c62f45','#2c58a8'],cruise:80,heavy:1},
 bus:{n:'Night bus',L:100,W:33,max:260,acc:150,turn:1.9,cols:['#2d9a6d','#d9a21b','#8a3fa0'],cruise:88,heavy:1},
 cbike:{n:'Police bike',L:34,W:13,max:335,acc:330,turn:3.6,two:1,cols:['#f2f2f2'],cop:1,cruise:120},
 cvan:{n:'Police van',L:58,W:27,max:330,acc:270,turn:2.9,cols:['#274b86'],cop:1,cruise:120}
};

/* smaller stops between the big cities */
const town=(o)=>({nx:4,ny:4,sp:[400,130],gap:.1,tile:.6,road:'#66625f',grass:'#7fa84e',walls:['#c98a62','#e6cfa8','#b86b52','#f0ddb8'],roofs:['#c4b59d','#b3a48e'],mix:{res:6,field:2},traf:{bike:5,scooter:2,rick:2,micro:2,truck:1},dens:12,cows:9,monkeys:0,town:1,...o});
Object.assign(CITIES,{
 lum:town({name:'Lumbini',dev:'लुम्बिनी',lon:83.28,lat:27.62,seed:31,blurb:'So peaceful that even your horn feels guilty.',spec:[['stupa','the Garden of Quiet'],['pond','the Still Pond'],['bigpark','the Whispering Lawn']]}),
 chi:town({name:'Chitwan',dev:'चितवन',lon:84.35,lat:27.62,seed:32,blurb:'Jungle town. The rhinos do not indicate before turning.',grass:'#5f9a42',rhino:9,spec:[['bigpark','the Rhino Side of Town'],['park','Elephant Nap Grove'],['pond','Crocodile-ish Pond']]}),
 mus:town({name:'Mustang',dev:'मुस्ताङ',lon:83.8,lat:28.98,seed:33,blurb:'Windy, golden and dry. Your hat now lives in another district.',grass:'#c79c62',dry:1,yak:1,walls:['#d9b48a','#f2ead8','#b9643f','#c98f62'],tile:0,mix:{res:7},spec:[['pagoda','the Cliffside Gompa'],['stupa','the Wind Chorten']]}),
 nam:town({name:'Namche',dev:'नाम्चे',lon:86.7,lat:27.98,seed:34,blurb:'Thin air, thick jackets, and yaks with the right of way.',grass:'#dfe7ea',snow:1,yak:1,walls:['#f4f1e8','#8fa6b5','#c9d4d8','#d9c0a0'],roofs:['#3f7f5a','#b03a2c','#2c5f8f'],tile:.1,mix:{res:7},monkeys:0,traf:{bike:4,micro:1,scooter:1},dens:7,spec:[['stupa','the Prayer Flag Stupa'],['pagoda','the Cloud Monastery']]}),
 ila:town({name:'Ilam',dev:'इलाम',lon:87.86,lat:27.14,seed:35,blurb:'Tea, tea, hills, and a small shop that sells tea.',grass:'#4f9a3f',tea:1,mix:{res:4,field:5},spec:[['park','Mist Viewpoint'],['pagoda','the Tea Leaf Temple']]}),
 rar:town({name:'Rara',dev:'रारा',lon:82.1,lat:29.5,seed:36,nx:4,lake:1,blurb:'A lake so blue it looks edited. No signal. Good.',grass:'#6fa060',yak:1,mix:{res:5,field:1,park:1},spec:[['pagoda','the Lakeside Hermitage'],['bigpark','the Meadow of No Signal']]})
});
/* highways, roughly where the real ones run */
const LINKS=[['npj','lum','Mahendra Highway'],['lum','chi','Mahendra Highway'],['chi','bgj','Mahendra Highway'],['bgj','jnk','Mahendra Highway'],['jnk','brt','Mahendra Highway'],['brt','ila','Tea Highway'],['ktm','pkr','Prithvi Highway'],['ktm','chi','Mugling Road'],['ktm','bgj','Tribhuvan Highway'],['lum','pkr','Siddhartha Highway'],['pkr','mus','Windy Road North'],['ktm','nam','Everest Road'],['npj','rar','Karnali Highway'],['ktm','jnk','B.P. Highway']];

/* ---------- money ---------- */
const GOODS={ktm:'carpets',pkr:'spare paragliders',bgj:'imported spoons',jnk:'wedding sweets',brt:'jute sacks',npj:'ice and optimism',lum:'silence (bottled)',chi:'elephant-safe bananas',mus:'apples',nam:'yak wool jackets',ila:'tea',rar:'very fresh air'};
const BIZ={ktm:['Momo Mahal, branch 2',4500,95],pkr:['Boat and Regret Rentals',4200,90],bgj:['Truck Horn Academy',3800,82],jnk:['Baraat Band Hire',3500,76],brt:['Jute Bag Boutique',3600,78],npj:['Cold Drinks, Mostly',3200,70],lum:['Quiet Cafe',2200,50],chi:['Rhino Selfie Point',2600,58],mus:['Apple Pie Palace',2800,62],nam:['Oxygen and Coffee',3400,75],ila:['Tea about Tea',2400,54],rar:['The No Wifi Lodge',2500,56]};
const SALE=[['scooter',900],['bike',1500],['tempo',2200],['car',3800],['taxi',4200],['micro',6500],['bus',9000],['truck',9500]];
const RANK=['New here','Helper','Reliable helper','Worker','Good worker','Senior worker','Ustad','Big Ustad','Local legend'];

/* ---------- funny lines ---------- */
const SAY={
 hit:['Aiya! My knee!','Oi! I just ironed this!','My momos!','I am calling my cousin!','Hait! Eyes or buttons?','That was my good slipper!','I know your mother!','Oh ho ho ho, my back!'],
 dodge:['Hoina, what is this!','Bistarai!','Mad person!','Are you late for tea?','Footpath, bro!','Learn from a cow!'],
 idle:['Water came today?','He said five minutes.','So much dust, na?','Chiya?','Is the office open?','Closed for lunch since Tuesday.','Is that road new? No.','Rs 10 more? Loot!','My nephew is in IT.','Where is my umbrella?','Wifi password?','Tomorrow. Definitely tomorrow.'],
 rob:['My bike! It has my lunch!','Hey! Petrol is expensive!','Bring it back by five!','Joke is on you, no brakes!'],
 cop:['Pull over, bhai!','Licence! Insurance! Horoscope!','Stop, my tea is getting cold!','I ran track in school!','This is going in the big book!'],
 cow:['Moo.','Moo?','Moo!!','...','Moo (disappointed)'],
 jam:['Oi! Move!','Honk honk!','Is it a wedding or an accident?','I have been here since Monday.'],
 fare:['Meter? What meter?','Slowly, I just ate.','My cousin drives better.','Is this the scenic route?','Do you know a shortcut? No? Good.','Left! Your other left!']
};

/* ---------- missions ---------- */
/* steps: go | collect | lead | heat | lose | dodge | race */
const MIS={
 ktm:[
  {id:'k1',n:'Momo express',who:'Momo Didi',pay:450,veh:'bike',say:['Three customers. One bike. Zero patience.','Deliver the momos before the achar gets cold. It has feelings.'],
   steps:[{go:1,t:'Deliver buff-free momos',time:1.15},{go:1,t:'Deliver extra spicy momos',time:1.1},{go:1,t:'Deliver to the aunty who tips in advice',time:1.05}],end:'All hot! Your tip is this wisdom: wear a sweater. Also money.'},
  {id:'k2',n:'The meter is broken',who:'Tourist Barnaby',pay:650,veh:'taxi',say:['Hello! I would like one culture, please.','My guidebook says find a taxi and hold on tight.'],
   steps:[{go:'stupa',veh:'taxi',t:'Take Barnaby to the stupa in a taxi',soft:'Barnaby\u2019s calm',time:1.7},{go:'pagoda',veh:'taxi',t:'Now a temple. Barnaby wants a photo of a goat',soft:'Barnaby\u2019s calm',time:1.6}],end:'Marvellous! I have aged ten years. Five stars.'},
  {id:'k3',n:'Monkey business',who:'Gyan Optician',pay:800,say:['The monkeys took five pairs of sunglasses. Now they look better than us.','Get them back. Do not make eye contact. Well, you can\u2019t, that\u2019s the problem.'],
   steps:[{collect:5,kind:'monkey',t:'Catch the stylish monkeys',time:225}],end:'One pair has a banana in it. I will sell that one as vintage.'}],
 pkr:[
  {id:'p1',n:'Trousers from heaven',who:'Captain Hawa',pay:500,say:['Tandem paragliding tip: tighten your belt. Six customers did not.','Their trousers are all over town. Please hurry, they are shy.'],
   steps:[{collect:6,kind:'pants',t:'Recover the fallen trousers',time:240}],end:'Dignity restored. Mostly. One pair is mine.'},
  {id:'p2',n:'Lakeside grand prix',who:'Scooty Sanu',pay:700,veh:'scooter',say:['Six checkpoints. No rules. Actually one rule: mind the lake.','The current record belongs to a goat.'],
   steps:[{race:6,t:'Hit every checkpoint',time:.92}],end:'You beat the goat! The goat has requested a rematch.'},
  {id:'p3',n:'Golden hour emergency',who:'Selfie Sarita',pay:650,veh:'scooter',say:['My followers have not seen my face for eleven minutes.','Three viewpoints, before the light goes flat! Drive like my engagement depends on it.'],
   steps:[{go:1,t:'Viewpoint one: moody',time:1.1},{go:1,t:'Viewpoint two: candid, rehearsed',time:1.05},{go:'pagoda',t:'Viewpoint three: spiritual',time:1.05}],end:'Posted! Nine likes. Eight are my aunties.'}],
 bgj:[
  {id:'b1',n:'Horn symphony',who:'Truck Ustad',pay:750,veh:'truck',say:['This truck has 14 horns and one brake. Balance.','Take the biscuits to the factory, then come back the pretty way.'],
   steps:[{go:'factory',veh:'truck',t:'Drive a painted truck to the biscuit factory',soft:'Unbroken biscuits',time:2.4},{go:1,veh:'truck',t:'Deliver the biscuits that survived',soft:'Unbroken biscuits',time:2.3}],end:'Beautiful driving. I heard you from here. Everyone did.'},
  {id:'b2',n:'Distract Traffic Dai',who:'Sano Don',pay:900,say:['I am the smallest don in the Terai. My cousin needs to park a buffalo. Illegally.','Make a scene. Two stars. Then vanish like my last business partner.'],
   steps:[{heat:2,t:'Cause trouble until you have 2 stars'},{lose:1,t:'Shake off the police'}],end:'The buffalo is parked. It got a ticket anyway. Respect.'},
  {id:'b3',n:'Mosquito net run',who:'Nurse Namuna',pay:550,say:['Tonight the mosquitoes hold a festival. We are the buffet.','Drop nets at three homes. Quickly. I can hear them warming up.'],
   steps:[{go:1,t:'Deliver net one',time:1.15},{go:1,t:'Deliver net two',time:1.1},{go:1,t:'Deliver net three',time:1.05}],end:'Saved! The mosquitoes have written a strong letter.'}],
 jnk:[
  {id:'j1',n:'The groom is late',who:'Groom Lallan',pay:800,veh:'tempo',say:['My horse saw the bride\u2019s uncles and left. You are my horse now.','The palace! And mind the hair. It took four cousins to build.'],
   steps:[{go:'palace',veh:'any',t:'Drive the groom to the palace, gently',soft:'Groom\u2019s hairdo',time:1.6}],end:'I am married! Please eat. You must eat. Sit. EAT.'},
  {id:'j2',n:'Duck census',who:'Officer Hans',pay:600,say:['The ministry wants a number of ducks. I told them eight. There are zero ducks here.','Find eight ducks. My promotion waddles with them.'],
   steps:[{collect:8,kind:'duck',t:'Round up the ducks',time:300}],end:'Eight! Official! One is a hen but she is ambitious.'},
  {id:'j3',n:'Sweet delivery',who:'Mithai Mama',pay:600,veh:'bike',say:['Forty kilos of sweets and every dog in the city knows.','Do not crash. Syrup never leaves a seat.'],
   steps:[{go:1,t:'Deliver the round sweets',soft:'Sweets intact',time:1.25},{go:1,t:'Deliver the square sweets',soft:'Sweets intact',time:1.2},{go:'palace',t:'Deliver the giant sweet',soft:'Sweets intact',time:1.2}],end:'Sticky, but on time. Like all great things.'}],
 lum:[{id:'l1',n:'Barefoot emergency',who:'Caretaker Shanta',pay:500,say:['Forty visitors, eighty slippers. The wind took nine.','Find them, please. Quietly.'],steps:[{collect:9,kind:'slipper',t:'Find the lost slippers',time:240}],end:'Seventy-nine and a sock. Close enough to peace.'}],
 chi:[{id:'c1',n:'Rhino paparazzi',who:'Guide Gainda Dai',pay:750,veh:'bike',say:['The magazine wants rhinos in motion. The rhinos want you in motion.','Zoom past four big animals. Do not touch them. They touch back.'],steps:[{dodge:4,t:'Zoom past rhinos or cows',time:260}],end:'Beautiful. One rhino blinked. We will use that one.'}],
 mus:[{id:'u1',n:'Apples on the wind',who:'Apple Aama',pay:650,say:['The wind delivered my apples all over town. Free delivery, wrong address.','Bring back ten.'],steps:[{collect:10,kind:'apple',t:'Pick up the runaway apples',time:240}],end:'Ten! One bite missing. I saw you. It is fine.'}],
 nam:[{id:'e1',n:'The yak who quit',who:'Sherpani Pema',pay:800,say:['Bruce the yak has resigned from expeditions. He wants to open a cafe.','Walk him to the monastery for career advice. On foot. Slowly.'],steps:[{lead:1,go:'pagoda',t:'Lead Bruce the yak to the monastery, on foot'}],end:'The monks hired him. He is in charge of standing.'}],
 ila:[{id:'i1',n:'Tea at tea time',who:'Bagan Ba',pay:600,veh:'bike',say:['Three offices, three teapots, one of them is mine.','Do not shake the bike. We serve it stirred, by hand.'],steps:[{go:1,t:'Deliver the first pot',soft:'Tea in the pot',time:1.5},{go:1,t:'Deliver the second pot',soft:'Tea in the pot',time:1.45},{go:1,t:'Deliver my pot. I live far',soft:'Tea in the pot',time:1.45}],end:'Still warm! Sit. Have tea. Then more tea.'}],
 rar:[{id:'a1',n:'One bar of signal',who:'Lodge Laxman',pay:600,veh:'any',say:['A guest is walking around with a phone, crying. We have one bar somewhere.','Drive to five spots and check. I will wait here with no hope.'],steps:[{race:5,t:'Hunt for phone signal',time:1.2}],end:'You found it! It was an advert.'}],
 brt:[
  {id:'r1',n:'Cow therapy',who:'Doctor Gai-Maya',pay:750,say:['This is Lakshya. Lakshya sits on the highway because of unresolved feelings.','Walk ahead slowly and she will follow you to the pond. Compliment her.'],
   steps:[{lead:1,go:'pond',t:'Lead Lakshya the cow to the pond, on foot'}],end:'She is at peace. She has also eaten your receipt.'},
  {id:'r2',n:'Forty lunchboxes',who:'Tiffin Thuli',pay:600,veh:'bike',say:['Forty workers, forty lunches, one noon.','If the whistle blows and there is no achar, the city stops.'],
   steps:[{go:'factory',t:'Lunch for the jute mill',time:1.15},{go:1,t:'Lunch for the night guard (asleep)',time:1.1},{go:1,t:'Lunch for the boss (on a diet)',time:1.05}],end:'The whistle blew. The spoons sang. Well done.'},
  {id:'r3',n:'Insurance test',who:'Agent Pakka',pay:950,veh:'bike',say:['Our new policy covers everything except cows. So, naturally, we need data.','Zoom past five cows without touching one. For science. Sign here.'],
   steps:[{dodge:5,t:'Near-miss cows at speed',time:200}],end:'Excellent data. Your premium has tripled.'}],
 npj:[
  {id:'n1',n:'Goat parliament',who:'Speaker Bakhra-ji',pay:700,say:['The goats walked out in protest. Five members are absent.','Without them we have no quorum, and no cheese.'],
   steps:[{collect:5,kind:'goat',t:'Bring back the honourable goats',time:210}],end:'Order! Order! ... They have eaten the constitution.'},
  {id:'n2',n:'Ice before noon',who:'Baraf Dai',pay:700,veh:'rick',say:['It is 44 degrees and I sell ice. I make poor choices.','Three blocks, three shops. You will be delivering ice, or soup.'],
   steps:[{go:1,t:'Deliver ice (solid)',soft:'Ice left',melt:.7,time:1.5},{go:1,t:'Deliver ice (mostly)',soft:'Ice left',melt:.7,time:1.4},{go:1,t:'Deliver ice (a memory)',soft:'Ice left',melt:.7,time:1.4}],end:'They paid full price for a wet cloth. You are a genius.'},
  {id:'n3',n:'Grandpa\u2019s licence trial',who:'Hajurba Turbo',pay:850,veh:'bike',say:['I am 81. They say I am too slow. Show them the route, I will watch.','Seven checkpoints. In my day we did it on a bullock.'],
   steps:[{race:7,t:'Finish the trial route',time:.9}],end:'Too slow. But the examiner fainted, so we both passed.'}]
};
