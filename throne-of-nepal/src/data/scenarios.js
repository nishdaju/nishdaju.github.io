// Realm definitions and start dates. Rulers with h:1 are attested historical people; others are plausible reconstructions.
const N=(name,np,dyn,col,emb,cap,rel,nm,gov='Rajya')=>({name,np,dyn,col,emb,cap,rel,nm,gov});
export const REALMS={
 GOR:N('Gorkha','गोरखा','Shah','#b3261e','khukuri','Gorkha','hindu','khas'),NEP:N('Kingdom of Nepal','नेपाल अधिराज्य','Shah','#c4122f','sun','Kathmandu','hindu','khas','Adhirajya'),
 KTM:N('Kantipur','कान्तिपुर','Malla','#d69a26','sword','Kathmandu','newar','newar'),PAT:N('Lalitpur','ललितपुर','Malla','#e0c04a','lotus','Patan','newar','newar'),BHK:N('Bhaktapur','भक्तपुर','Malla','#b5651d','conch','Bhaktapur','newar','newar'),BNP:N('Banepa','बनेपा','Malla','#d98a5a','temple','Banepa','newar','newar'),NPM:N('Nepal Mandala','नेपाल मण्डल','Malla','#d9a520','temple','Bhaktapur','newar','newar','Mandala'),DOL:N('Dolakha','दोलखा','Kayastha','#a87c4f','wheel','Dolakha','newar','newar'),
 MAK:N('Makwanpur','मकवानपुर','Sen','#2f7d4f','elephant','Makwanpur','hindu','tarai'),CHD:N('Chaudandi','चौदण्डी','Sen','#4aa06a','bow','Chaudandi','hindu','tarai'),VIJ:N('Vijayapur','विजयपुर','Sen','#1f6b5c','tiger','Vijayapur','hindu','tarai'),PAL:N('Palpa','पाल्पा','Sen','#3b8f3b','trident','Palpa','hindu','tarai'),TAN:N('Tanahun','तनहुँ','Sen','#7fae3f','bow','Tanahun','hindu','tarai'),RIS:N('Rishing','रिसिङ','Sen','#a3bf5c','conch','Rishing','hindu','tarai','Thakurai'),GHI:N('Ghiring','घिरिङ','Sen','#8fa84f','fish','Ghiring','hindu','tarai','Thakurai'),
 LIM:N('Limbuwan','लिम्बुवान','Hang','#28666e','bow','Terhathum','kirat','kirat','Confederacy'),KIR:N('Majh Kirat','माझ किरात','Hang','#3f9e94','bow','Bhojpur','kirat','kirat','Confederacy'),
 LAM:N('Lamjung','लमजुङ','Shah','#5b4ea8','sun','Lamjung','hindu','khas'),KAS:N('Kaski','कास्की','Shah','#3d6fb5','fish','Kaski','hindu','khas'),BHI:N('Bhirkot','भीरकोट','Khan','#7a68c0','sword','Bhirkot','hindu','khas','Thakurai'),NWG:N('Nuwakot-Gandaki','नुवाकोट','Khan','#6a8fd0','moon','Nuwakot Gandaki','hindu','khas','Thakurai'),SAT:N('Satahun','सतहुँ','Khan','#8a5aa0','conch','Satahun','hindu','khas','Thakurai'),GAR:N('Garhun','गह्रौँ','Khan','#a37ac0','peacock','Garhun','hindu','khas','Thakurai'),PAI:N('Paiyun','पैयुँ','Khan','#c08ac0','lotus','Paiyun','hindu','khas','Thakurai'),DHR:N('Dhor','ढोर','Khan','#5a5a8a','sun','Dhor','hindu','khas','Thakurai'),
 PAR:N('Parbat (Malebum)','पर्वत','Malla','#8c3a5e','mountain','Beni','hindu','khas'),GAL:N('Galkot','गलकोट','Malla','#b05a7e','sword','Galkot','hindu','khas','Thakurai'),GUL:N('Gulmi','गुल्मी','Shah','#c07a3a','trident','Gulmi','hindu','khas'),MUS:N('Musikot','मुसिकोट','Shah','#a86a2a','moon','Musikot','hindu','khas','Thakurai'),ISM:N('Isma','इस्मा','Shah','#d09a5a','fish','Isma','hindu','khas','Thakurai'),DHU:N('Dhurkot','धुर्कोट','Shah','#8a5a2a','bow','Dhurkot','hindu','khas','Thakurai'),ARG:N('Argha','अर्घा','Shah','#bf8f5f','wheel','Argha','hindu','khas','Thakurai'),KHC:N('Khanchi','खाँची','Shah','#9f6f3f','tiger','Khanchi','hindu','khas','Thakurai'),
 LO:N('Lo (Mustang)','मुस्ताङ','Lo-pa','#a0522d','snowlion','Lo Manthang','tib','bhot','Gyalpo'),JUM:N('Jumla','जुम्ला','Kalyal Shahi','#27408b','mountain','Jumla','hindu','khas'),KHS:N('Khasa Empire','खस साम्राज्य','Khasa Malla','#1d3a7a','wheel','Sinja','hindu','khas','Samrajya'),
 TBK:N('Tibrikot','तिब्रीकोट','Rokaya','#5f7fae','moon','Tibrikot','hindu','khas','Thakurai'),KAL:N('Raskot-Kalikot','कालिकोट','Shahi','#4a7a9a','trident','Kalikot','hindu','khas','Thakurai'),DUL:N('Dullu','दुल्लु','Chand','#6a4a3a','sun','Dullu','hindu','khas'),DAI:N('Dailekh','दैलेख','Shahi','#8f6a4a','temple','Dailekh','hindu','khas'),JAJ:N('Jajarkot','जाजरकोट','Shah','#4f8a8a','tiger','Jajarkot','hindu','khas'),RUK:N('Rukum','रुकुम','Shah','#6fa0a0','sword','Rukum','hindu','khas','Thakurai'),SAL:N('Salyan','सल्यान','Shah','#507a3a','peacock','Salyan','hindu','khas'),ROL:N('Rolpa','रोल्पा','Budha Magar','#3a5a2a','bow','Rolpa','folk','hill','Thakurai'),PYU:N('Pyuthan','प्युठान','Chand','#7a3a2a','khukuri','Pyuthan','hindu','khas'),DNG:N('Dang','दाङ','Shah','#9aa03a','elephant','Dang','hindu','khas'),ACH:N('Achham','अछाम','Shahi','#a04a6a','conch','Achham','hindu','khas'),BJG:N('Bajhang','बझाङ','Singh','#6a2a5a','snowlion','Bajhang','hindu','khas'),BJU:N('Bajura','बाजुरा','Shahi','#c06a8a','lotus','Bajura','hindu','khas','Thakurai'),DOT:N('Doti','डोटी','Raika Shahi','#7d1f3f','tiger','Doti','hindu','khas'),
 MGR:N('Magarat','मगरात','Magar chiefs','#4d7a4a','khukuri','Palpa','folk','hill','Confederacy'),GHA:N('Ghale Raj','घले राज','Ghale','#48639a','mountain','Barpak','folk','hill','Confederacy'),
 TIR:N('Mithila (Tirhut)','मिथिला','Oiniwar','#c0567a','peacock','Darbhanga','hindu','tarai'),BET:N('Bettiah Raj','बेतिया','Bhumihar','#b88a6a','elephant','Bettiah','hindu','tarai'),
 KUM:N('Kumaon','कुमाऊँ','Chand','#8a6a1a','moon','Almora','hindu','khas'),GAH:N('Garhwal','गढवाल','Panwar','#5a7a2a','mountain','Garhwal','hindu','khas'),SIR:N('Sirmur','सिरमौर','Prakash','#7a9a6a','lotus','Sirmur','hindu','khas'),
 SIK:N('Sikkim','सिक्किम','Namgyal','#b0405a','snowlion','Rabdentse','tib','bhot','Chogyal'),BHU:N('Bhutan','भुटान','Wangchuck lamas','#d06a1a','snowlion','Punakha','tib','bhot','Druk Desi'),TIB:N('Tibet','भोट','Lhasa court','#c8b070','snowlion','Lhasa','tib','bhot','Theocracy'),COO:N('Cooch Behar','कोचबिहार','Koch','#5aa090','elephant','Cooch Behar','hindu','tarai'),
 BEN:N('Bengal','बंगाल','Nawabs','#2a8a7a','moon','Patna','islam','musl','Subah'),AWA:N('Awadh','अवध','Nishapuri','#3aa06a','fish','Lucknow','islam','musl','Subah'),DEL:N('Delhi','दिल्ली','Timurid','#2f6f4f','sun','Delhi','islam','musl','Badshahi'),ROH:N('Rohilkhand','रुहेलखण्ड','Rohilla','#6a9a4a','sword','Bareilly','islam','musl','Confederacy'),JAU:N('Jaunpur','जौनपुर','Sharqi','#5a8a5a','moon','Jaunpur','islam','musl','Sultanate'),
 EIC:N('East India Company','कम्पनी सरकार','Company','#a01c1c','sword','Patna','xian','west','Company')};
export const parseOwn=(s)=>{const o={};for(const l of s.trim().split('\n')){const [t,r]=l.split(':');for(const p of r.split(','))o[p.trim()]=t.trim();}return o;};
const O1743=`GOR:Gorkha,Liglig,Sirhanchowk,Barpak,Salyankot,Dhading
KTM:Kathmandu,Sankhu,Nuwakot,Belkot,Dhunche,Rasuwagadhi,Helambu
PAT:Patan,Kirtipur,Thankot,Palung
BHK:Bhaktapur,Banepa,Timal,Dolakha,Chautara,Listi
MAK:Makwanpur,Chisapani,Hariharpur,Sindhuli,Parsa,Bara,Simraungadh,Rautahat,Sarlahi,Mahottari,Janakpur,Dhanushadham
CHD:Chaudandi,Udayapur,Halesi,Siraha,Saptari,Okhaldhunga,Ramechhap,Solu,Khumbu
KIR:Bhojpur,Hatuwa,Majh Kirat,Khandbari,Chainpur,Hatiya
VIJ:Vijayapur,Morang,Koshi,Jhapa,Dhankuta
LIM:Terhathum,Taplejung,Walungchung,Panchthar,Ilam
TAN:Tanahun,Upardang,Chitwan,Madi
RIS:Rishing
GHI:Ghiring
DHR:Dhor
LAM:Lamjung,Ghanpokhara,Manang,Nar
KAS:Kaski,Siklis,Ghandruk
BHI:Bhirkot
NWG:Nuwakot Gandaki
SAT:Satahun
GAR:Garhun
PAI:Paiyun
PAR:Beni,Baglung,Kusma,Dhorpatan,Thak
GAL:Galkot
GUL:Gulmi
MUS:Musikot
ISM:Isma
DHU:Dhurkot
ARG:Argha
KHC:Khanchi
PAL:Palpa,Rampur,Butwal,Lumbini,Parasi,Nawalpur,Kapilvastu
LO:Lo Manthang,Kagbeni
JUM:Jumla,Sinja,Gamgadhi,Mugum,Humla,Limi,Upper Dolpo,Tarap
TBK:Tibrikot
KAL:Kalikot
DUL:Dullu,Surkhet
DAI:Dailekh
JAJ:Jajarkot
RUK:Rukum,Rukumkot
SAL:Salyan
ROL:Rolpa,Thabang
PYU:Pyuthan,Bhingri
DNG:Dang,Tulsipur,Deukhuri
ACH:Achham,Binayak
BJG:Bajhang,Saipal
BJU:Bajura
DOT:Doti,Ajaymerukot,Baitadi,Darchula,Byans,Brahmadev,Dhangadhi,Tikapur
KUM:Almora,Champawat,Sor,Askot,Johar,Bageshwar,Kashipur
GAH:Garhwal,Chandpur,Joshimath,Tehri,Uttarkashi,Dehradun
SIR:Sirmur
SIK:Rabdentse,Lachung,Darjeeling
BHU:Paro,Punakha,Bumthang
TIB:Purang,Ngari,Drongpa,Mapham,Saga,Kyirong,Dzongka,Kuti,Tingri,Shelkar,Dingkye,Sakya,Lhatse,Shigatse,Gyantse,Yamdrok,Lhasa,Phari,Nubri,Changtang,Namtso
COO:Cooch Behar,Baikunthapur
BET:Bettiah
BEN:Rangpur,Dinajpur,Goalpara,Purnia,Supaul,Darbhanga,Muzaffarpur,Saran,Patna
AWA:Gorakhpur,Azamgarh,Jaunpur,Faizabad,Balrampur,Bahraich,Khairabad,Palia,Lucknow,Kannauj,Allahabad,Banke,Bardiya,Rajapur,Shivaraj
ROH:Pilibhit,Bareilly,Moradabad
DEL:Meerut,Delhi,Agra`;
const O1559=`GOR:Gorkha,Liglig
GHA:Sirhanchowk,Barpak,Salyankot
KTM:Nuwakot,Belkot,Dhading
BHK:Bhaktapur,Timal,Banepa,Listi
DOL:Dolakha,Ramechhap,Chautara
MAK:Makwanpur,Chaudandi,Udayapur,Siraha,Saptari,Vijayapur,Morang,Koshi,Jhapa
KIR:Bhojpur,Hatuwa,Majh Kirat,Khandbari,Chainpur,Hatiya,Halesi,Okhaldhunga
TIB:Solu,Khumbu
LIM:Terhathum,Dhankuta
JUM:Tibrikot,Kalikot
SIK:Rabdentse,Lachung,Darjeeling
COO:Rangpur
DEL:Pilibhit,Bareilly,Moradabad,Lucknow,Kannauj,Khairabad,Faizabad,Jaunpur,Allahabad,Gorakhpur,Azamgarh,Bahraich,Balrampur,Palia,Banke,Bardiya
DNG:Rajapur,Shivaraj`;
const O1482=`GOR:Gorkha,Liglig
GHA:Sirhanchowk,Barpak,Salyankot,Dhading
BNP:Banepa,Timal,Chautara
BHK:Bhaktapur,Listi
KTM:Nuwakot,Belkot,Palung,Chisapani
PAT:Patan,Kirtipur,Thankot
MGR:Upardang,Chitwan,Madi,Rishing,Ghiring,Gulmi,Musikot,Isma,Argha,Khanchi,Dhurkot
TAN:Tanahun,Dhor
TIR:Darbhanga,Muzaffarpur,Supaul,Janakpur,Mahottari,Dhanushadham,Sarlahi,Rautahat,Simraungadh,Bara,Parsa,Siraha,Saptari,Purnia,Makwanpur,Hariharpur
KIR:Chaudandi,Udayapur,Sindhuli
LIM:Vijayapur,Morang,Koshi,Jhapa
BEN:Patna,Saran
COO:Cooch Behar,Baikunthapur,Goalpara
KAS:Kaski,Siklis,Ghandruk,Nuwakot Gandaki,Satahun,Garhun`;
const O1382=`NPM:Kathmandu,Patan,Bhaktapur,Kirtipur,Thankot,Sankhu,Banepa,Timal,Chautara,Listi,Nuwakot,Belkot,Dhunche,Rasuwagadhi,Helambu,Palung,Chisapani
GHA:Gorkha,Liglig,Sirhanchowk,Barpak,Salyankot,Dhading,Lamjung,Ghanpokhara,Manang,Kaski,Siklis,Ghandruk,Nuwakot Gandaki
MGR:Palpa,Rampur,Tanahun,Dhor,Bhirkot,Satahun,Garhun,Paiyun,Rishing,Ghiring,Baglung,Kusma,Galkot,Nawalpur,Upardang,Chitwan,Madi,Gulmi,Musikot,Isma,Argha,Khanchi,Dhurkot,Pyuthan,Bhingri,Rolpa,Thabang,Dhorpatan
PAR:Beni,Thak
KHS:Sinja,Jumla,Gamgadhi,Mugum,Humla,Limi,Kalikot,Dullu,Dailekh,Surkhet,Jajarkot,Tibrikot,Upper Dolpo,Tarap,Salyan,Rukum,Rukumkot,Purang,Bajura,Achham,Binayak
LO:Lo Manthang,Kagbeni,Nar
DOT:Doti,Bajhang,Saipal
JAU:Jaunpur,Azamgarh
DEL:Gorakhpur,Faizabad,Lucknow,Butwal,Lumbini,Kapilvastu,Parasi,Bettiah
BET:Bettiah`;
const O1814=`NEP:Gorkha,Liglig,Sirhanchowk,Barpak,Salyankot,Dhading,Kathmandu,Sankhu,Nuwakot,Belkot,Dhunche,Rasuwagadhi,Helambu,Patan,Kirtipur,Thankot,Palung,Bhaktapur,Banepa,Timal,Dolakha,Chautara,Listi,Makwanpur,Chisapani,Hariharpur,Sindhuli,Parsa,Bara,Simraungadh,Rautahat,Sarlahi,Mahottari,Janakpur,Dhanushadham,Chaudandi,Udayapur,Halesi,Siraha,Saptari,Okhaldhunga,Ramechhap,Solu,Khumbu,Bhojpur,Hatuwa,Majh Kirat,Khandbari,Chainpur,Hatiya,Vijayapur,Morang,Koshi,Jhapa,Dhankuta,Terhathum,Taplejung,Walungchung,Panchthar,Ilam,Tanahun,Upardang,Chitwan,Madi,Rishing,Ghiring,Dhor,Lamjung,Ghanpokhara,Manang,Nar,Nubri,Kaski,Siklis,Ghandruk,Bhirkot,Nuwakot Gandaki,Satahun,Garhun,Paiyun,Beni,Baglung,Kusma,Dhorpatan,Thak,Galkot,Gulmi,Musikot,Isma,Dhurkot,Argha,Khanchi,Palpa,Rampur,Butwal,Lumbini,Parasi,Nawalpur,Kapilvastu,Shivaraj,Jumla,Sinja,Gamgadhi,Mugum,Humla,Limi,Upper Dolpo,Tarap,Tibrikot,Kalikot,Dullu,Dailekh,Surkhet,Rukum,Rukumkot,Rolpa,Thabang,Pyuthan,Bhingri,Dang,Tulsipur,Deukhuri,Achham,Binayak,Bajura,Doti,Ajaymerukot,Baitadi,Darchula,Byans,Brahmadev,Dhangadhi,Tikapur,Banke,Bardiya,Rajapur,Almora,Champawat,Sor,Askot,Johar,Bageshwar,Garhwal,Chandpur,Joshimath,Tehri,Uttarkashi,Dehradun,Sirmur,Darjeeling
EIC:Rangpur,Dinajpur,Goalpara,Purnia,Supaul,Darbhanga,Muzaffarpur,Saran,Patna,Bettiah,Gorakhpur,Azamgarh,Jaunpur,Allahabad,Pilibhit,Bareilly,Moradabad,Kashipur,Meerut,Delhi,Agra,Kannauj
AWA:Faizabad,Balrampur,Bahraich,Khairabad,Palia,Lucknow`;
const R=(name,born,sk,tr,x={})=>({name,born,sk,tr,h:1,...x}); // sk: dip,mar,stw,int,lrn
export const SCENARIOS=[
{id:'1743',y:1743,m:4,name:'The Rise of Gorkha',np:'गोरखाको उदय',own:O1743,feat:['GOR','KTM','BHK','PAT','PAL','MAK','JUM','LIM'],
 d:'Nara Bhupal Shah is dead and his son Prithvi Narayan, twenty years old, has taken the throne of tiny Gorkha. Forty-six petty kingdoms squabble in the hills. In the Valley, three Malla kings spend Tibetan silver on temples and quarrel over festivals. Someone will unite these mountains.',
 vas:{KIR:'CHD',LIM:'VIJ',LO:'JUM',TBK:'JUM',RIS:'TAN',GHI:'TAN',BET:'BEN',AWA:'DEL'},ally:[['LAM','KAS'],['TAN','LAM'],['PAL','GUL'],['PAL','ARG'],['PAL','KHC'],['MAK','TAN'],['JUM','DOT']],
 rival:[['GOR','LAM'],['GOR','KTM'],['KTM','BHK'],['KTM','PAT'],['GOR','TAN'],['PAR','KAS'],['KUM','GAH'],['JUM','PAR'],['DOT','KUM']],tech:{hill:6,big:7,EIC:11},
 r:{GOR:{r:R('Prithvi Narayan Shah',1723,[15,18,14,14,11],['ambitious','brave','just']),heir:R('Mahoddam Kirti Shah',1726,[9,11,8,6,7],['brave'],{rel:'brother'}),sp:R('Narendra Rajya Laxmi',1728,[9,4,9,8,8],['calm']),c:[R('Kalu Pande',1713,[12,18,10,11,8],['strategist','brave'],{clan:'Pande',role:'kaji'}),R('Biraj Thapa',1708,[7,12,7,6,5],['content'],{clan:'Thapa',role:'senapati'}),R('Shivaram Singh Basnet',1715,[7,15,8,6,6],['brave','diligent'],{clan:'Basnet'}),R('Kulananda Dhakal',1705,[10,3,9,7,17],['pious','scholar'],{clan:'Dhakal',role:'rajguru'}),R('Chandraprabhavati',1702,[14,5,14,13,12],['calm','diligent'],{sex:'f',clan:'Shah',role:'vakil'}),R('Shur Pratap Shah',1728,[8,14,6,7,6],['brave'],{clan:'Shah'})]},
  KTM:{r:R('Jaya Prakash Malla',1706,[8,14,9,10,9],['brave','wrathful','hillborn']),heir:R('Jyoti Prakash Malla',1741,[5,5,5,5,5],[],{rel:'son'}),sp:R('Dayavati',1712,[8,3,8,16,8],['deceitful']),c:[R('Kashiram Thapa',1700,[7,13,8,9,5],['greedy'],{clan:'Thapa',role:'senapati'}),R('Jhagal Thakuri',1703,[8,9,9,14,7],['ambitious','deceitful'],{clan:'Thakuri',role:'kaji'})]},
  BHK:{r:R('Ranajit Malla',1702,[13,6,11,7,14],['poet','pious','content']),heir:R('Bir Narasimha Malla',1730,[9,8,8,6,9],['calm'],{rel:'son'})},PAT:{r:R('Vishnu Malla',1700,[9,6,8,8,13],['pious','lazy']),heir:R('Rajya Prakash Malla',1712,[9,8,8,6,11],['content'],{rel:'kin'}),c:[R('Kalidas Pradhan',1705,[9,8,11,17,8],['ambitious','deceitful'],{clan:'Pradhan',role:'kaji'})]},
  MAK:{r:R('Hemkarna Sen',1695,[9,9,10,7,8],['greedy']),heir:R('Digbandhan Sen',1725,[8,10,7,7,7],['craven'],{rel:'son'})},TAN:{r:R('Tribikram Sen',1705,[10,11,9,11,8],['deceitful'])},LAM:{r:R('Ripu Mardan Shah',1700,[9,12,9,8,8],['wrathful'])},PAL:{r:R('Gandharva Sen',1690,[13,9,12,10,10],['calm'])},JUM:{r:R('Surat Shah',1705,[10,11,10,9,10],['hillborn'])},SIK:{r:R('Phuntsog Namgyal II',1733,[7,5,7,5,8],['sickly'])},
  TIB:{r:R('Polhane Sonam Topgye',1689,[14,14,14,13,10],['strategist','calm'])},DEL:{r:R('Muhammad Shah',1702,[10,5,6,8,11],['lazy','poet'])},AWA:{r:R('Safdar Jang',1708,[13,13,13,13,9],['ambitious'])},BEN:{r:R('Alivardi Khan',1676,[13,16,15,13,9],['diligent','strategist'])},KUM:{r:R('Kalyan Chand',1698,[5,7,6,9,5],['cruel'])},GAH:{r:R('Pradip Shah',1712,[11,9,11,8,9],['just'])},ROH:{r:R('Ali Mohammed Khan',1706,[11,15,11,10,6],['ambitious','brave'])}}},
{id:'1559',y:1559,m:9,name:'The Race at Liglig',np:'लिगलिगको दौड',own:O1559,base:'1743',feat:['GOR','KTM','MAK','PAL','LAM','JUM','GHA','TAN'],
 d:'Each year at Liglig the swiftest runner is crowned king. This year Dravya Shah, younger son of Lamjung, has taken the hill and stormed Gorkha beside it. The empire of Mukunda Sen has just been divided among his heirs, and Akbar’s armies stir in the plains.',
 vas:{RIS:'TAN',GHI:'TAN',LO:'JUM'},ally:[['MAK','PAL'],['MAK','TAN'],['PAL','TAN'],['LAM','GOR']],rival:[['GOR','GHA'],['KTM','BHK'],['KTM','PAT'],['PAR','KAS'],['KUM','DOT'],['KUM','GAH']],tech:{hill:3,big:4},
 r:{GOR:{r:R('Dravya Shah',1520,[12,15,11,12,9],['ambitious','brave','hillborn']),heir:R('Purandar Shah',1545,[8,9,8,7,7],['calm'],{rel:'son'}),c:[R('Ganesh Pande',1515,[14,12,12,14,11],['strategist','honest'],{clan:'Pande',role:'kaji'}),R('Narayan Das Arjyal',1510,[11,3,10,9,16],['pious','scholar'],{clan:'Arjyal',role:'rajguru'}),R('Bhagirath Panta',1518,[12,8,11,10,10],['diligent'],{clan:'Panta',role:'vakil'}),R('Gangaram Rana Magar',1522,[7,14,6,8,5],['brave'],{clan:'Rana',role:'senapati'}),R('Keshav Bohara',1517,[8,9,12,8,8],['diligent'],{clan:'Bohara',role:'khajanchi'})]},
  KTM:{r:R('Narendra Malla',1520,[9,8,10,8,10],['calm']),heir:R('Mahendra Malla',1540,[14,8,15,9,12],['coinmaster','just'],{rel:'son'})},BHK:{r:R('Vishva Malla',1510,[10,8,10,8,12],['architect'])},PAT:{r:R('Vishnu Simha',1505,[9,9,9,11,8],['ambitious'])},MAK:{r:R('Lohang Sen',1515,[11,16,11,11,7],['ambitious','strategist'])},LAM:{r:R('Narahari Shah',1512,[8,13,9,9,7],['wrathful'])},DEL:{r:R('Akbar',1542,[17,17,15,13,12],['genius','just'])},KUM:{r:R('Balo Kalyan Chand',1515,[10,12,11,9,8],['ambitious'])},GAH:{r:R('Balabhadra Shah',1520,[10,12,9,8,8],['brave'])},BEN:{r:R('Bahadur Shah',1530,[9,12,9,9,6],['brave'])}}},
{id:'1482',y:1482,m:3,name:'The Divided Valley',np:'विभाजित उपत्यका',own:O1482,base:'1559',feat:['KTM','BHK','PAT','BNP','JUM','TIR','PAL','LO'],
 d:'Yaksha Malla, last king of the united Valley, is dead. His sons mean to rule together, but Ratna Malla already eyes Kantipur. To the west the Khasa empire has shattered into rival houses; to the south the poets of Mithila sing under a failing dynasty.',
 vas:{},ally:[['BHK','BNP'],['PAL','TAN'],['KAS','LAM']],rival:[['KTM','BHK'],['KTM','PAT'],['KTM','BNP'],['JUM','DOT'],['TIR','BEN'],['JUM','LO']],tech:{hill:1,big:2},
 r:{KTM:{r:R('Ratna Malla',1455,[11,13,12,16,8],['ambitious','deceitful'])},BHK:{r:R('Raya Malla',1450,[11,8,10,7,11],['just'])},BNP:{r:R('Rama Malla',1452,[9,9,10,8,8],['content'])},TIR:{r:R('Bhairava Simha',1435,[11,11,11,8,15],['scholar','pious'])},DEL:{r:R('Bahlul Lodi',1420,[13,15,11,11,7],['brave'])},LO:{r:R('Tashi Gon',1450,[11,8,10,8,13],['pious'])},LAM:{r:R('Yasho Brahma Shah',1455,[12,13,11,9,9],['ambitious'],{})},BEN:{r:R('Jalaluddin Fateh Shah',1445,[11,11,11,8,12],['scholar'])}}},
{id:'1382',y:1382,m:9,name:'Twilight of the Khasa Empire',np:'खस साम्राज्यको सन्ध्या',own:O1382,base:'1482',feat:['NPM','KHS','TIR','MGR','GHA','DOT','LIM','LO'],
 d:'From Sinja the Khasa Malla emperors once ruled from Garhwal to the salt lakes of Tibet. Now governors call themselves kings. In the Valley a commoner-born strongman, Jayasthiti Malla, has married the Bhaktapur heiress Rajalladevi and is writing law for every caste and craft.',
 vas:{PAR:'KHS',DOT:'KHS',LO:'KHS'},ally:[['NPM','DOL']],rival:[['NPM','TIR'],['KHS','DOT'],['MGR','GHA'],['BEN','DEL'],['JAU','DEL']],tech:{hill:0,big:1},
 r:{NPM:{r:R('Jayasthiti Malla',1340,[14,12,17,14,15],['ambitious','just','scholar']),sp:R('Rajalladevi',1347,[12,3,11,10,11],['calm']),heir:R('Jayadharma Malla',1367,[9,8,9,7,9],['calm'],{rel:'son'}),c:[R('Jayata Mulami',1345,[8,13,9,10,6],['brave'],{clan:'Mulami',role:'senapati'})]},KHS:{r:R('Abhaya Malla',1340,[9,10,8,8,10],['content']),heir:R('Medini Varma',1365,[9,11,8,10,7],['ambitious'],{rel:'kin'})},DOT:{r:R('Nagi Malla',1345,[9,14,9,10,6],['ambitious'])},DEL:{r:R('Firuz Shah Tughlaq',1309,[11,8,14,8,13],['pious','architect'])},BEN:{r:R('Sikandar Shah',1330,[12,13,12,9,11],['architect'])}}},
{id:'1814',y:1814,m:10,name:'Lion of the Hills',np:'नालापानीको युद्ध',own:O1814,base:'1743',feat:['NEP','EIC','SIK','JAJ','SAL','BJG','LO','AWA'],
 d:'The Gorkhali flag flies from the Sutlej to the Tista. Bhimsen Thapa governs for a boy king, and the Company’s demand for Butwal and Syuraj has been answered with blood. At Nalapani, Balabhadra Kunwar waits with six hundred men for an army of thousands.',
 vas:{LO:'NEP',BJG:'NEP',SAL:'NEP',JAJ:'NEP',AWA:'EIC',COO:'EIC'},ally:[['EIC','SIK']],rival:[['NEP','EIC'],['NEP','SIK']],war:['EIC','NEP','restore'],tech:{hill:12,big:12,EIC:15,NEP:13},
 r:{NEP:{r:R('Girvan Yuddha Bikram Shah',1797,[8,6,7,5,11],['calm','sickly']),heir:R('Rajendra Bikram Shah',1813,[6,4,5,8,8],[],{rel:'son'}),sp:R('Siddhi Laxmi',1798,[8,2,7,7,8],['pious']),c:[R('Bhimsen Thapa',1775,[14,14,17,18,11],['ambitious','diligent','architect'],{clan:'Thapa',role:'kaji'}),R('Amar Singh Thapa',1751,[12,18,10,9,10],['strategist','brave','honest'],{clan:'Thapa',role:'senapati'}),R('Balabhadra Kunwar',1789,[7,17,6,5,5],['brave'],{clan:'Kunwar'}),R('Bhakti Thapa',1741,[8,17,7,6,8],['brave','honest'],{clan:'Thapa'}),R('Ranjor Thapa',1780,[7,14,8,7,6],['brave'],{clan:'Thapa'}),R('Lalita Tripurasundari',1794,[13,3,13,13,14],['poet','calm'],{sex:'f',clan:'Shah',role:'vakil'}),R('Ranganath Paudyal',1773,[12,3,11,12,18],['scholar','pious'],{clan:'Paudyal',role:'rajguru'}),R('Hasti Dal Shah',1772,[8,14,8,6,6],['diligent'],{clan:'Shah'})]},
  EIC:{r:R('Lord Moira (Hastings)',1754,[13,13,13,11,10],['ambitious','diligent']),c:[R('David Ochterlony',1758,[13,18,10,11,8],['strategist'],{clan:'Ochterlony',role:'senapati'}),R('Rollo Gillespie',1766,[5,14,5,5,5],['brave','wrathful'],{clan:'Gillespie'})]},SIK:{r:R('Tsugphud Namgyal',1785,[11,7,9,9,10],['calm'])},AWA:{r:R('Ghazi-ud-Din Haidar',1769,[9,5,8,7,14],['scholar'])}}}
];
