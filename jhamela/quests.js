/* ---------- more towns ---------- */
Object.assign(CITIES,{
 dhn:town({name:'Dhangadhi',dev:'धनगढी',lon:80.65,lat:28.72,seed:41,blurb:'The far west. So far that jokes arrive a week late.',cows:12,spec:[['pond','Slow Turtle Pond'],['clock','the Almost Noon Tower'],['bigpark','Kite Uncle Ground']]}),
 ddl:town({name:'Dadeldhura',dev:'डडेल्धुरा',lon:80.62,lat:29.3,seed:42,blurb:'Hills, forts, and grandmothers who win every argument.',tile:.8,spec:[['gate','the Fort That Forgot'],['pagoda','the Whispering Temple']]}),
 dan:town({name:'Dang',dev:'दाङ',lon:82.38,lat:28.02,seed:43,blurb:'A wide valley with room for everything, mostly mustard.',grass:'#9ab04a',mix:{res:5,field:4},spec:[['park','Mustard Selfie Park'],['pond','Frog Choir Pond']]}),
 dol:town({name:'Dolpa',dev:'डोल्पा',lon:82.95,lat:29.12,seed:44,blurb:'The bluest water, the longest walk, the strongest yak.',yak:1,tile:.2,walls:['#d9c0a0','#b98f6a','#efe4cf'],mix:{res:6,field:1},spec:[['pond','the Very Blue Lake'],['stupa','the High Chorten']]}),
 gor:town({name:'Gorkha',dev:'गोरखा',lon:84.72,lat:28.22,seed:45,blurb:'Brave hearts, steep stairs, and very strong knees.',monkeys:4,spec:[['palace','the Old Hill Palace'],['pagoda','the Hundred Steps Temple']]}),
 man:town({name:'Manang',dev:'मनाङ',lon:84.32,lat:28.72,seed:46,blurb:'High, dry and full of trekkers eating cinnamon rolls.',grass:'#c79c62',dry:1,yak:1,tile:0,walls:['#cfae84','#e9dcc0','#a87a55'],mix:{res:7},spec:[['stupa','the Mani Wall Stupa'],['pagoda','the Echo Gompa']]}),
 jir:town({name:'Jiri',dev:'जिरी',lon:86.05,lat:27.58,seed:47,blurb:'Green hills, good cheese, and buses that sigh.',tile:.7,mix:{res:5,field:3},spec:[['park','Cheese Hill Park'],['pagoda','the Pine Tree Temple'],['bigpark','the Sleepy Meadow']]}),
 tap:town({name:'Taplejung',dev:'ताप्लेजुङ',lon:87.62,lat:27.58,seed:48,blurb:'Cardamom, clouds, and a mountain that photobombs everyone.',grass:'#4f9a5a',mix:{res:5,field:3},spec:[['pagoda','the Cloudy Temple'],['park','Mountain Photobomb Point']]})
});
Object.assign(GOODS,{dhn:'week-old jokes',ddl:'grandmother blankets',dan:'mustard oil',dol:'blue water (labelled)',gor:'knee cream',man:'cinnamon rolls',jir:'cheese',tap:'cardamom'});
Object.assign(BIZ,{dhn:['Turtle Speed Couriers',2300,52],ddl:['Grandmother Blanket Co',2400,54],dan:['Mustard Everything',2300,52],dol:['Blue Lake Boats',2700,60],gor:['Knee Massage Palace',2600,58],man:['Cinnamon Roll Summit',2900,64],jir:['Say Cheese Studio',2500,56],tap:['Cardamom Club',2600,58]});
Object.assign(MIS,{
 dhn:[{id:'d1',n:'Turtle traffic',who:'Constable Kachhuwa',pay:600,say:['Our town has a speed limit. It is set by a turtle.','Eight people lost letters while waiting behind her. Please collect them.'],steps:[{collect:8,kind:'letter',t:'Pick up the lost letters'}],end:'All delivered. The turtle has nearly crossed.'}],
 ddl:[{id:'d2',n:'Grandmother summit',who:'Boju Bir',pay:650,say:['Three grandmothers. Three opinions about one pickle.','Carry the jar to each of them. Agree with everybody.'],steps:[{go:1,t:'Take the pickle to grandmother one'},{go:1,t:'Take the pickle to grandmother two'},{go:1,t:'Take the pickle to grandmother three'}],end:'They all won. This is called diplomacy.'}],
 dan:[{id:'d3',n:'Mustard rush',who:'Kisan Kali',pay:600,say:['The mustard is ready. The mustard does not wait.','Ten bundles. Try not to sneeze.'],steps:[{collect:10,kind:'crop',t:'Harvest the mustard'}],end:'You are yellow now. It suits you.'}],
 dol:[{id:'d4',n:'The yak who saw himself',who:'Boatman Tashi',pay:750,say:['My yak looked in the lake and now he will not stop looking.','Lead him to the chorten before he starts posing.'],steps:[{lead:1,go:'stupa',t:'Lead the vain yak to the chorten, on foot'}],end:'He has asked for a mirror. We said no.'}],
 gor:[{id:'d5',n:'The brave parade',who:'Captain Khukure',pay:700,say:['Our parade needs a rider who is brave and also available.','Five checkpoints. Wave if you can.'],steps:[{race:5,t:'Lead the parade past every checkpoint'}],end:'So brave. So available.'}],
 man:[{id:'d6',n:'Roll with it',who:'Baker Bhuti',pay:700,say:['A gust took my hats. A baker without a hat is only a person with flour.','Eight hats, please.'],steps:[{collect:8,kind:'hat',t:'Collect the flying hats'}],end:'I am a baker again! Have a roll. Have two.'}],
 jir:[{id:'d7',n:'Cheese in motion',who:'Paneer Pasang',pay:650,say:['This cheese is five years old. It has seen things.','Drive it to three friends. Gently. It is sensitive.'],steps:[{go:1,t:'Deliver the wise cheese',soft:'Cheese calm'},{go:1,t:'Deliver the loud cheese',soft:'Cheese calm'},{go:1,t:'Deliver the cheese nobody mentions',soft:'Cheese calm'}],end:'They cried. It was the smell, but still.'}],
 tap:[{id:'d8',n:'Mountain in my photo',who:'Studio Sunder',pay:650,say:['I take wedding photos. The mountain is in all of them. It was not invited.','Find me five spots without it.'],steps:[{race:5,t:'Test every photo spot'}],end:'It is in all five. Fine. It can come to the wedding.'}]
});
/* highways: the long ones now stop at the new towns */
{const cut=(a,b)=>{const i=LINKS.findIndex(l=>l[0]===a&&l[1]===b);if(i>=0)LINKS.splice(i,1)};cut('npj','lum');cut('ktm','nam');
LINKS.push(['dhn','npj','Mahendra Highway'],['dhn','ddl','Far West Road'],['npj','dan','Mahendra Highway'],['dan','lum','Mahendra Highway'],['rar','dol','Karnali Trail Road'],['dol','mus','Upper Dolpo Road'],['pkr','man','Annapurna Road'],['ktm','gor','Gorkha Road'],['gor','man','Larke Road'],['ktm','jir','Jiri Road'],['jir','nam','Everest Road'],['nam','tap','Kanchenjunga Road'],['tap','ila','Cardamom Road'])}

/* ---------- 100 side quests: five in every town, no time limits ---------- */
/* step helpers: go, collect, visit points, dodge cows, do an activity, lead an animal, carry on foot */
const G=(t,to=1)=>({go:to,t}),C=(kind,collect,t)=>({collect,kind,t}),V=(race,t)=>({race,t}),D=(dodge,t)=>({dodge,t}),A=(act,num,t)=>({act,num,t}),Y=(go,t)=>({lead:1,go,t}),B=t=>({go:1,veh:'foot',load:1,t});
const QST={
 ktm:[
  ['The lost umbrella parade','Chhata Uncle',320,'Seven umbrellas flew off in one gust. They looked so happy.',[C('umbrella',7,'Catch the runaway umbrellas')],'Seven! Now it will never rain again. That is how it works.'],
  ['Bell before breakfast','Pujari Punctual',260,'My alarm is broken and the gods are waiting. Ring the bell twice for me.',[A('bell',2,'Ring a temple bell or spin the wheels')],'I heard it from bed. Perfect.'],
  ['The gossip survey','Ward Reporter Rita',300,'I need three quotes from real people. Real-ish is fine.',[A('talk',3,'Chat with three people and answer them')],'All three contradict each other. Front page!'],
  ['Six for the street','Coach Chhakka',340,'Our team has lost forty matches with great dignity. Show them ten runs.',[A('cricket',10,'Score 10 runs at the cricket ground')],'Ten! They are weeping. One has started running for no reason.'],
  ['A carpet for Gorkha','Carpet Kamala',700,'A customer in Gorkha has waited two years for this carpet. Let us surprise him.',[G('Take the carpet to Gorkha','@gor')],'He forgot he ordered it. He is thrilled.']],
 pkr:[
  ['Boat hat rescue','Dunga Didi',300,'Tourists lean over, hats fall off. It is basically a law.',[C('hat',6,'Pick up the lake hats')],'I will sell them back. It is a circular economy.'],
  ['Ball in the wrong lake','Keeper Kabir',260,'Nobody kicks the ball in this town any more. They only photograph it. Kick it, please.',[A('kick',4,'Run into a football four times')],'The ball feels alive. So do I.'],
  ['Shoulder festival','DJ Phewa',320,'My party has music, lights and zero dancers. Start something.',[A('dance',3,'Dance three times in public')],'Someone\u2019s uncle did the splits. History!'],
  ['Postcards from upstairs','Paraglider Pinky',300,'I write postcards while flying. Then I drop them. I see the problem now.',[C('letter',7,'Collect the postcards that fell from the sky')],'Oh good, mum will finally hear from me.'],
  ['Cinnamon connection','Cafe Owner Kiran',750,'Manang makes the rolls, we make the coffee. Take these beans up.',[G('Take coffee beans to Manang','@man')],'Coffee at that height makes you see sounds.']],
 bgj:[
  ['Honk choir practice','Horn Master Hari',280,'The choir is short of one horn. You have a horn. This is fate.',[A('horn',8,'Honk eight times in any vehicle')],'Slightly flat, very loud. You are hired.'],
  ['Spoon spill','Importer Chamcha',320,'A crate of tea cups has gone everywhere. I import spoons. I do not know why I had cups.',[C('cup',8,'Collect the scattered tea cups')],'Not one broken. Now I must find the spoons.'],
  ['Biscuit quality control','Factory Fulmaya',300,'Three shops say our biscuits are too crunchy. Go and look serious at them.',[G('Look serious at shop one'),G('Look serious at shop two'),G('Look serious at the factory','factory')],'They apologised to the biscuits.'],
  ['Clean up after the parade','Sweeper Sagar',300,'The truck parade was beautiful. The street after it is not.',[C('trash',9,'Pick up after the truck parade')],'You can see the road! It has a hole. Never mind.'],
  ['Turban express','Tailor Topi',650,'The groom in Janakpur is getting married with a towel on his head. Hurry, but calmly.',[G('Take the turban to Janakpur','@jnk')],'He looks like a king. The towel is jealous.']],
 jnk:[
  ['Flower emergency','Mala Maya',300,'Ten garlands, nine weddings, one goat. I need more flowers.',[C('flower',9,'Pick marigolds around town')],'The goat has been told to stand further away.'],
  ['Guest list','Wedding Planner Pinku',320,'Four invitations still to deliver. Everyone else was invited by shouting.',[G('Invite the loud family'),G('Invite the quiet family'),G('Invite the family that is coming anyway')],'Four hundred guests confirmed. We cooked for forty.'],
  ['Practise the baraat','Bandmaster Bajaa',300,'The band is ready. The dancers have stage fright. Go first.',[A('dance',2,'Dance twice where people can see'),A('talk',1,'Tell someone about the wedding')],'Now nobody can stop them. Seriously, we tried.'],
  ['Splash meditation','Swami Shanti',260,'Feed three cows and expect nothing. That is the whole lesson.',[A('feed',3,'Feed three different cows')],'You expected something. Here, take money. Lesson failed.'],
  ['Sweet diplomacy','Mithai Mausi',700,'Biratnagar says their sweets are sweeter. Take them this box and smile.',[G('Take the sweets to Biratnagar','@brt')],'They ate it all and said it was okay. We won.']],
 brt:[
  ['Lunch whistle hunt','Foreman Fatfat',300,'Someone hid the workers\u2019 caps. It was me. I forgot where.',[C('hat',7,'Find the hidden work caps')],'I will hide them somewhere smarter next time.'],
  ['Cow customer service','Manager Muskan',320,'Our town has more cows than chairs. Please ask four of them how they feel, with snacks.',[A('feed',4,'Feed four different cows')],'Four out of four said moo. Excellent scores.'],
  ['Sixer school','Captain Batti',350,'I promised the children someone famous. You will do.',[A('cricket',12,'Score 12 runs at the cricket ground')],'They want your autograph. Write anything.'],
  ['Night shift tea','Guard Gopal',300,'Three guards, three gates, all asleep. Bring tea and gentle shouting.',[G('Wake the guard at gate one'),G('Wake the guard at gate two'),G('Wake the guard at gate three')],'Awake! For ten minutes. That is a record.'],
  ['Jute for the tea people','Bora Bhai',700,'Ilam has tea and nothing to put it in. We have sacks and nothing to put in them.',[G('Take jute sacks to Ilam','@ila')],'Two problems have cancelled each other. Beautiful.']],
 npj:[
  ['Chase the shade','Garmi Gurung',300,'Four spots in this city have shade at this hour. Visit them all and report.',[V(4,'Visit the shady spots')],'I will draw a map. In the shade.'],
  ['Hat distribution','Doctor Dhoop',300,'Eight hats, one sun. The wind took them before the patients did.',[C('hat',8,'Collect the sun hats')],'Heads are covered. Science wins.'],
  ['Goat gossip','Speaker\u2019s Assistant Bimala',300,'Three goats skipped the vote. They are voting now, in someone\u2019s garden.',[C('goat',3,'Bring back three goats')],'The motion passed. The motion was grass.'],
  ['A bell for rain','Hopeful Hasina',260,'If you ring it enough, it rains. It has never worked. But today!',[A('bell',3,'Ring the bell three times')],'A cloud! A small one! It is leaving.'],
  ['Cold drinks for Dang','Baraf Bahini',700,'Dang asked for cold drinks. They will arrive warm, but with love.',[G('Take the drinks to Dang','@dan')],'Lukewarm! That is cold, for us.']],
 lum:[
  ['The quiet survey','Librarian Laxmi',280,'Talk to three people. Whisper with your face.',[A('talk',3,'Chat with three people')],'I heard nothing. Ideal.'],
  ['Falling petals','Gardener Dhairya',300,'The wind rearranged my garden. It has poor taste.',[C('flower',8,'Gather the scattered flowers')],'Each one is back in its place. Almost.'],
  ['Walk of patience','Monk Dorje',300,'Carry this basket slowly. What is inside? Patience. And potatoes.',[B('Carry the basket, on foot'),B('Carry it a little more, on foot')],'You did not ask how far. Wise.'],
  ['Slipper reunion','Doorkeeper Asha',280,'Six slippers, no pairs. Somewhere there are three confused families.',[C('slipper',6,'Find the single slippers')],'None of them match. We will call it art.'],
  ['Silence for Pokhara','Bottler Bishnu',700,'Pokhara is loud this week. Take them a crate of our best silence.',[G('Take the silence to Pokhara','@pkr')],'They opened one. The dogs stopped. Incredible.']],
 chi:[
  ['Rhino etiquette','Ranger Reshma',340,'Pass three big animals on your bike without touching. Say excuse me.',[D(3,'Zoom close past three rhinos or cows')],'They said you were polite. In their way.'],
  ['Banana logistics','Mahout Mohan',300,'The elephants want lunch at three addresses. Do not ask why they have addresses.',[G('Bananas for the first elephant'),G('Bananas for the second elephant'),G('Bananas for the elephant on a diet')],'The one on a diet ate the box.'],
  ['Book of jungle rules','Teacher Tharu Sir',300,'A monkey turned one page and then took the whole library.',[C('book',7,'Collect the library books')],'Rule one was: hide the books. Now we know.'],
  ['Feed the big ones','Cook Chameli',320,'I made too much. I always make too much. Find four large guests.',[A('feed',4,'Feed four rhinos or cows')],'Empty pots! My mother would cry with joy.'],
  ['Elephant-safe parcel','Post Office Pradip',650,'Birgunj ordered bananas. We tested the box with an elephant. This is box nine.',[G('Take the parcel to Birgunj','@bgj')],'Box nine arrived! Tell the elephant nothing.']],
 mus:[
  ['Gompa windows','Carpenter Chhiring',300,'The wind borrowed my papers. All my plans are flying in the wrong order.',[C('letter',8,'Catch the carpenter\u2019s plans')],'The door is now a window. It could work.'],
  ['Spin for the valley','Ani Pema',260,'Spin the wheels twice. Once for you, once for the person who parked badly.',[A('bell',2,'Ring the bell or spin the prayer wheels')],'They have moved their car. It works!'],
  ['Kite versus Mustang','Kite Kid Karma',300,'I flew six kites here. The wind won six times.',[C('kite',6,'Recover the kites')],'Tomorrow I will bring seven.'],
  ['Yak therapy, dry edition','Doctor Yangzom',320,'Three yaks feel dusty inside. Snacks and eye contact, please.',[A('feed',3,'Feed three yaks')],'One of them smiled. Or it was the wind.'],
  ['Apple pie airlift','Pie Queen Lhamo',750,'Dolpa has heard about our pie. They have only heard. End this cruelty.',[G('Take apple pie to Dolpa','@dol')],'The whole village is silent. The good silence.']],
 nam:[
  ['Lost mittens, lost hope','Shopkeeper Doma',300,'Seven warm hats blew off the washing line. Somewhere a yak looks fantastic.',[C('hat',7,'Find the warm hats')],'One smells of yak. That one is now premium.'],
  ['Acclimatise politely','Guide Gyalzen',280,'Rule of the mountain: walk slowly and chat. Do three chats.',[A('talk',3,'Chat with three people')],'You are not even dizzy. You were dizzy before? Oh.'],
  ['Summit of the staircase','Porter Phurba',340,'This basket has one feather and forty tins. The feather is on top. Careful.',[B('Carry the basket, on foot'),B('Now to the right address, on foot')],'The feather survived. You may rest.'],
  ['Dance to stay warm','Weather Reporter Wangmo',300,'Today: cold. Tomorrow: also cold. Our only fuel is shoulders.',[A('dance',3,'Dance three times to warm the town')],'The snow on that roof has melted. Dangerous. Great job.'],
  ['Wool for the east','Knitter Kesang',800,'Taplejung is cold and too proud to say so. Take them jackets. Say they are gifts.',[G('Take jackets to Taplejung','@tap')],'They wore them immediately. Proudly.']],
 ila:[
  ['Leaf by leaf','Tea Taster Tara',300,'Eight bundles, two hands, no talking to the leaves. They get attached.',[C('crop',8,'Pick the glowing tea')],'A fine harvest. That one says it misses you.'],
  ['Cup amnesty','Canteen Kaka',300,'Everybody borrows a cup. Nobody returns a cup. Today is amnesty day.',[C('cup',9,'Bring home the borrowed cups')],'Nine cups! Three are not even ours.'],
  ['Misty viewpoints','Poet Pratap',300,'I need to see mist from four places. It is for a very short poem.',[V(4,'Visit four misty viewpoints')],'The poem is: mist. Thank you.'],
  ['One tea, two tea','Bagan Bahini',260,'Drink tea twice and tell me which was better. There is only one answer.',[A('tea',2,'Have tea at a tea stand, twice')],'Correct. You did not say it, but correct.'],
  ['Tea for the clouds','Exporter Ekta',700,'Taplejung grows cardamom. We grow tea. Imagine what happens next.',[G('Take tea to Taplejung','@tap')],'They put it together. Someone fainted from happiness.']],
 rar:[
  ['No signal, no problem','Camper Chandra',280,'My phone is useless so I must talk to people. How does it work? Show me.',[A('talk',2,'Chat with two people')],'You just open your mouth? Amazing.'],
  ['Edited lake','Photographer Phool',300,'People say I edit my photos. Check four viewpoints and be my witness.',[V(4,'Check four lake viewpoints')],'Too blue? Exactly! Tell the internet. Oh wait.'],
  ['Meadow litter','Ranger Rukmini',300,'One picnic, nine wrappers. The yaks are disappointed.',[C('trash',7,'Clean the meadow')],'The yaks have upgraded their opinion of you.'],
  ['Wildflower count','Botanist Bindu',300,'I count flowers. The wind changes the answer. Bring me eight that hold still.',[C('flower',8,'Collect eight wildflowers')],'Eight. A calm number.'],
  ['Fresh air delivery','Lodge Lila',850,'Nepalgunj is hot and has asked for air. We have so much air.',[G('Take fresh air to Nepalgunj','@npj')],'They opened the jar and sighed as one city.']],
 dhn:[
  ['Kites for uncle','Kite Uncle',300,'I am seventy and I still cut every kite in town. Now please go and collect them.',[C('kite',7,'Collect the fallen kites')],'All mine. I mean, all theirs. No, mine.'],
  ['The late joke','Joker Jiban',280,'My joke arrived from the capital only today. Tell it to three people.',[A('talk',3,'Tell the joke to three people')],'They will laugh by Thursday.'],
  ['Turtle crossing','Guard Gajendra',300,'Honk softly at the traffic so the turtle feels supported.',[A('horn',6,'Honk six times in any vehicle')],'She waved. It took four minutes.'],
  ['Milk round','Dairy Durga',300,'Three houses, three jugs, and one cow who thinks she is the boss. She is.',[G('Milk for house one'),G('Milk for house two'),G('Milk for the house with the scary goose')],'You met the goose. Sorry about the goose.'],
  ['Blankets wanted','Trader Tekbir',650,'Dadeldhura makes the best blankets. Go and swap these mangoes for one.',[G('Take mangoes to Dadeldhura','@ddl')],'They said the mangoes were average and took all of them.']],
 ddl:[
  ['Lost history homework','Student Sushil',300,'I wrote ten pages about the fort. The fort is windy.',[C('book',6,'Find the homework books')],'My teacher will never believe this. Again.'],
  ['Argue with a grandmother','Referee Ramila',280,'Three grandmothers are undefeated. Try your luck. You will lose, politely.',[A('talk',3,'Chat with three people')],'You lost all three. Nobody has done better.'],
  ['Fort inspection','Officer Killa',300,'Check four corners of town for enemies. There have been none since 1814.',[V(4,'Inspect the four corners')],'All clear! See you again in two hundred years.'],
  ['Pickle jars','Achar Aama',300,'My jar lids rolled away. Under every lid is a story. And vinegar.',[C('coin',8,'Collect the shiny jar lids')],'Eight lids, seven jars. One mystery.'],
  ['A calf with ambition','Farmer Fanindra',340,'She wants to see the temple. I have explained that she is a calf. She insists.',[Y('pagoda','Lead the calf to the temple, on foot')],'She has seen it. Now she wants to see the sea.']],
 dan:[
  ['Frog choir','Conductor Bhyaguta',300,'The frogs need a stage and the ducks are sitting on it.',[C('duck',5,'Round up the ducks')],'La la ribbit. Magnificent.'],
  ['Mustard mustard mustard','Farmer Pahelo',300,'We grow mustard, eat mustard, and dream mustard. Help.',[C('crop',9,'Harvest the mustard')],'Payment is in money. You looked worried.'],
  ['Wide valley, long drive','Driving Teacher Dilmaya',300,'My students only turn left. Show them five points, some on the right.',[V(5,'Drive through five points')],'They have seen a right turn. Two are crying.'],
  ['Good dog count','Census Sunita',280,'The dogs were left out of the census. They noticed. Pet two and apologise.',[A('pet',2,'Pet two dogs')],'Two very good dogs. Officially.'],
  ['Oil on the road','Oil Omkar',700,'Lumbini needs lamp oil. Please keep it in the bottle and not on the highway.',[G('Take oil to Lumbini','@lum')],'Not a drop lost. The lamps thank you quietly.']],
 dol:[
  ['Very blue proof','Tourist Office Tenzin',300,'Nobody believes the lake is this blue. Take these leaflets to three doubters.',[G('Convince the first doubter'),G('Convince the second doubter'),G('Convince the man who doubts everything')],'He still doubts. But bluely.'],
  ['The long walk','Porter Palmo',340,'It is only a little far. That is what we say here. It is far.',[B('Carry the salt basket, on foot'),B('A little further, on foot'),B('Nearly there, on foot')],'See? Only a little far.'],
  ['Prayer flag repair','Weaver Wangdi',300,'The flags flew off to pray somewhere else. Gather the cloth, please.',[C('pants',6,'Collect the coloured cloth')],'Some of this is trousers. We will not judge.'],
  ['Strong yak contest','Judge Jampa',320,'The yaks compete at four. Feed three of them. No favourites.',[A('feed',3,'Feed three yaks')],'You had a favourite. We all saw.'],
  ['Letter for Rara','Pen Pal Pasang',750,'I have a friend at the other lake. We argue about whose lake is bluer.',[G('Take the letter to Rara','@rar')],'She wrote back one word. Mine.']],
 gor:[
  ['Hundred step laundry','Dhobi Dilbahadur',300,'I hung trousers on the hill. The hill gave them to the town.',[C('pants',6,'Collect the laundry')],'All here. The hill and I are not speaking.'],
  ['Monkeys on the stairs','Temple Keeper Kedar',360,'Four monkeys are selling my sunglasses to pilgrims. At a good price, too.',[C('monkey',4,'Catch the salesmonkeys')],'They made more profit than me this month.'],
  ['Knee inspection','Doctor Ghunda',260,'Jump eight times. If it hurts, you are from here.',[A('jump',8,'Jump eight times, on foot')],'Those knees are from Kathmandu. Remarkable.'],
  ['Brave little letters','Postman Param',300,'Three letters for three houses, all of them up. Everything is up.',[G('Letter for the high house'),G('Letter for the higher house'),G('Letter for the palace','palace')],'Down is also available. Enjoy it.'],
  ['Cream for the capital','Knee Cream Kusum',700,'Kathmandu has discovered stairs. They need our cream.',[G('Take knee cream to Kathmandu','@ktm')],'They have put it on their elbows. It is a start.']],
 man:[
  ['Roll call','Baker\u2019s Boy Bikram',300,'Three trekkers ordered cinnamon rolls. One is halfway up something.',[G('Rolls for the tired trekker'),G('Rolls for the proud trekker'),G('Rolls for the lost trekker')],'The lost one says hello and asks where he is.'],
  ['Echo test','Echo Expert Eknath',260,'Ring the bell twice. If you hear it three times, that is science.',[A('bell',2,'Ring the bell or spin the wheels')],'Three! Or was that you?'],
  ['Trekker leftovers','Lodge Lhakpa',300,'They carry it up. They do not carry it down. It is always seven things.',[C('trash',7,'Collect what the trekkers left')],'Seven! I told you. It is always seven.'],
  ['Slow down, city person','Healer Hishi',300,'You walk like a ringing phone. Take four calm stops around town.',[V(4,'Make four calm stops')],'Now you walk like a quiet phone. Progress.'],
  ['Rolls for the brave','Baker Bhuti\u2019s Aunt',750,'Gorkha fought empires. They deserve breakfast.',[G('Take cinnamon rolls to Gorkha','@gor')],'They saluted the rolls. Then ate them.']],
 jir:[
  ['Rolling cheese','Cheese Chief Chhewang',300,'Cheese is round. Jiri is a hill. You see where this is going.',[C('coin',8,'Chase down the golden cheeses')],'Eight wheels and no brakes. Like our bus.'],
  ['Bus that sighs','Driver Dhanbir',300,'My bus sighs because nobody honks back. Honk back seven times.',[A('horn',7,'Honk seven times in any vehicle')],'She purred! Did you hear it?'],
  ['Meadow dance class','Teacher Tsering',300,'Cows on the left, students on the right. Two dances, please.',[A('dance',2,'Dance twice'),A('talk',1,'Invite someone to class')],'The cows had better rhythm. Do not tell them.'],
  ['Three pines, three pies','Aunty Apsara',300,'I baked pies for the neighbours and forgot which neighbours. Try these three.',[G('Try the house with the red door'),G('Try the house with the loud radio'),G('Try the house that already smells of pie')],'All three said yes. Were any of them right? Who cares.'],
  ['Cheese at base camp','Expedition Esha',800,'A climber in Namche will not climb without cheese. I respect that.',[G('Take cheese to Namche','@nam')],'He ate it and cancelled the climb. Best day ever, he said.']],
 tap:[
  ['Cardamom confetti','Spice Sanjana',300,'A sack opened on the hill. The whole town smells amazing and I am poor.',[C('crop',9,'Gather the cardamom')],'Rich again! The town will miss the smell.'],
  ['Photobomb evidence','Detective Dawa',300,'A mountain is entering private photos. Collect the pictures as evidence.',[C('letter',7,'Collect the ruined photos')],'It is smiling in this one. Bold.'],
  ['Cloud on a leash','Weatherman Wangchuk',300,'A cloud is stuck in town. Walk to four corners and it may follow you.',[V(4,'Lead the cloud to four corners')],'It followed you! Please never come back. Kidding.'],
  ['The dog who guards nothing','Neighbour Nima',260,'Three dogs guard an empty field with great courage. Tell them they are doing well.',[A('pet',3,'Pet three dogs')],'They now guard it harder.'],
  ['Spice run south','Cardamom Champa',750,'Jiri wants to put cardamom in the cheese. I must know what happens.',[G('Take cardamom to Jiri','@jir')],'It is delicious. Somebody write this down.']]
};
for(const k in QST)QST[k]=QST[k].map(([n,who,pay,say,steps,end],i)=>({id:'q_'+k+i,q:1,cid:k,n,who,pay,say:[say],steps,end}));
const ALLQ=Object.values(QST).flat(),qDone=()=>ALLQ.filter(q=>sv.done[q.id]).length;
/* what counts towards an activity step, and where the nearest one is */
function did(e,n=1){if(M?.s?.act===e)M.n+=n}
function aim(){const s=M?.s;if(!s)return null;const best=L=>L.reduce((a,b)=>!a||hypot(b.x-P.x,b.y-P.y)<hypot(a.x-P.x,a.y-P.y)?b:a,null);if(s.collect)return best(items);
 switch(s.act){case'talk':return best(peds.filter(p=>p.st!=='cop'&&p.st!=='down'&&!p.told));case'pet':return best(crit.filter(c=>c.k==='dog'&&!(c.fol>T)));case'feed':return best(crit.filter(c=>c.k==='cow'&&!c.pet&&!(c.fed>T)));case'bell':return best(CUR.bells);case'cricket':return best(CUR.crick);case'kick':return best(balls);case'tea':return best(W.places.filter(p=>p.poi==='tea'))}
 if(s.dodge)return best(crit.filter(c=>c.k==='cow'&&!c.pet));return null}
/* rewards along the way to one hundred */
const GIFTS={10:['cash',500],25:['ride','scooter',1000],50:['ride','car',4000],75:['ride','micro',6500],100:['gold',0,10000]};
function gift(n){const g=GIFTS[n]||(n%10===0?['cash',500]:null);if(!g)return;if(g[0]==='ride'&&!sv.own.includes(g[1])){sv.own.push(g[1]);sv.ride=g[1];toast(n+' side quests! You won a '+VT[g[1]].n.toLowerCase()+'.',1);toast('Press B to call it.')}else{const c=g[0]==='cash'?g[1]:g[2];earn(c,P.x,P.y-44,'bonus');toast(n+' side quests! Bonus '+RUP(c),1)}if(g[0]==='gold'){sv.gold=1;toast('All 100 done! Your motorbike is now gold.')}save()}
/* the quest list: start anything here, or hop on a bus to more */
function openQuests(){const L=stars(),c=CUR,rows=[];if(M)rows.push([M.def.n,'You are doing this now. Stopping costs nothing.','Stop it',()=>failM('Dropped. Nobody saw.')]);
 const go=q=>()=>{if(stars())return toast('Lose the police first.');if(TK)endTalk();if(CR)CR=null;startM(q)};
 if(!M&&sv.last){const q=[...Object.values(MIS).flat(),...ALLQ].find(q=>q.id===sv.last&&(QST[c.id].includes(q)||MIS[c.id].includes(q)));if(q)rows.push(['Try again: '+q.n,q.who+' is willing to forget what happened.','Try again',go(q)])}
 if(!M){const S=QST[c.id];for(const q of[...S].sort((a,b)=>!!sv.done[a.id]-!!sv.done[b.id]))rows.push([(sv.done[q.id]?'\u2713 ':'')+q.n+', '+RUP(q.pay*(sv.done[q.id]?.5:1)),q.who+': '+q.say[0],sv.done[q.id]?'Again':'Start',go(q),!!L])}
 for(const [w,f,n] of W.cities.filter(w=>w!==c).map(w=>[w,fareTo(w),QST[w.id].filter(q=>!sv.done[q.id]).length]).filter(a=>a[2]).sort((a,b)=>a[1]-b[1]))rows.push([w.name+': '+n+' side quest'+(n>1?'s':''),'Bus fare '+RUP(f)+'. '+w.C.blurb,'Take the bus',()=>busTo(w,f),!!L||!!M||sv.cash<f]);
 panel('Side quests: '+qDone()+' of 100',L?'The police are looking for you, so everybody is shy right now.':M?'Finish or stop this one to start another.':'Start any of these from anywhere in '+c.name+'. No time limits.',rows)}
const fareTo=c=>round(hypot(c.cx-CUR.cx,c.cy-CUR.cy)*.0075/5)*5+20;
/* whistle for your own vehicle */
function callRide(){if(P.v||cab||TK||CR)return;if(onHw&&hgt(P.x,P.y)>0)return toast('Too steep for it here. Get closer to a road.');let b=null,bd=420;for(const e of LE){const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,l=hypot(dx,dy),t=clamp(((P.x-e.a.x)*dx+(P.y-e.a.y)*dy)/(l*l),80/l,1-80/l),x=e.a.x+dx*t+dy/l*LANE,y=e.a.y+dy*t-dx/l*LANE,d=hypot(x-P.x,y-P.y);if(d<bd){bd=d;b=[x,y,atan2(dy,dx)]}}
 if(!b)return toast('No road nearby. It cannot hear you.');vehs=vehs.filter(v=>!v.mine);for(const v of vehs)if(v.m==='traffic'&&hypot(v.x-b[0],v.y-b[1])<80)v.dead=1;vehs.push(mkV(sv.ride,b[0],b[1],b[2],'free',{mine:1,...rideCol()}));sfx.whistle();boom(b[0],b[1],14,'#fff',90);toast('You whistle. Your '+VT[sv.ride].n.toLowerCase()+' arrives. Do not ask how.')}
const rideCol=()=>sv.ride==='bike'?{col:sv.gold?'#ffbf1a':'#d92f2a'}:{};
/* easy mode: hold forward and the vehicle follows the road, slowing for sharp bends */
function assist(v,dt){if(!sv.easy||(v.f||0)<40)return;let b=null,bd=HW+24;const cu=cos(v.a),su=sin(v.a);
 for(const e of LE){if(min(e.a.x,e.b.x)-90>v.x||max(e.a.x,e.b.x)+90<v.x||min(e.a.y,e.b.y)-90>v.y||max(e.a.y,e.b.y)+90<v.y)continue;const dx=(e.b.x-e.a.x)/e.len,dy=(e.b.y-e.a.y)/e.len,t=clamp((v.x-e.a.x)*dx+(v.y-e.a.y)*dy,0,e.len),d=hypot(e.a.x+dx*t-v.x,e.a.y+dy*t-v.y),c=cu*dx+su*dy;if(abs(c)<.55)continue;if(d-abs(c)*12<bd){bd=d-abs(c)*12;b=c>0?[e.a,e.b,t,e.len]:[e.b,e.a,e.len-t,e.len]}}
 if(!b)return;const [A,B,t,len]=b,ux=(B.x-A.x)/len,uy=(B.y-A.y)/len,o=clamp((v.x-A.x)*uy-(v.y-A.y)*ux,-34,34);
 /* a point some way ahead, walking on round the bends of a highway */
 const ahead=L=>{let a=A,q=B,s=t+L,l=len;while(s>l&&(q.hw!==undefined||a.hw!==undefined)&&q.adj.length){let n=null,bc=-.2;for(const m of q.adj){if(m===a||(q.hw===undefined&&m.hw!==undefined))continue;const d=hypot(m.x-q.x,m.y-q.y),c=((m.x-q.x)*(q.x-a.x)+(m.y-q.y)*(q.y-a.y))/d/l;if(c>bc){bc=c;n=[m,d]}}if(!n)break;s-=l;a=q;q=n[0];l=n[1]}const x=(q.x-a.x)/l,y=(q.y-a.y)/l;return[a.x+x*s+y*o,a.y+y*s-x*o,atan2(y,x)]};
 const p=ahead(70+v.f*.3),far=ahead(60+v.f*.95),df=angd(v.a,atan2(p[1]-v.y,p[0]-v.x));v.a+=clamp(df,-.7,.7)*min(1,dt*5);
 const bend=max(abs(angd(v.a,far[2])),abs(df)),lim=max(105,345-bend*300);if(v.f>lim){const k=Math.exp(-dt*3.2);v.vx*=k;v.vy*=k}}
