const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const lessons = [
 {id:1,title:"Hello, Japanese!",category:"beginner",symbol:"あ",desc:"Learn greetings and polite expressions.",intro:"Japanese greetings change depending on the time of day and the situation.",cards:[["こんにちは","konnichiwa","नमस्कार / शुभ दिउँसो"],["おはようございます","ohayou gozaimasu","शुभ प्रभात (विनम्र)"],["こんばんは","konbanwa","शुभ साँझ"],["ありがとう","arigatou","धन्यवाद"],["さようなら","sayounara","बिदा"]],quiz:[["What does ありがとう mean?",["Hello","Thank you","Good night"],1],["Which is a polite morning greeting?",["おはようございます","こんばんは","さようなら"],0]]},
 {id:2,title:"Meet and introduce yourself",category:"beginner",symbol:"私",desc:"Say your name and introduce yourself.",intro:"Use these simple phrases to introduce yourself politely.",cards:[["はじめまして","hajimemashite","पहिलो भेटमा भनिने अभिवादन"],["私","watashi","म"],["名前","namae","नाम"],["私の名前は…です","watashi no namae wa… desu","मेरो नाम … हो"],["よろしくお願いします","yoroshiku onegaishimasu","भेटेर खुशी लाग्यो / सहयोगको अपेक्षा"]],quiz:[["私 means…",["You","I / me","Teacher"],1],["名前 means…",["Name","School","Food"],0]]},
 {id:3,title:"Numbers 1–10",category:"vocabulary",symbol:"一",desc:"Count from one to ten in Japanese.",intro:"Japanese numbers are useful for counting, shopping and telling time.",cards:[["一","ichi","एक"],["二","ni","दुई"],["三","san","तीन"],["四","yon / shi","चार"],["五","go","पाँच"],["六","roku","छ"],["七","nana / shichi","सात"],["八","hachi","आठ"],["九","kyuu / ku","नौ"],["十","juu","दश"]],quiz:[["How do you say 3?",["ni","san","go"],1],["十 means…",["Seven","Ten","One"],1]]},
 {id:4,title:"Hiragana vowels",category:"beginner",symbol:"あ",desc:"Meet the five basic Japanese vowel sounds.",intro:"Hiragana is one of the main Japanese writing systems. Start with these five sounds.",cards:[["あ","a","अ"],["い","i","इ"],["う","u","उ"],["え","e","ए"],["お","o","ओ"]],quiz:[["Which character sounds like 'a'?",["あ","い","お"],0],["Which character sounds like 'u'?",["え","う","あ"],1]]},
 {id:5,title:"Everyday things",category:"vocabulary",symbol:"水",desc:"Learn useful words for daily life.",intro:"These words appear in everyday conversations.",cards:[["水","mizu","पानी"],["本","hon","किताब"],["学校","gakkou","विद्यालय"],["友達","tomodachi","साथी"],["家","ie","घर"]],quiz:[["水 means…",["Book","Water","Friend"],1],["本 means…",["Book","Home","School"],0]]},
 {id:6,title:"Particles は and の",category:"grammar",symbol:"は",desc:"Build simple Japanese sentences.",intro:"Particles show how words connect. は marks a topic; の often shows possession or connection.",cards:[["私は学生です","watashi wa gakusei desu","म विद्यार्थी हुँ"],["私の本","watashi no hon","मेरो किताब"],["は","wa","विषय (topic) जनाउने particle"],["の","no","सम्बन्ध / स्वामित्व जनाउने particle"]],quiz:[["私の本 means…",["Your school","My book","My friend"],1],["In 私は学生です, は is read…",["ha","wa","no"],1]]},
 {id:7,title:"Food and ordering",category:"vocabulary",symbol:"食",desc:"Order a simple meal politely.",intro:"Practise useful phrases for a café or restaurant.",cards:[["水をください","mizu o kudasai","पानी दिनुहोस्"],["メニュー","menyuu","मेनु"],["おいしい","oishii","स्वादिष्ट"],["これをください","kore o kudasai","यो दिनुहोस्"],["いくらですか","ikura desu ka","कति पर्छ?"]],quiz:[["おいしい means…",["Delicious","Expensive","Goodbye"],0],["How do you politely ask for water?",["水をください","水です","水の"],0]]},
 {id:8,title:"Days and time",category:"vocabulary",symbol:"日",desc:"Talk about days and simple time expressions.",intro:"Learn words for today, tomorrow and the days of the week.",cards:[["今日","kyou","आज"],["明日","ashita","भोलि"],["昨日","kinou","हिजो"],["月曜日","getsuyoubi","सोमबार"],["日曜日","nichiyoubi","आइतबार"]],quiz:[["明日 means…",["Yesterday","Today","Tomorrow"],2],["今日 means…",["Today","Sunday","Morning"],0]]},
 {id:9,title:"Useful verbs",category:"grammar",symbol:"行",desc:"Learn common verbs and polite forms.",intro:"Many everyday Japanese verbs end in ます in polite present/future forms.",cards:[["食べます","tabemasu","खान्छु / खानुहुन्छ"],["飲みます","nomimasu","पिउँछु / पिउनुहुन्छ"],["行きます","ikimasu","जान्छु / जानुहुन्छ"],["見ます","mimasu","हेर्छु / हेर्नुहुन्छ"],["聞きます","kikimasu","सुन्छु / सोध्छु"]],quiz:[["行きます means…",["Go","Eat","See"],0],["飲みます means…",["Read","Drink","Write"],1]]},
 {id:10,title:"Your first review",category:"beginner",symbol:"★",desc:"Review greetings, words and simple grammar.",intro:"A quick review to celebrate what you have learned.",cards:[["こんにちは","konnichiwa","नमस्कार"],["学生","gakusei","विद्यार्थी"],["水","mizu","पानी"],["ありがとう","arigatou","धन्यवाद"],["私は学生です","watashi wa gakusei desu","म विद्यार्थी हुँ"]],quiz:[["学生 means…",["Student","Teacher","Friend"],0],["ありがとう means…",["Good morning","Thank you","See you"],1]]}
];

const words = [
["こんにちは","konnichiwa","नमस्कार"],["おはようございます","ohayou gozaimasu","शुभ प्रभात"],["こんばんは","konbanwa","शुभ साँझ"],["ありがとう","arigatou","धन्यवाद"],["すみません","sumimasen","माफ गर्नुहोस्"],["はい","hai","हो"],["いいえ","iie","होइन"],["お願いします","onegaishimasu","कृपया"],["さようなら","sayounara","बिदा"],["元気","genki","सन्चै / स्वस्थ"],
["私","watashi","म"],["あなた","anata","तपाईं"],["名前","namae","नाम"],["学生","gakusei","विद्यार्थी"],["先生","sensei","शिक्षक"],["友達","tomodachi","साथी"],["家族","kazoku","परिवार"],["人","hito","मानिस"],["子供","kodomo","बालबालिका"],["日本","nihon","जापान"],
["水","mizu","पानी"],["お茶","ocha","चिया"],["ご飯","gohan","भात / खाना"],["パン","pan","पाउरोटी"],["魚","sakana","माछा"],["肉","niku","मासु"],["野菜","yasai","तरकारी"],["果物","kudamono","फलफूल"],["りんご","ringo","स्याउ"],["牛乳","gyuunyuu","दूध"],
["本","hon","किताब"],["学校","gakkou","विद्यालय"],["家","ie","घर"],["駅","eki","रेल स्टेशन"],["車","kuruma","गाडी"],["電車","densha","रेल"],["店","mise","पसल"],["病院","byouin","अस्पताल"],["会社","kaisha","कम्पनी"],["部屋","heya","कोठा"],
["今日","kyou","आज"],["明日","ashita","भोलि"],["昨日","kinou","हिजो"],["朝","asa","बिहान"],["昼","hiru","दिउँसो"],["夜","yoru","रात"],["今","ima","अहिले"],["時間","jikan","समय"],["毎日","mainichi","हरेक दिन"],["週末","shuumatsu","सप्ताहन्त"],
["大きい","ookii","ठूलो"],["小さい","chiisai","सानो"],["新しい","atarashii","नयाँ"],["古い","furui","पुरानो"],["高い","takai","महँगो / अग्लो"],["安い","yasui","सस्तो"],["暑い","atsui","गर्मी"],["寒い","samui","चिसो"],["楽しい","tanoshii","रमाइलो"],["難しい","muzukashii","गाह्रो"],
["食べる","taberu","खानु"],["飲む","nomu","पिउनु"],["見る","miru","हेर्नु"],["聞く","kiku","सुन्नु / सोध्नु"],["読む","yomu","पढ्नु"],["書く","kaku","लेख्नु"],["話す","hanasu","बोल्नु"],["行く","iku","जानु"],["来る","kuru","आउनु"],["買う","kau","किन्नु"],
["一","ichi","एक"],["二","ni","दुई"],["三","san","तीन"],["四","yon","चार"],["五","go","पाँच"],["六","roku","छ"],["七","nana","सात"],["八","hachi","आठ"],["九","kyuu","नौ"],["十","juu","दश"],
["山","yama","पहाड"],["川","kawa","नदी"],["海","umi","समुद्र"],["空","sora","आकाश"],["雨","ame","वर्षा"],["雪","yuki","हिउँ"],["花","hana","फूल"],["木","ki","रुख"],["猫","neko","बिरालो"],["犬","inu","कुकुर"],
["目","me","आँखा"],["耳","mimi","कान"],["口","kuchi","मुख"],["手","te","हात"],["足","ashi","खुट्टा"],["頭","atama","टाउको"],["百","hyaku","एक सय"],["千","sen","एक हजार"],["円","en","येन"],["少し","sukoshi","अलिकति"]

].map(([jp,romaji,meaning])=>({jp,romaji,meaning,english:"",level:"N5",topic:"Daily life"}));

// Curated starter vocabulary packs. Meanings are concise study glosses; context can change translations.
const extraWords = [
// N5
["あります","arimasu","छ / रहेको छ","there is (inanimate)","N5","Daily life"],["います","imasu","छन् / रहेको छ (जीवित)","there is (living)","N5","Daily life"],["行きます","ikimasu","जानुहुन्छ","to go","N5","Travel"],["帰ります","kaerimasu","फर्कनु","to return home","N5","Travel"],["休みます","yasumimasu","आराम गर्नु / बिदा लिनु","to rest","N5","Daily life"],["勉強","benkyou","अध्ययन","study","N5","School & work"],["仕事","shigoto","काम","work / job","N5","School & work"],["会社員","kaishain","कम्पनी कर्मचारी","company employee","N5","School & work"],["先生","sensei","शिक्षक","teacher","N5","People"],["学生","gakusei","विद्यार्थी","student","N5","People"],["駅","eki","रेलवे स्टेशन","station","N5","Travel"],["右","migi","दायाँ","right","N5","Daily life"],["左","hidari","बायाँ","left","N5","Daily life"],["前","mae","अगाडि / पहिले","front / before","N5","Daily life"],["後ろ","ushiro","पछाडि","behind","N5","Daily life"],["上","ue","माथि","above","N5","Daily life"],["下","shita","तल","below","N5","Daily life"],["好き","suki","मन पर्ने","liked / favorite","N5","Feelings"],["嫌い","kirai","मन नपर्ने","disliked","N5","Feelings"],["忙しい","isogashii","व्यस्त","busy","N5","Daily life"],
// N4
["経験","keiken","अनुभव","experience","N4","Daily life"],["必要","hitsuyou","आवश्यकता / आवश्यक","necessary","N4","Abstract"],["予定","yotei","योजना / तालिका","plan / schedule","N4","Daily life"],["準備","junbi","तयारी","preparation","N4","Daily life"],["説明","setsumei","व्याख्या","explanation","N4","School & work"],["連絡","renraku","सम्पर्क / खबर","contact","N4","Society"],["約束","yakusoku","वाचा / भेट्ने सहमति","promise / appointment","N4","People"],["心配","shinpai","चिन्ता","worry","N4","Feelings"],["安心","anshin","ढुक्क / राहत","relief","N4","Feelings"],["運転","unten","सवारी चलाउने काम","driving","N4","Travel"],["旅行","ryokou","यात्रा","travel","N4","Travel"],["予約","yoyaku","आरक्षण / बुकिङ","reservation","N4","Travel"],["故障","koshou","बिग्रिनु / खराबी","breakdown","N4","Daily life"],["届ける","todokeru","पुर्‍याउनु","to deliver","N4","Daily life"],["比べる","kuraberu","तुलना गर्नु","to compare","N4","Abstract"],["決める","kimeru","निर्णय गर्नु","to decide","N4","Abstract"],["続ける","tsuzukeru","जारी राख्नु","to continue","N4","Daily life"],["間に合う","maniau","समयमै पुग्नु","to be on time","N4","Daily life"],["特別","tokubetsu","विशेष","special","N4","Abstract"],["残念","zannen","दुर्भाग्यपूर्ण / खेदजनक","regrettable","N4","Feelings"],["便利","benri","सुविधाजनक","convenient","N4","Daily life"],["不便","fuben","असुविधाजनक","inconvenient","N4","Daily life"],["安全","anzen","सुरक्षित","safety / safe","N4","Daily life"],["危険","kiken","खतरा","danger","N4","Daily life"],["場合","baai","अवस्था / परिस्थिति","case / situation","N4","Abstract"],
// N3
["影響","eikyou","प्रभाव","influence","N3","Society"],["状況","joukyou","अवस्था / परिस्थिति","situation","N3","Abstract"],["原因","genin","कारण","cause","N3","Abstract"],["結果","kekka","परिणाम","result","N3","Abstract"],["目的","mokuteki","उद्देश्य","purpose","N3","Abstract"],["関係","kankei","सम्बन्ध","relationship","N3","People"],["社会","shakai","समाज","society","N3","Society"],["文化","bunka","संस्कृति","culture","N3","Society"],["環境","kankyou","वातावरण","environment","N3","Nature"],["自然","shizen","प्रकृति","nature","N3","Nature"],["意見","iken","विचार / राय","opinion","N3","Society"],["賛成","sansei","सहमति","agreement","N3","Society"],["反対","hantai","विरोध","opposition","N3","Society"],["確認","kakunin","पुष्टि","confirmation","N3","School & work"],["比較","hikaku","तुलना","comparison","N3","Abstract"],["増加","zouka","वृद्धि","increase","N3","Abstract"],["減少","genshou","कमी","decrease","N3","Abstract"],["失敗","shippai","असफलता","failure","N3","Feelings"],["成功","seikou","सफलता","success","N3","Feelings"],["機会","kikai","अवसर","opportunity","N3","Abstract"],
// N2
["責任","sekinin","जिम्मेवारी","responsibility","N2","Society"],["制度","seido","प्रणाली","system","N2","Society"],["傾向","keikou","प्रवृत्ति","tendency","N2","Abstract"],["課題","kadai","कार्य / चुनौती","task / issue","N2","School & work"],["対策","taisaku","उपाय / प्रतिकार","countermeasure","N2","Abstract"],["効果","kouka","प्रभावकारिता","effect","N2","Abstract"],["評価","hyouka","मूल्याङ्कन","evaluation","N2","School & work"],["判断","handan","निर्णय / आकलन","judgment","N2","Abstract"],["主張","shuchou","दाबी / धारणा","claim / assertion","N2","Society"],["批判","hihan","आलोचना","criticism","N2","Society"],["提案","teian","प्रस्ताव","proposal","N2","School & work"],["実施","jisshi","कार्यान्वयन","implementation","N2","School & work"],["維持","iji","कायम राख्नु","maintenance","N2","Abstract"],["解決","kaiketsu","समाधान","solution","N2","Abstract"],["資源","shigen","स्रोत / साधन","resources","N2","Nature"],["経済","keizai","अर्थतन्त्र","economy","N2","Society"],["雇用","koyou","रोजगारी","employment","N2","Business"],["技術","gijutsu","प्रविधि / सीप","technology / skill","N2","School & work"],["傾向","keikou","प्रवृत्ति","trend","N2","Abstract"],
// N1
["曖昧","aimai","अस्पष्ट / दोधार","ambiguous","N1","Abstract"],["顕著","kencho","स्पष्ट रूपमा देखिने","remarkable","N1","Abstract"],["促進","sokushin","प्रवर्द्धन","promotion","N1","Business"],["妥協","dakyou","सम्झौता / झुकाव","compromise","N1","People"],["懸念","kenen","चिन्ता / आशङ्का","concern","N1","Feelings"],["見解","kenkai","दृष्टिकोण","viewpoint","N1","Society"],["概念","gainen","अवधारणा","concept","N1","Abstract"],["矛盾","mujun","विरोधाभास","contradiction","N1","Abstract"],["根拠","konkyo","आधार / प्रमाण","basis / evidence","N1","Abstract"],["趣旨","shushi","मुख्य आशय","gist / purpose","N1","Abstract"],["措置","sochi","कदम / व्यवस्था","measure","N1","Society"],["遂行","suikou","सम्पादन / पूरा गर्नु","execution","N1","Business"],["把握"," haaku","बुझाइ / पकड","grasp / understanding","N1","Abstract"],["介入","kainyuu","हस्तक्षेप","intervention","N1","Society"],["排除","haijo","हटाउनु / बहिष्कार","exclusion","N1","Society"],["緩和","kanwa","न्यूनीकरण / सहज बनाउनु","easing / mitigation","N1","Society"],["徹底","tettei","पूर्ण / कठोर रूपमा","thoroughness","N1","Abstract"],["遂げる","togeru","पूरा गर्नु / हासिल गर्नु","to accomplish","N1","Abstract"],["携わる","tazusawaru","संलग्न हुनु","to be involved in","N1","Business"],["著しい","ichijirushii","उल्लेखनीय","remarkable / significant","N1","Abstract"]
].map(([jp,romaji,meaning,english,level,topic])=>({jp,romaji:romaji.trim(),meaning,english,level,topic}));

const seenWords = new Set(words.map(w=>w.jp));
for (const word of extraWords) if (!seenWords.has(word.jp)) { words.push(word); seenWords.add(word.jp); }
const englishGloss = {"こんにちは":"hello","おはようございます":"good morning","こんばんは":"good evening","ありがとう":"thank you","すみません":"excuse me / sorry","はい":"yes","いいえ":"no","お願いします":"please","さようなら":"goodbye","元気":"well / healthy","私":"I / me","あなた":"you","名前":"name","学生":"student","先生":"teacher","友達":"friend","家族":"family","人":"person","子供":"child","日本":"Japan","水":"water","お茶":"tea","ご飯":"rice / meal","パン":"bread","魚":"fish","肉":"meat","野菜":"vegetables","果物":"fruit","りんご":"apple","牛乳":"milk","本":"book","学校":"school","家":"house / home","駅":"station","車":"car","電車":"train","店":"shop","病院":"hospital","会社":"company","部屋":"room","今日":"today","明日":"tomorrow","昨日":"yesterday","朝":"morning","昼":"noon / daytime","夜":"night","今":"now","時間":"time","毎日":"every day","週末":"weekend","大きい":"big","小さい":"small","新しい":"new","古い":"old","高い":"expensive / tall","安い":"cheap","暑い":"hot weather","寒い":"cold weather","楽しい":"fun","難しい":"difficult","食べる":"to eat","飲む":"to drink","見る":"to see","聞く":"to hear / ask","読む":"to read","書く":"to write","話す":"to speak","行く":"to go","来る":"to come","買う":"to buy","山":"mountain","川":"river","海":"sea","空":"sky","雨":"rain","雪":"snow","花":"flower","木":"tree","猫":"cat","犬":"dog","目":"eye","耳":"ear","口":"mouth","手":"hand","足":"foot / leg","頭":"head","百":"hundred","千":"thousand","円":"yen","少し":"a little"};
for (const w of words) if (!w.english) w.english=englishGloss[w.jp]||"Japanese vocabulary";


const paths = [
 {level:"N5",name:"Beginner foundations",xp:0,desc:"Basic grammar, greetings, kana, everyday vocabulary and simple sentences.",topics:["Hiragana basics","Katakana basics","Greetings & introductions","Numbers, dates & time","Particles は・の・を","Adjectives & basic verbs","Everyday vocabulary","Simple reading practice"]},
 {level:"N4",name:"Elementary Japanese",xp:100,desc:"Common grammar patterns and short everyday conversations.",topics:["Te-form foundations","Past and negative forms","Giving and receiving","Comparisons & reasons","Potential form","Everyday kanji","Short conversations","Reading short passages"]},
 {level:"N3",name:"Intermediate bridge",xp:300,desc:"Connect ideas and understand everyday Japanese more naturally.",topics:["Conditionals","Passive & causative basics","Connecting clauses","Nuance and expressions","Intermediate vocabulary","Kanji in context","Longer reading","Listening for main ideas"]},
 {level:"N2",name:"Upper intermediate",xp:650,desc:"Read broader topics and follow more natural conversations.",topics:["Formal grammar","Written expressions","News vocabulary","Complex sentence structure","Kanji compounds","Opinion and argument","Reading strategies","Natural listening"]},
 {level:"N1",name:"Advanced mastery",xp:1100,desc:"Understand complex texts, implied meaning and precise expression.",topics:["Advanced grammar patterns","Abstract vocabulary","Idioms & collocations","Advanced kanji","Critical reading","Inference and nuance","Long-form listening","Precision and style"]}
];

const kana = {
 hiragana:[["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"],["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"],["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"],["や","ya"],["ゆ","yu"],["よ","yo"],["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"],["わ","wa"],["を","wo"],["ん","n"]],
 katakana:[["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"],["ハ","ha"],["ヒ","hi"],["フ","fu"],["ヘ","he"],["ホ","ho"]],
 kanji:[["一","ichi · one"],["二","ni · two"],["三","san · three"],["人","hito · person"],["口","kuchi · mouth"],["日","hi · sun/day"],["月","tsuki · moon"],["山","yama · mountain"],["川","kawa · river"],["木","ki · tree"],["水","mizu · water"],["火","hi · fire"],["大","oo · big"],["小","chii · small"],["中","naka · middle"]]
};

const STORAGE = "nihongo-world-v5";
const OLD_STORAGE = "nihongo-world-v4";
let state = {xp:0,streak:0,completed:[],reviewed:0,minutes:0,writingSessions:0,jlptDone:[],practiceQueue:[]};
try { state = {...state,...JSON.parse(localStorage.getItem(STORAGE)||localStorage.getItem(OLD_STORAGE)||"{}")}; } catch {}
let activeLesson = null, quizIndex = 0, quizScore = 0, flashIndex = 0, flashRevealed = false, chatHistory = [], currentFilter = "all";
function save(){localStorage.setItem(STORAGE,JSON.stringify(state));updateStats();}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
function speak(text){if(!("speechSynthesis" in window)){toast("Speech playback is not supported in this browser.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="ja-JP";u.rate=.88;u.lang=/[\u3040-\u30ff\u4e00-\u9faf]/.test(text)?"ja-JP":(/[\u0900-\u097f]/.test(text)?"ne-NP":"en-US");u.onstart=()=>$("#hanaHologram")?.classList.add("talking");u.onend=()=>$("#hanaHologram")?.classList.remove("talking");speechSynthesis.speak(u);}
function addXP(amount,minutes=1){state.xp+=amount;state.minutes+=minutes;save();toast(`+${amount} XP · よくできました！`);}
function updateStats(){
 ["topXP","homeXP"].forEach(id=>{const e=$("#"+id);if(e)e.textContent=id==="homeXP"?`${state.xp} XP`:state.xp;});
 ["topStreak","homeStreak"].forEach(id=>{const e=$("#"+id);if(e)e.textContent=state.streak||0;});
 $("#homeLessons").textContent=state.completed.length;
 $("#homeWords").textContent=state.reviewed;
 $("#todayMinutes").textContent=state.minutes%11;
 $("#goalRing").style.setProperty("--progress",`${Math.min(100,(state.minutes%11)*10)}%`);
 $("#writingSessions").textContent=state.writingSessions;
}
const pageNames={home:"Overview",lessons:"Lessons",lesson:"Lesson",tutor:"AI Tutor",practice:"Flashcards",dictionary:"Word bank",jlpt:"JLPT paths",writing:"Writing dojo"};
function go(page){
 $$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
 $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.page===page || (page==="lesson"&&b.dataset.page==="lessons")));
 $("#pageCrumb").textContent=pageNames[page]||page;
 $("#sidebar").classList.remove("open");
 if(page==="home")updateStats();if(page==="lessons")renderLessons();if(page==="practice"){flashDeck=allDictionaryWords();flashIndex=0;renderFlash();}if(page==="dictionary"){renderWords();loadOnlineDictionary();}if(page==="jlpt")renderJLPT();if(page==="writing")initWriting();
 window.scrollTo({top:0,behavior:"smooth"});
}
$$("[data-page]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();go(b.dataset.page);}));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");

function renderNextLesson(){
 const next=lessons.find(l=>!state.completed.includes(l.id))||lessons[0];
 $("#nextLesson").innerHTML=`<div class="next-card"><div class="lesson-symbol">${next.symbol}</div><div class="next-info"><small>LESSON ${String(next.id).padStart(2,"0")} · ${next.category.toUpperCase()}</small><b>${next.title}</b><p>${next.desc}</p></div><button class="btn primary" data-openlesson="${next.id}">Start →</button></div>`;
 $("#nextLesson [data-openlesson]").onclick=()=>openLesson(next.id);
}
function renderLessons(){
 const list=lessons.filter(l=>currentFilter==="all"||l.category===currentFilter||currentFilter==="beginner"&&l.category==="beginner");
 $("#lessonCount").textContent=`${state.completed.length}/${lessons.length} completed`;
 $("#lessonGrid").innerHTML=list.map(l=>`<article class="lesson-card"><div class="lesson-symbol">${l.symbol}</div><small>LESSON ${String(l.id).padStart(2,"0")} · ${l.category.toUpperCase()}</small><h3>${l.title}</h3><p>${l.desc}</p><button class="btn ${state.completed.includes(l.id)?"secondary":"primary"}" data-openlesson="${l.id}">${state.completed.includes(l.id)?"Review lesson":"Start lesson"} →</button></article>`).join("");
 $$("[data-openlesson]").forEach(b=>b.onclick=()=>openLesson(Number(b.dataset.openlesson)));
}
$("#lessonFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;currentFilter=b.dataset.filter;$$("[data-filter]").forEach(x=>x.classList.toggle("selected",x===b));renderLessons();});
function openLesson(id){
 activeLesson=lessons.find(l=>l.id===id);if(!activeLesson)return;
 $("#lessonEyebrow").textContent=`LESSON ${String(id).padStart(2,"0")} · ${activeLesson.category.toUpperCase()}`;
 $("#lessonTitle").textContent=activeLesson.title;$("#lessonIntro").textContent=activeLesson.intro;
 $("#lessonCards").innerHTML=activeLesson.cards.map(c=>`<div class="study-card"><div class="study-jp">${c[0]}</div><div><b>${c[2]}</b><small>${c[1]}</small></div><button class="sound-btn" data-say="${c[0]}">🔊</button></div>`).join("");
 $$("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
 $("#quizBox").classList.add("hidden");$("#startQuiz").classList.remove("hidden");$("#lessonStep").textContent=`${activeLesson.cards.length} study cards`;
 go("lesson");
}
$("#startQuiz").onclick=()=>{quizIndex=0;quizScore=0;$("#startQuiz").classList.add("hidden");$("#quizBox").classList.remove("hidden");renderQuiz();};
function renderQuiz(){
 const q=activeLesson.quiz[quizIndex];
 if(!q){const passed=quizScore>=1;if(passed&&!state.completed.includes(activeLesson.id)){state.completed.push(activeLesson.id);addXP(20,3);}else if(passed){addXP(5,1);}$("#quizBox").innerHTML=`<h3>${passed?"すばらしい！ Great work!":"Good effort — keep practising!"}</h3><p class="muted">You got ${quizScore}/${activeLesson.quiz.length} correct.</p><button class="btn primary" id="finishLesson">Back to lessons →</button>`;$("#finishLesson").onclick=()=>{renderNextLesson();go("lessons");};return;}
 $("#quizBox").innerHTML=`<small>QUESTION ${quizIndex+1} OF ${activeLesson.quiz.length}</small><h3>${q[0]}</h3><div class="quiz-options">${q[1].map((a,i)=>`<button data-answer="${i}">${a}</button>`).join("")}</div><div id="quizFeedback" class="muted"></div>`;
 $$(".quiz-options button").forEach(b=>b.onclick=()=>{if($(".quiz-options button.correct,.quiz-options button.wrong"))return;const correct=Number(b.dataset.answer)===q[2];if(correct)quizScore++;b.classList.add(correct?"correct":"wrong");$(".quiz-options button")[q[2]].classList.add("correct");$("#quizFeedback").textContent=correct?"Correct! よくできました。":"Not quite — review the cards and try again.";setTimeout(()=>{quizIndex++;renderQuiz();},850);});
}

let flashDeck=[...words], flashKnown=new Set();
let onlineDictionaryWords=[];
let onlineDictionaryStatus="not-loaded";
let onlineDictionaryPromise=null;
function renderFlash(){
 if(!flashDeck.length){$("#flashFront").textContent="おめでとう！";$("#flashHint").textContent="You reviewed all cards.";$("#flashBack").classList.add("hidden");return;}
 const w=flashDeck[flashIndex%flashDeck.length];$("#flashPosition").textContent=`CARD ${flashIndex+1}`;$("#flashCount").textContent=`${flashDeck.length} words`;$("#flashFront").textContent=w.jp;$("#flashHint").textContent="Tap the card to reveal meaning";$("#flashBack").classList.add("hidden");$("#flashBack").innerHTML=`<b>${w.romaji||w.reading||"Reading not supplied"}</b><span>${w.meaning||w.english||"Nepali meaning not supplied"}</span>`;flashRevealed=false;
}
$("#flashCard").onclick=()=>{flashRevealed=!flashRevealed;$("#flashBack").classList.toggle("hidden",!flashRevealed);$("#flashHint").textContent=flashRevealed?"Remember the reading and meaning":"Tap to reveal meaning";};
$("#flashSpeak").onclick=()=>speak(flashDeck[flashIndex%flashDeck.length]?.jp||"");
$("#flashKnown").onclick=()=>{if(!flashDeck.length)return;state.reviewed++;flashIndex++;addXP(2,1);renderFlash();};
$("#flashAgain").onclick=()=>{if(!flashDeck.length)return;const w=flashDeck.splice(flashIndex%flashDeck.length,1)[0];flashDeck.push(w);$("#flashFeedback").textContent="Added to the end for another review.";renderFlash();};

const DICT_DB_NAME="NihongoWorldDictionary", DICT_STORE="packs";
let importedWords=[];
function openDictionaryDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DICT_DB_NAME,1);req.onupgradeneeded=()=>req.result.createObjectStore(DICT_STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function readImportedWords(){try{const db=await openDictionaryDB();const value=await new Promise((resolve,reject)=>{const req=db.transaction(DICT_STORE,"readonly").objectStore(DICT_STORE).get("words");req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});db.close();return Array.isArray(value)?value:[];}catch{return [];}}
async function saveImportedWords(value){const db=await openDictionaryDB();await new Promise((resolve,reject)=>{const tx=db.transaction(DICT_STORE,"readwrite");tx.objectStore(DICT_STORE).put(value,"words");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}
const dictionaryReady=readImportedWords().then(value=>{importedWords=value;}).catch(()=>{importedWords=[];});
let dictionaryPage=0;
const WORDS_PER_PAGE=100;
const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allDictionaryWords=()=>{const merged=new Map();[...words,...onlineDictionaryWords,...importedWords].forEach(w=>{if(w&&w.jp)merged.set(w.jp,w)});return [...merged.values()];};
async function loadOnlineDictionary(){if(onlineDictionaryPromise)return onlineDictionaryPromise;onlineDictionaryStatus="loading";updateDictionaryStatus();onlineDictionaryPromise=(async()=>{try{const response=await fetch("/api/dictionary");const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||"Dictionary unavailable");onlineDictionaryWords=Array.isArray(data.words)?data.words:[];onlineDictionaryStatus="ready";dictionaryPage=0;renderWords();if(flashDeck.length)flashDeck=allDictionaryWords();}catch(error){onlineDictionaryStatus="offline";console.warn(error);updateDictionaryStatus();}finally{onlineDictionaryPromise=null;}})();return onlineDictionaryPromise;}
function updateDictionaryStatus(){const el=$("#dictionarySourceStatus");if(!el)return;el.textContent=onlineDictionaryStatus==="loading"?"Loading 12,000+ real dictionary entries from JMdict…":onlineDictionaryStatus==="ready"?`${onlineDictionaryWords.length.toLocaleString()} online dictionary entries loaded · JMdict / EDRDG`:"Online dictionary is temporarily unavailable; starter words remain available.";}
function renderWords(){
 const query=( $("#wordSearch").value||"").trim().toLocaleLowerCase();
 const level=$("#wordLevel").value, topic=$("#wordTopic").value;
 const all=allDictionaryWords();
 const filtered=all.filter(w=>(level==="all"||w.level===level)&&(topic==="all"||w.topic===topic)&&[w.jp,w.romaji,w.meaning,w.english,w.level,w.topic].some(v=>(v||"").toLocaleLowerCase().includes(query)));
 const pages=Math.max(1,Math.ceil(filtered.length/WORDS_PER_PAGE)); dictionaryPage=Math.min(dictionaryPage,pages-1);
 const shown=filtered.slice(dictionaryPage*WORDS_PER_PAGE,(dictionaryPage+1)*WORDS_PER_PAGE);
 $("#wordTotal").textContent=`${filtered.length.toLocaleString()} matches`;
 $("#dictionaryCount").textContent=all.length.toLocaleString();
 $("#wordRows").innerHTML=shown.map(w=>`<tr><td>${escapeHTML(w.jp)}</td><td>${escapeHTML(w.romaji||w.reading||"—")}</td><td>${escapeHTML(w.english||"—")}</td><td>${escapeHTML(w.meaning||"अर्थ थपिएको छैन")}</td><td><span class="level-tag ${(w.level||"Unclassified").toLowerCase()}">${escapeHTML(w.level||"Unclassified")}</span></td><td><button class="table-speak" data-word="${escapeHTML(w.jp)}" aria-label="Hear ${escapeHTML(w.jp)}">🔊</button></td></tr>`).join("")||`<tr><td colspan="6">No matching words found. Try another search or level.</td></tr>`;
 $$("[data-word]").forEach(b=>b.onclick=()=>speak(b.dataset.word));
 $("#dictionaryPageInfo").textContent=filtered.length?`Showing ${dictionaryPage*WORDS_PER_PAGE+1}–${Math.min((dictionaryPage+1)*WORDS_PER_PAGE,filtered.length)} of ${filtered.length.toLocaleString()}`:"No entries";
 $("#wordPrev").disabled=dictionaryPage===0; $("#wordNext").disabled=dictionaryPage>=pages-1;
}
$("#wordSearch").addEventListener("input",()=>{dictionaryPage=0;renderWords()});
$("#wordLevel").addEventListener("change",()=>{dictionaryPage=0;renderWords()});
$("#wordTopic").addEventListener("change",()=>{dictionaryPage=0;renderWords()});
$("#wordPrev").addEventListener("click",()=>{dictionaryPage=Math.max(0,dictionaryPage-1);renderWords()});
$("#wordNext").addEventListener("click",()=>{dictionaryPage++;renderWords()});
function parseCSV(text){
 const rows=[];let row=[],cell="",quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];if(c==='"'&&quoted&&n==='"'){cell+='"';i++}else if(c==='"'){quoted=!quoted}else if(c===','&&!quoted){row.push(cell);cell=""}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&n==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell=""}else cell+=c;}
 row.push(cell);if(row.some(x=>x.trim()))rows.push(row);
 const headers=(rows.shift()||[]).map(x=>x.trim().toLowerCase());return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]||""])));
}
function normalizeImported(row){return {jp:String(row.jp||row.japanese||row.word||"").trim(),romaji:String(row.romaji||row.reading||"").trim(),english:String(row.english||row.meaning_en||"").trim(),meaning:String(row.meaning||row.nepali||row.meaning_ne||"").trim(),level:["N5","N4","N3","N2","N1"].includes(row.level)?row.level:"Unclassified",topic:String(row.topic||"Unclassified").trim()||"Unclassified"};}
$("#dictionaryImport").addEventListener("change",async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{const raw=await file.text();let records;if(file.name.toLowerCase().endsWith(".json")){const parsed=JSON.parse(raw);records=Array.isArray(parsed)?parsed:(parsed.words||parsed.entries||[])}else records=parseCSV(raw);
 if(!Array.isArray(records))throw new Error("File must contain a JSON array or CSV rows.");
 const clean=records.map(normalizeImported).filter(w=>w.jp);
 if(!clean.length)throw new Error("No Japanese entries found. Check the jp column.");
 const merged=new Map([...importedWords,...clean].map(w=>[w.jp,w]));importedWords=[...merged.values()];
 if(importedWords.length>100000)throw new Error("Import limit is 100,000 added entries.");
 await saveImportedWords(importedWords);dictionaryPage=0;renderWords();toast(`Imported ${clean.length.toLocaleString()} entries`);
 }catch(err){toast(err.message||"Could not import this file");}finally{e.target.value="";}
});
$("#downloadWordTemplate").addEventListener("click",()=>{const csv='jp,romaji,english,meaning,level,topic\n猫,neko,cat,बिरालो,N5,Animals\n';const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));a.download="nihongo-word-template.csv";a.click();URL.revokeObjectURL(a.href);});
$("#resetImportedWords").addEventListener("click",async()=>{if(!confirm("Remove all vocabulary imported in this browser?"))return;importedWords=[];await saveImportedWords([]);dictionaryPage=0;renderWords();toast("Imported entries removed");});
function renderJLPT(){
 $("#jlptGrid").innerHTML=paths.map(p=>{
 const done=p.topics.filter(t=>state.jlptDone.includes(p.level+":"+t)).length,locked=state.xp<p.xp;
 return `<article class="panel jlpt-card"><span class="eyebrow">${p.level} · ${locked?"LOCKED":"AVAILABLE"}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="progress-track"><i style="width:${done/p.topics.length*100}%"></i></div><div class="jlpt-topics">${p.topics.map(t=>{const key=p.level+":"+t,yes=state.jlptDone.includes(key);return `<button class="jlpt-topic ${yes?"done":""}" data-jlpt="${encodeURIComponent(key)}" ${locked?"disabled":""}>${yes?"✓":"＋"} ${t}</button>`}).join("")}</div><div class="jlpt-foot">${done}/${p.topics.length} topics · ${locked?`Unlock at ${p.xp} XP`:"Tap a topic after you study it to mark complete (+10 XP)"}</div></article>`;
 }).join("");
 $$("[data-jlpt]").forEach(b=>b.onclick=()=>{const key=decodeURIComponent(b.dataset.jlpt);if(state.jlptDone.includes(key))return;state.jlptDone.push(key);addXP(10,2);renderJLPT();});
}
function initWriting(){
 const script=$("#scriptSelect").value, set=kana[script];$("#characterSelect").innerHTML=set.map((x,i)=>`<option value="${i}">${x[0]} · ${x[1]}</option>`).join("");updateWritingSample();$("#writingSessions").textContent=state.writingSessions;
}
function currentKana(){return kana[$("#scriptSelect").value][Number($("#characterSelect").value||0)];}
function updateWritingSample(){const c=currentKana();$("#sampleCharacter").textContent=c[0];$("#sampleReading").textContent=c[1];}
$("#scriptSelect").onchange=()=>{initWriting();clearBoard();};$("#characterSelect").onchange=()=>{updateWritingSample();clearBoard();};
let ctx=null,strokes=[],drawing=false;
function canvasPos(e){const c=$("#writingCanvas"),r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height};}
function drawStart(e){e.preventDefault();const c=$("#writingCanvas");c.setPointerCapture(e.pointerId);drawing=true;const p=canvasPos(e);strokes.push([p]);ctx.beginPath();ctx.moveTo(p.x,p.y);}
function drawMove(e){if(!drawing)return;const p=canvasPos(e),s=strokes[strokes.length-1];s.push(p);ctx.lineTo(p.x,p.y);ctx.stroke();}
function drawEnd(){drawing=false;}
function redraw(){ctx.clearRect(0,0,700,390);strokes.forEach(s=>{if(!s.length)return;ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);s.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke();});}
function clearBoard(){if(!ctx)return;ctx.clearRect(0,0,700,390);strokes=[];$("#writingMessage").textContent="Board cleared. Try writing the character.";}
function setupCanvas(){const c=$("#writingCanvas");ctx=c.getContext("2d");ctx.lineWidth=13;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#eee3ff";c.onpointerdown=drawStart;c.onpointermove=drawMove;c.onpointerup=drawEnd;c.onpointercancel=drawEnd;clearBoard();}
$("#clearBoard").onclick=clearBoard;$("#undoStroke").onclick=()=>{strokes.pop();redraw();};
$("#hearCharacter").onclick=()=>speak(currentKana()[0]);
$("#savePractice").onclick=()=>{if(!strokes.length){$("#writingMessage").textContent="Write the character on the board first.";return;}state.writingSessions++;addXP(5,1);$("#writingSessions").textContent=state.writingSessions;$("#writingMessage").textContent="Practice saved! Compare your writing with the sample above." ;clearBoard();};

const CHAT_KEY="nihongoWorldHanaChatV6",MEMORY_KEY="nihongoWorldHanaMemoryV6";
let pendingAttachment=null,webSearchEnabled=false,voiceModeEnabled=false;
function persistChat(){try{localStorage.setItem(CHAT_KEY,JSON.stringify(chatHistory.slice(-30)));}catch{}}
function addBubble(text,role,sources=[]){const d=document.createElement('div');d.className='bubble '+role;const p=document.createElement('p');p.textContent=text;d.appendChild(p);if(sources.length){const box=document.createElement('div');box.className='source-list';const label=document.createElement('b');label.textContent='Sources';box.appendChild(label);sources.forEach(s=>{try{const u=new URL(s.url);if(!['https:','http:'].includes(u.protocol))return;const a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.title||u.hostname;box.appendChild(a);}catch{}});d.appendChild(box);}$('#chatMessages').appendChild(d);$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight;return d;}
function setAIStatus(t){$('#aiStatus').textContent=t;}
async function checkAI(){try{const r=await fetch('/api/health'),d=await r.json();setAIStatus(d.aiConfigured?`OpenRouter connected · ${d.model}`:'OpenRouter key not configured');}catch{setAIStatus('Server unavailable');}}
function renderSavedChat(){ $('#chatMessages').innerHTML='';if(!chatHistory.length){addBubble('こんにちは！ म Hana हुँ। मलाई जे पनि सोध्न सक्नुहुन्छ—Japanese, पढाइ, लेखाइ, coding वा अरू विषय। नेपालीमा पनि बुझाउँछु।','bot');return;}chatHistory.forEach(x=>addBubble(x.content,x.role==='assistant'?'bot':'user')); }
function loadHanaMemory(){$('#hanaMemory').value=localStorage.getItem(MEMORY_KEY)||'';}
function setAttachment(file){pendingAttachment=file?{file}:null;const box=$('#attachmentPreview');box.classList.toggle('hidden',!file);box.textContent=file?`Attached: ${file.name} · ${(file.size/1048576).toFixed(2)} MB  `:'';if(file){const b=document.createElement('button');b.className='text-btn';b.textContent='Remove';b.onclick=()=>{setAttachment(null);$('#attachmentInput').value='';};box.appendChild(b);}}
function readBase64(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]||'');r.onerror=()=>reject(Error('Could not read that file.'));r.readAsDataURL(file);});}
async function prepareAttachment(file){if(file.size>6*1048576)throw Error('Please choose a file smaller than 6 MB.');const name=file.name.toLowerCase();if(['image/jpeg','image/png','image/webp','image/gif'].includes(file.type))return{attachment:{mimeType:file.type,data:await readBase64(file)},extra:`Please inspect the attached image (${file.name}) and answer my question.`};if(file.type==='application/pdf'||name.endsWith('.pdf'))return{attachment:{mimeType:'application/pdf',data:await readBase64(file)},extra:`Please read and understand the attached PDF (${file.name}) and answer my question.`};if(file.type.startsWith('text/')||/\.(txt|md|csv)$/i.test(name)){const content=await file.text();if(content.length>40000)throw Error('Text file must be under 40,000 characters.');return{attachment:null,extra:`Attached text file: ${file.name}\n\n${content}`};}throw Error('Supported files: JPG, PNG, WEBP, GIF, PDF, TXT, MD or CSV.');}
async function sendTutor(text){const message=(text||$('#chatInput').value).trim();if(!message&&!pendingAttachment)return;if(message.length>6000){toast('Please keep your message under 6,000 characters.');return;}const userMessage=message||'Please analyze this attachment and explain what it contains.';$('#chatInput').value='';addBubble(pendingAttachment?`${userMessage}\n📎 ${pendingAttachment.file.name}`:userMessage,'user');chatHistory.push({role:'user',content:userMessage});const pending=document.createElement('div');pending.className='bubble bot';pending.textContent='Hana is thinking…';$('#chatMessages').appendChild(pending);$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight;$('#sendBtn').disabled=true;try{let attachment=null,finalMessage=userMessage;if(pendingAttachment){const prepared=await prepareAttachment(pendingAttachment.file);attachment=prepared.attachment;finalMessage+=`\n\n${prepared.extra}`;if(!attachment)chatHistory[chatHistory.length-1].content=finalMessage;}const response=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:finalMessage,history:chatHistory.slice(-13,-1),level:$('#tutorLevel').value,memory:$('#hanaMemory').value,webSearch:webSearchEnabled,attachment})});const data=await response.json();if(!response.ok)throw Error(data.error||'Hana connection error');pending.remove();addBubble(data.reply,'bot',data.sources||[]);chatHistory.push({role:'assistant',content:data.reply});persistChat();setAIStatus(data.searched?'OpenRouter · web search used':'OpenRouter · ready');if($('#autoSpeak').checked||voiceModeEnabled)speak(data.reply.replace(/[\u{1F300}-\u{1FAFF}]/gu,'').slice(0,1200));}catch(e){pending.remove();addBubble('I could not complete that request: '+e.message,'bot');setAIStatus('Connection needs attention');}finally{setAttachment(null);$('#attachmentInput').value='';$('#sendBtn').disabled=false;$('#chatInput').focus();}}
$('#sendBtn').onclick=()=>sendTutor();$('#chatInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendTutor();}});$$('[data-prompt]').forEach(b=>b.onclick=()=>sendTutor(b.dataset.prompt));
$('#clearChat').onclick=()=>{chatHistory=[];persistChat();renderSavedChat();toast('Chat history cleared in this browser.');};$('#newChatBtn').onclick=()=>$('#clearChat').click();
$('#saveMemoryBtn').onclick=()=>{localStorage.setItem(MEMORY_KEY,$('#hanaMemory').value.trim());toast('Hana memory notes saved on this device.');};$('#clearMemory').onclick=()=>{localStorage.removeItem(MEMORY_KEY);$('#hanaMemory').value='';toast('Saved memory notes cleared from this browser.');};
$('#webSearchBtn').onclick=()=>{webSearchEnabled=!webSearchEnabled;$('#webSearchBtn').setAttribute('aria-pressed',String(webSearchEnabled));$('#webSearchBtn').textContent=webSearchEnabled?'◎ Live web search: On':'◎ Live web search: Off';toast(webSearchEnabled?'Live web search requested. It must be enabled in the server settings.':'Live web search turned off.');};
$('#voiceModeBtn').onclick=()=>{voiceModeEnabled=!voiceModeEnabled;$('#voiceModeBtn').setAttribute('aria-pressed',String(voiceModeEnabled));$('#voiceModeBtn').textContent=voiceModeEnabled?'◖ Voice mode: On':'◖ Voice mode';$('#autoSpeak').checked=voiceModeEnabled;toast(voiceModeEnabled?'Voice replies enabled. Use the microphone to speak.':'Voice replies disabled.');};
$('#attachmentInput').addEventListener('change',e=>setAttachment(e.target.files?.[0]||null));
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;let recognition=null;if(SpeechRecognition){recognition=new SpeechRecognition();recognition.lang='ja-JP';recognition.interimResults=false;recognition.continuous=false;recognition.onstart=()=>toast('Listening… Speak now.');recognition.onresult=e=>{const t=e.results?.[0]?.[0]?.transcript||'';$('#chatInput').value=t;sendTutor(t);};recognition.onerror=()=>toast('Microphone unavailable. Check browser permission.');recognition.onend=()=>$('#micBtn').classList.remove('listening');}
$('#micBtn').onclick=()=>{if(!recognition){toast('Speech recognition works best in Chrome or Edge. Read-aloud is still available.');return;}try{$('#micBtn').classList.add('listening');recognition.start();}catch{$('#micBtn').classList.remove('listening');}};

async function init(){
 await dictionaryReady;updateStats();renderNextLesson();renderLessons();renderFlash();renderWords();renderJLPT();setupCanvas();initWriting();checkAI();loadOnlineDictionary();loadHanaMemory();try{chatHistory=JSON.parse(localStorage.getItem(CHAT_KEY)||"[]").slice(-30);}catch{chatHistory=[];}renderSavedChat();
}
init();
