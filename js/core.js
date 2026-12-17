"use strict";
const FACTS=[
{en:"The dugong (Dugong dugon) is the only strictly marine herbivorous mammal — it grazes almost entirely on seagrass.",bn:"ডুগং (Dugong dugon) একমাত্র সম্পূর্ণ সামুদ্রিক তৃণভোজী স্তন্যপায়ী — প্রায় পুরোপুরি সিগ্রাস (সামুদ্রিক ঘাস) খায়।",src:"IUCN Red List assessment 2015 (amended 2019)"},
{en:"Globally the dugong is listed Vulnerable, with a decreasing population trend.",bn:"বিশ্বব্যাপী ডুগং Vulnerable (বিপন্নপ্রায়) তালিকাভুক্ত, সংখ্যা কমছে।",src:"IUCN Red List, assessed 12 July 2015"},
{en:"Honest Bangladesh status: IUCN lists Bangladesh as 'Presence Uncertain & Origin Uncertain' — sparse reports exist, but no systematic survey has confirmed a resident population.",bn:"বাংলাদেশের সৎ অবস্থা: IUCN-এ বাংলাদেশ 'Presence Uncertain' — ছড়ানো খবর আছে, কিন্তু নিয়মিত জরিপে স্থায়ী জনসংখ্যা নিশ্চিত হয়নি।",src:"IUCN Red List country occurrence; CMS Dugong MoU global assessment"},
{en:"Adults are usually about 2.4–3 m long and 230–400 kg, with a downturned snout for cropping seagrass and a notched, dolphin-like tail fluke.",bn:"প্রাপ্তবয়স্ক সাধারণত ২.৪–৩ মি লম্বা ও ২৩০–৪০০ কেজি; সিগ্রাস কাটতে নিচমুখী মুখ, লেজ ডলফিনের মতো খাঁজকাটা।",src:"MarineBio / Animal Diversity Web summaries"},
{en:"A dugong can eat up to about 30 kg of seagrass a day, often uprooting whole plants and leaving feeding trails.",bn:"একটি ডুগং দিনে প্রায় ৩০ কেজি পর্যন্ত সিগ্রাস খেতে পারে, গাছ উপড়ে খেয়ে খাওয়ার পথ রেখে যায়।",src:"Australian Museum via dugong fact summaries"},
{en:"Breeding is very slow: one calf after about 13–15 months, then a wait of roughly 2.5–7 years before the next calf. Lifespan can reach about 70 years.",bn:"প্রজনন খুব ধীর: প্রায় ১৩–১৫ মাসে একটি বাচ্চা, তারপর পরের বাচ্চার জন্য প্রায় ২.৫–৭ বছর অপেক্ষা। আয়ু প্রায় ৭০ বছর পর্যন্ত।",src:"MarineBio; tusk growth-layer ageing studies"},
{en:"Bangladesh's coast is about 710 km, from the Sundarbans to Saint Martin's Island — shallow seagrass habitat is the key thing a dugong would need here.",bn:"বাংলাদেশের উপকূল প্রায় ৭১০ কিমি, সুন্দরবন থেকে সেন্টমার্টিন — ডুগংয়ের জন্য দরকার অগভীর সিগ্রাস আবাস।",src:"Bangladesh dugong country report, Forest Department (2011)"}];
const EVIDENCE=[
{id:"iucn-bd",title:"IUCN country listing: Bangladesh",bn:"IUCN তালিকা: বাংলাদেশ",kind:"assessment",note:"'Presence Uncertain & Origin Uncertain' in the global assessment — not confirmed resident, not proven absent."},
{id:"cms-bd",title:"CMS global assessment: possibly resident",bn:"CMS মূল্যায়ন: হয়তো স্থায়ী",kind:"assessment",note:"Bangladesh is grouped with states that possibly support resident dugongs, but further investigation is required."},
{id:"sparse-reports",title:"Sparse reports in Bangladesh waters",bn:"বাংলাদেশের জলে ছড়ানো খবর",kind:"report",note:"The 2011 Forest Department country report notes reports of dugongs in sparse numbers, with no systematic research to verify status."},
{id:"no-survey",title:"No systematic survey yet",bn:"এখনো নিয়মিত জরিপ হয়নি",kind:"gap",note:"Current status and distribution in Bangladesh are unknown because no systematic study has been done (2011 country report)."},
{id:"seagrass-stmartin",title:"Seagrass recorded at Saint Martin's",bn:"সেন্টমার্টিনে সিগ্রাস নথিভুক্ত",kind:"habitat",note:"Halophila decipiens and Halodule uninervis were reported from Saint Martin's Island (Islam & Aziz, 1980, via 2011 report)."},
{id:"seagrass-five",title:"Five seagrasses reported nationally",bn:"দেশে পাঁচ ধরনের সিগ্রাসের খবর",kind:"habitat",note:"Five seagrass types were reported from coastal and estuarine areas (Kamal & Khan, 2009, via 2011 report); bed mapping is lacking."},
{id:"andaman-neighbour",title:"Confirmed neighbours: Andaman & Nicobar",bn:"নিশ্চিত প্রতিবেশী: আন্দামান ও নিকোবর",kind:"neighbour",note:"Dugongs are confirmed in the Andaman and Nicobar archipelagos in the Bay of Bengal — the nearest confirmed Bay of Bengal population."},
{id:"india-srilanka",title:"South Asia: India & Sri Lanka",bn:"দক্ষিণ এশিয়া: ভারত ও শ্রীলঙ্কা",kind:"neighbour",note:"Confirmed South Asian range includes the Gulf of Kutch and Tamil Nadu–Sri Lanka waters (CMS assessment)."}];
const SEAGRASS=[
{id:"halophila-decipiens",name:"Halophila decipiens",bn:"হ্যালোফিলা ডেসিপিয়েন্স",place:"Saint Martin's Island",note:"Reported from Saint Martin's (Islam & Aziz 1980). Halophila is a preferred dugong food genus."},
{id:"halophila-beccarii",name:"Halophila beccarii",bn:"হ্যালোফিলা বেকারি",place:"Coastal / estuarine Bangladesh",note:"One of five seagrasses reported nationally (Kamal & Khan 2009)."},
{id:"halodule-uninervis",name:"Halodule uninervis",bn:"হ্যালোডিউল ইউনিনার্ভিস",place:"Saint Martin's Island",note:"Reported from Saint Martin's (Islam & Aziz 1980). Halodule is a preferred dugong food genus."},
{id:"halodule-pinifolia",name:"Halodule pinifolia",bn:"হ্যালোডিউল পিনিফোলিয়া",place:"Coastal / estuarine Bangladesh",note:"One of five seagrasses reported nationally (Kamal & Khan 2009)."},
{id:"ruppia-maritima",name:"Ruppia maritima",bn:"রুপিয়া ম্যারিটিমা",place:"Coastal / estuarine Bangladesh",note:"One of five seagrasses reported nationally (Kamal & Khan 2009); often in brackish water."}];
const CLUES=[
{q:"Notched tail fluke like a dolphin, downturned snout, grazing seagrass",a:"dugong"},
{q:"Rounded paddle-shaped tail, lives in rivers and estuaries (Americas/Africa)",a:"manatee"},
{q:"Pointed beak, dorsal fin, fast and acrobatic, eats fish",a:"dolphin"},
{q:"Small, blunt head, triangular dorsal fin, shy, eats fish",a:"porpoise"},
{q:"Male with short tusks (upper incisors), no dorsal fin, slow grazer",a:"dugong"},
{q:"Huge mouth, filter-feeds plankton, spotted pattern",a:"whale-shark"}];
const ANIMALS=[{id:"dugong",name:"Dugong"},{id:"manatee",name:"Manatee"},{id:"dolphin",name:"Dolphin"},{id:"porpoise",name:"Porpoise"},{id:"whale-shark",name:"Whale shark"}];
const QUIZ=[
{q:"A dugong eats mainly…",o:["Fish","Seagrass","Plankton"],a:1},
{q:"IUCN global status of the dugong is…",o:["Least Concern","Vulnerable","Extinct"],a:1},
{q:"For Bangladesh, IUCN says dugong presence is…",o:["Confirmed resident","Uncertain","Proven absent"],a:1},
{q:"A dugong's tail is…",o:["Rounded paddle","Notched fluke","Forked like a fish"],a:1},
{q:"How long is a dugong pregnancy?",o:["About 2 months","About 13–15 months","About 5 years"],a:1},
{q:"Which seagrass was reported at Saint Martin's?",o:["Halophila decipiens","Posidonia oceanica","Zostera marina"],a:0},
{q:"Nearest confirmed Bay of Bengal dugongs are in…",o:["Andaman & Nicobar","Maldives","Pakistan"],a:0},
{q:"A dugong can live about…",o:["5 years","20 years","70 years"],a:2}];
function searchEvidence(q,kind){q=(q||"").toLowerCase();return EVIDENCE.filter(e=>(!kind||kind==="all"||e.kind===kind)&&(!q||e.title.toLowerCase().includes(q)||e.note.toLowerCase().includes(q)||e.bn.includes(q)));}
function searchSeagrass(q){q=(q||"").toLowerCase();return SEAGRASS.filter(s=>!q||s.name.toLowerCase().includes(q)||s.place.toLowerCase().includes(q)||s.bn.includes(q));}
function seagrassNeed(animals,days){const a=+animals,d=+days;if(!Number.isInteger(a)||a<1||a>1000)return{error:"Animals must be a whole number 1–1000."};if(!Number.isInteger(d)||d<1||d>365)return{error:"Days must be a whole number 1–365."};return{kg:a*d*30,note:"Upper estimate only: up to ~30 kg per dugong per day. Real intake varies with meadow quality."};}
function validateLog(e){const errs=[];if(!e||!e.date||!/^\d{4}-\d{2}-\d{2}$/.test(e.date))errs.push("date YYYY-MM-DD required");if(!e||!e.place||e.place.trim().length<2)errs.push("place required");if(e&&e.count!==undefined&&e.count!==''&&(!Number.isInteger(+e.count)||+e.count<1||+e.count>100))errs.push("count must be 1-100");return errs;}
function scoreQuiz(ans){let s=0;QUIZ.forEach((q,i)=>{if(ans[i]===q.a)s++;});return s;}
if(typeof module!=="undefined")module.exports={FACTS,EVIDENCE,SEAGRASS,CLUES,ANIMALS,QUIZ,searchEvidence,searchSeagrass,seagrassNeed,validateLog,scoreQuiz};
