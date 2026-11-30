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
].map(([jp,romaji,meaning])=>({jp,romaji,meaning}));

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

const STORAGE = "nihongo-world-v4";
let state = {xp:0,streak:0,completed:[],reviewed:0,minutes:0,writingSessions:0,jlptDone:[],practiceQueue:[]};
try { state = {...state,...JSON.parse(localStorage.getItem(STORAGE)||"{}")}; } catch {}
let activeLesson = null, quizIndex = 0, quizScore = 0, flashIndex = 0, flashRevealed = false, chatHistory = [], currentFilter = "all";
function save(){localStorage.setItem(STORAGE,JSON.stringify(state));updateStats();}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
function speak(text){if(!("speechSynthesis" in window)){toast("Speech playback is not supported in this browser.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="ja-JP";u.rate=.88;u.onstart=()=>$(".hana-big")?.classList.add("talking");u.onend=()=>$(".hana-big")?.classList.remove("talking");speechSynthesis.speak(u);}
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
 if(page==="home")updateStats();if(page==="lessons")renderLessons();if(page==="dictionary")renderWords();if(page==="jlpt")renderJLPT();if(page==="writing")initWriting();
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
function renderFlash(){
 if(!flashDeck.length){$("#flashFront").textContent="おめでとう！";$("#flashHint").textContent="You reviewed all cards.";$("#flashBack").classList.add("hidden");return;}
 const w=flashDeck[flashIndex%flashDeck.length];$("#flashPosition").textContent=`CARD ${flashIndex+1}`;$("#flashCount").textContent=`${flashDeck.length} words`;$("#flashFront").textContent=w.jp;$("#flashHint").textContent="Tap the card to reveal meaning";$("#flashBack").classList.add("hidden");$("#flashBack").innerHTML=`<b>${w.romaji}</b><span>${w.meaning}</span>`;flashRevealed=false;
}
$("#flashCard").onclick=()=>{flashRevealed=!flashRevealed;$("#flashBack").classList.toggle("hidden",!flashRevealed);$("#flashHint").textContent=flashRevealed?"Remember the reading and meaning":"Tap to reveal meaning";};
$("#flashSpeak").onclick=()=>speak(flashDeck[flashIndex%flashDeck.length]?.jp||"");
$("#flashKnown").onclick=()=>{if(!flashDeck.length)return;state.reviewed++;flashIndex++;addXP(2,1);renderFlash();};
$("#flashAgain").onclick=()=>{if(!flashDeck.length)return;const w=flashDeck.splice(flashIndex%flashDeck.length,1)[0];flashDeck.push(w);$("#flashFeedback").textContent="Added to the end for another review.";renderFlash();};

function renderWords(){
 const query=($("#wordSearch").value||"").trim().toLowerCase();
 const filtered=words.filter(w=>[w.jp,w.romaji,w.meaning].some(v=>v.toLowerCase().includes(query)));
 $("#wordTotal").textContent=`${filtered.length} words`;
 $("#wordRows").innerHTML=filtered.map(w=>`<tr><td>${w.jp}</td><td>${w.romaji}</td><td>${w.meaning}</td><td><button class="table-speak" data-word="${w.jp}">🔊</button></td></tr>`).join("")||`<tr><td colspan="4">No matching words found.</td></tr>`;
 $$("[data-word]").forEach(b=>b.onclick=()=>speak(b.dataset.word));
}
$("#wordSearch").addEventListener("input",renderWords);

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

function addBubble(text,role){const d=document.createElement("div");d.className="bubble "+role;d.textContent=text;$("#chatMessages").appendChild(d);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;}
function setAIStatus(text){$("#aiStatus").textContent=text;}
async function checkAI(){try{const r=await fetch("/api/health");const d=await r.json();setAIStatus(d.aiConfigured?"AI connected":"AI setup needed");}catch{setAIStatus("Start the app server to connect");}}
async function sendTutor(text){
 const message=(text||$("#chatInput").value).trim();if(!message)return;
 if(message.length>1800){toast("Please keep your message under 1,800 characters.");return;}
 $("#chatInput").value="";addBubble(message,"user");chatHistory.push({role:"user",content:message});
 const pending=document.createElement("div");pending.className="bubble bot";pending.textContent="ハナ is thinking…";$("#chatMessages").appendChild(pending);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
 $("#sendBtn").disabled=true;
 try{
  const response=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,history:chatHistory.slice(-8,-1),level:$("#tutorLevel").value})});
  const data=await response.json();if(!response.ok)throw new Error(data.error||"Tutor connection error");
  pending.remove();addBubble(data.reply,"bot");chatHistory.push({role:"assistant",content:data.reply});setAIStatus("Connected · ready to practise");
  if($("#autoSpeak").checked)speak(data.reply.replace(/[\u{1F300}-\u{1FAFF}]/gu,"").slice(0,850));
 }catch(err){pending.remove();addBubble("Hana is not connected yet: "+err.message,"bot");setAIStatus("Connection needs setup");}
 finally{$("#sendBtn").disabled=false;$("#chatInput").focus();}
}
$("#sendBtn").onclick=()=>sendTutor();$("#chatInput").addEventListener("keydown",e=>{if(e.key==="Enter")sendTutor();});
$$("[data-prompt]").forEach(b=>b.onclick=()=>sendTutor(b.dataset.prompt));
$("#clearChat").onclick=()=>{chatHistory=[];$("#chatMessages").innerHTML='<div class="bubble bot"><b>ハナ</b><p>こんにちは！ फेरि अभ्यास गरौँ। आज के सिक्न चाहनुहुन्छ?</p></div>';};
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;let recognition=null;
if(SpeechRecognition){recognition=new SpeechRecognition();recognition.lang="ja-JP";recognition.interimResults=false;recognition.onstart=()=>toast("Listening… 日本語で話してください。");recognition.onresult=e=>sendTutor(e.results[0][0].transcript);recognition.onerror=()=>toast("Microphone unavailable. Check browser permission.");}
$("#micBtn").onclick=()=>{if(!recognition){toast("Voice input works best in Chrome or Edge.");return;}try{recognition.start();}catch{recognition.stop();}};

function init(){
 updateStats();renderNextLesson();renderLessons();renderFlash();renderWords();renderJLPT();setupCanvas();initWriting();checkAI();
}
init();
