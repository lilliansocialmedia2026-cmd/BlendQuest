const $ = (s) => document.querySelector(s);
const storeKey = "blendquest-v1";
const defaults = {xp:0,gems:0,completed:[],skin:"Byte Classic",projects:[],sound:true,lang:"en"};
let state = {...defaults,...JSON.parse(localStorage.getItem(storeKey)||"{}")};
const worlds = [
  {id:"python",icon:"🐣",name:"Python Meadow",desc:"Variables, values & first steps",color:"#c8efb8",xp:25},
  {id:"logic",icon:"🧠",name:"Logic Lagoon",desc:"Conditions, loops & decisions",color:"#bfe7fa",xp:50},
  {id:"debug",icon:"🔎",name:"Bug Busters HQ",desc:"Find errors and repair code",color:"#ffe0a6",xp:75},
  {id:"blender",icon:"🎨",name:"Blender Atelier",desc:"Objects, transforms & materials",color:"#e6caff",xp:100},
  {id:"physics",icon:"⚡",name:"Physics Peaks",desc:"Gravity, collisions & motion",color:"#ffc8dd",xp:125},
  {id:"ai",icon:"🐲",name:"AI Arena",desc:"Enemy decisions & game states",color:"#c9d1ff",xp:175},
  {id:"studio",icon:"🏗️",name:"Creator Kingdom",desc:"Plan and build original games",color:"#b8e9d8",xp:225},
  {id:"pro",icon:"👑",name:"Master Developer",desc:"Ship a complete project",color:"#ffe3a0",xp:300}
];
const lessons = [
 {title:"Your first variable",topic:"Python basics",explain:"A variable is a named box that stores a value. Use it when your game needs to remember something, like a player's health or score.",code:"player_health = 100",q:"Which line stores 100 health points?",answers:["player_health == 100","player_health = 100","100 = player_health"],correct:1,why:["== compares two values; it does not assign one.","Exactly! The = sign stores the value in the variable.","A value cannot be the name of a variable."]},
 {title:"Make a decision",topic:"Conditions",explain:"An if statement lets your game choose what to do. The indented code runs only when the condition is true.",code:"if health <= 0:\\n    game_over()",q:"When should the game-over function run?",answers:["When health is zero or less","Whenever health is above zero","Every frame no matter what"],correct:0,why:["Correct. <= means less than or equal to.","That condition is the opposite of game over.","An if statement runs its block only when its condition is true."]},
 {title:"Repeat an action",topic:"Loops",explain:"A loop repeats instructions. Use a loop when you need to update many objects or repeat a task without copying the same code.",code:"for coin in coins:\\n    coin.spin()",q:"What does this loop do?",answers:["Deletes every coin","Makes each coin spin","Creates one new player"],correct:1,why:["There is no delete instruction here.","Correct! It calls spin() once for each coin.","The loop visits existing coins; it doesn't create a player."]},
 {title:"Fix the comparison bug",topic:"Debugging",explain:"A single = assigns a value. A double == compares values. Mixing them up can break a condition.",code:"if distance = 0:\\n    collect_item()",q:"Choose the corrected condition.",answers:["if distance == 0:","if distance === 0:","if 0 = distance:"],correct:0,why:["Correct. Python uses == to compare values.","Python does not use JavaScript's === operator.","Assignment cannot be written this way in a condition."]},
 {title:"Move a Blender object",topic:"Blender bpy",explain:"In Blender, an object's location is an (X, Y, Z) coordinate. Z is vertical, so increasing Z moves the object upward.",code:"obj.location = (0, 0, 3)",q:"Which coordinate moves an object upward?",answers:["X, the first number","Y, the second number","Z, the third number"],correct:2,why:["X moves left and right.","Y moves forward and backward.","Correct! Z is the vertical axis in Blender's usual world orientation."]},
 {title:"Choose a material color",topic:"Blender materials",explain:"A material controls how a surface looks. In Blender Python, you can create a material and set its Principled BSDF base color.",code:"mat.diffuse_color = (1, 0, 0, 1)",q:"What color is this RGBA value?",answers:["Red","Green","Blue"],correct:0,why:["Correct. Full red, zero green, zero blue, full alpha.","Green would use the second channel.","Blue would use the third channel."]},
 {title:"Understand damage",topic:"Game mechanics",explain:"Health is state: information the game remembers. Damage subtracts from health, while healing adds to it.",code:"enemy_health -= 20",q:"What happens to enemy health?",answers:["It increases by 20","It decreases by 20","It becomes exactly 20"],correct:1,why:["That would use +=.","Correct. -= subtracts 20 from the current value.","That would be enemy_health = 20."]},
 {title:"Plan enemy behavior",topic:"Game AI",explain:"A simple enemy brain can choose actions based on distance and health. The order matters: check urgent situations first.",code:"if health < 25:\\n    retreat()\\nelif player_near:\\n    attack()\\nelse:\\n    patrol()",q:"What should the enemy do first when health is 10?",answers:["Attack","Retreat","Patrol"],correct:1,why:["Low health is checked before player distance.","Correct. The first true condition runs, so the enemy retreats.","Patrol is the fallback when neither earlier condition is true."]}
];
const skins=[{name:"Byte Classic",emoji:"🤖",color:"#9362d4",unlock:0},{name:"Candy Byte",emoji:"🍬",color:"#ed72ad",unlock:25},{name:"Ocean Byte",emoji:"🌊",color:"#38a9ce",unlock:50},{name:"Forest Byte",emoji:"🌿",color:"#40aa79",unlock:75},{name:"Solar Byte",emoji:"☀️",color:"#e5a72e",unlock:100},{name:"Cyber Byte",emoji:"⚡",color:"#5834a8",unlock:150}];
const rank = () => state.xp>=500?"👑 Master Developer":state.xp>=300?"💎 Systems Architect":state.xp>=175?"⚔️ Gameplay Engineer":state.xp>=100?"🔎 Bug Hunter":state.xp>=50?"🧠 Python Explorer":"🥉 Code Rookie";
const words={en:{heroEyebrow:"YOUR GAME-DEVELOPER JOURNEY STARTS HERE",heroTitle:'Learn to code.<br><em>Build your worlds.</em>',heroText:"Join Byte on a colorful adventure from your first Python line to your own playable projects.",continue:"Continue adventure →",openStudio:"Open project studio",gems:"GEMS",mastered:"MASTERED",chooseWorld:"CHOOSE YOUR NEXT WORLD",worldsTitle:"Adventure map",worldsNote:"New skills unlock new places",playLearn:"PLAY • THINK • CREATE",activitiesTitle:"Training arcade",subway:"Metro Rush",subwayDesc:"Dodge, jump and collect",debug:"Bug Detective",debugDesc:"Find and fix broken code",puzzle:"Logic Lab",puzzleDesc:"Solve a thinking puzzle",wardrobe:"Byte's wardrobe",wardrobeDesc:"Unlock your look",makeSomething:"MAKE SOMETHING YOURS",studioTitle:"Project studio",studioNote:"Your ideas become games",studioHeading:"Your first game starts with an idea.",studioText:"Plan a project, describe its player, goal and mechanics, then keep improving it as you learn.",newProject:"＋ Create a project",home:"Home",learn:"Learn",play:"Play",studioNav:"Studio",profile:"Profile"},
ar:{heroEyebrow:"رحلتك لتصبح مطوّر ألعاب تبدأ من هنا",heroTitle:'تعلّم البرمجة.<br><em>وابنِ عوالمك.</em>',heroText:"انضم إلى Byte في مغامرة ملوّنة من أول سطر Python إلى مشاريع ألعابك الخاصة.",continue:"تابع المغامرة ←",openStudio:"افتح استوديو المشاريع",gems:"جواهر",mastered:"مكتمل",chooseWorld:"اختر عالمك القادم",worldsTitle:"خريطة المغامرة",worldsNote:"كل مهارة تفتح عالماً جديداً",playLearn:"العب • فكّر • ابتكر",activitiesTitle:"ساحة التدريب",subway:"مترو راش",subwayDesc:"اقفز وتفادَ واجمع الجواهر",debug:"محقق الأخطاء",debugDesc:"اكتشف الكود المعطّل وأصلحه",puzzle:"مختبر المنطق",puzzleDesc:"حل لغزاً يحتاج إلى التفكير",wardrobe:"خزانة Byte",wardrobeDesc:"افتح أشكالاً جديدة",makeSomething:"اصنع شيئاً من خيالك",studioTitle:"استوديو المشاريع",studioNote:"أفكارك تتحول إلى ألعاب",studioHeading:"لعبتك الأولى تبدأ بفكرة.",studioText:"خطط لمشروعك وحدد اللاعب والهدف والميكانيك، ثم طوّره كلما تعلمت أكثر.",newProject:"＋ أنشئ مشروعاً",home:"الرئيسية",learn:"تعلّم",play:"العب",studioNav:"الاستوديو",profile:"ملفي"}};
function save(){localStorage.setItem(storeKey,JSON.stringify(state));renderStats()}
function renderStats(){$("#xpCount").textContent=state.xp;$("#gemCount").textContent=state.gems;$("#lessonCount").textContent=`${state.completed.length}/${lessons.length}`;$("#rankPill").textContent=rank()}
function renderWorlds(){$("#worldGrid").innerHTML=worlds.map((w,i)=>{let unlocked=i===0||state.xp>=w.xp;return `<button class="world-card" style="background:${w.color}" data-world="${w.id}" ${unlocked?"":"disabled"}><span class="emoji">${w.icon}</span><b>${w.name}</b><small>${w.desc}</small><span class="lock">${unlocked?"↗":"🔒 "+w.xp+" XP"}</span></button>`}).join("");document.querySelectorAll("[data-world]").forEach(b=>b.addEventListener("click",()=>openWorld(b.dataset.world)))}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function openModal(html){$("#modalContent").innerHTML=html;$("#modalBackdrop").hidden=false}
function closeModal(){$("#modalBackdrop").hidden=true}
$("#closeModal").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
function openWorld(id){let i=worlds.findIndex(w=>w.id===id);let l=lessons[Math.min(i,lessons.length-1)];openModal(`<p class="eyebrow">WORLD ${i+1} • ${l.topic.toUpperCase()}</p><h2>${l.title}</h2><p>${l.explain}</p><div class="codebox">${l.code.replaceAll("<","&lt;")}</div><h3>${l.q}</h3><div id="answers">${l.answers.map((a,n)=>`<button class="answer" data-answer="${n}">${a}</button>`).join("")}</div><p id="feedback" aria-live="polite"></p><button class="primary" id="nextLesson" hidden>Continue quest →</button>`);document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{let n=+b.dataset.answer,ok=n===l.correct;document.querySelectorAll("[data-answer]").forEach(x=>x.disabled=true);b.classList.add(ok?"correct":"wrong");$("#feedback").textContent=l.why[n];if(ok){if(!state.completed.includes(i)){state.completed.push(i);state.xp+=25;state.gems+=5;save();renderWorlds()}$("#feedback").textContent+=" ✨ +25 XP and +5 gems!";}$("#nextLesson").hidden=false;});$("#nextLesson").onclick=()=>{closeModal();toast("Great work, Code Explorer! ✨")}}
function openDebug(){let q={broken:"if player_health = 0:\\n    game_over()",fixed:"if player_health == 0:\\n    game_over()"};openModal(`<p class="eyebrow">BUG DETECTIVE</p><h2>🕵️ Find the bug</h2><p>The game should end when player health reaches zero. Something is wrong with this condition.</p><div class="codebox">${q.broken}</div><label for="fixChoice"><b>Which symbol needs fixing?</b></label><div id="fixChoices"><button class="answer" data-fix="=">Keep one =</button><button class="answer" data-fix="==">Change it to ==</button><button class="answer" data-fix="!=">Change it to !=</button></div><p id="fixFeedback"></p>`);document.querySelectorAll("[data-fix]").forEach(b=>b.onclick=()=>{let ok=b.dataset.fix==="==";$("#fixFeedback").textContent=ok?"Correct! = assigns a value; == compares two values. You found the bug! +20 XP.":"Not quite. Think: are we storing a value, or comparing health with zero?";if(ok){state.xp+=20;state.gems+=4;save();b.classList.add("correct")}else b.classList.add("wrong")})}
function openPuzzle(){openModal(`<p class="eyebrow">LOGIC LAB</p><h2>🧩 The robot's route</h2><p>Byte needs 3 energy cells to open the gate. Each star gives 1 cell. How many stars does Byte need?</p><div class="codebox">energy = 0\nwhile energy < 3:\n    collect_star()\n    energy += 1</div><div id="puzzleAnswers"><button class="answer" data-p="2">2 stars</button><button class="answer" data-p="3">3 stars</button><button class="answer" data-p="4">4 stars</button></div><p id="puzzleFeedback"></p>`);document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{let ok=b.dataset.p==="3";$("#puzzleFeedback").textContent=ok?"Exactly! The loop repeats until energy is no longer less than 3. +15 XP!":"Trace the loop: energy starts at 0 and increases by 1 each time.";if(ok){state.xp+=15;state.gems+=3;save();b.classList.add("correct")}else b.classList.add("wrong")})}
function openSkins(){openModal(`<p class="eyebrow">BYTE'S WARDROBE</p><h2>Choose your Byte skin</h2><p>Earn XP by learning to unlock new looks.</p><div class="skin-grid">${skins.map(s=>{let unlocked=state.xp>=s.unlock;return `<button class="skin ${state.skin===s.name?"selected":""}" data-skin="${s.name}" ${unlocked?"":"disabled"}><div class="swatch" style="background:${s.color}">${s.emoji}</div><b>${s.name}</b><small>${unlocked?"Unlocked":"🔒 "+s.unlock+" XP"}</small></button>`}).join("")}</div>`);document.querySelectorAll("[data-skin]").forEach(b=>b.onclick=()=>{state.skin=b.dataset.skin;save();$("#byte").style.filter=`hue-rotate(${skins.find(s=>s.name===state.skin).name==="Candy Byte"? "95deg":state.skin==="Ocean Byte"?"155deg":state.skin==="Forest Byte"?"245deg":state.skin==="Solar Byte"?"300deg":state.skin==="Cyber Byte"?"35deg":"0deg"})`;document.querySelectorAll(".skin").forEach(x=>x.classList.toggle("selected",x.dataset.skin===state.skin));toast("Byte's new look is ready! ✨")})}
function openSubway(){openModal(`<p class="eyebrow">METRO RUSH • REFLEX TRAINING</p><h2>🚇 Help Byte dodge!</h2><p>Tap a lane to move Byte. Collect stars and avoid barriers. This mini-game is a simple browser prototype.</p><div class="game-wrap"><canvas id="runner" width="480" height="300" style="width:100%;background:linear-gradient(#8ed9ee,#d6f6ff);border-radius:14px;touch-action:manipulation"></canvas></div><div class="row-buttons"><button class="secondary" id="lane0">← Left</button><button class="secondary" id="lane1">Center</button><button class="secondary" id="lane2">Right →</button><button class="primary" id="startRun">Start / Restart</button></div><p id="runStatus">Ready when you are!</p>`);setupRunner()}
function setupRunner(){let c=$("#runner"),ctx=c.getContext("2d"),lane=1,items=[],score=0,running=false,frame=0,raf;function draw(){ctx.clearRect(0,0,480,300);ctx.fillStyle="#75518d";ctx.fillRect(55,0,370,300);ctx.strokeStyle="#ffe9a4";ctx.lineWidth=5;ctx.setLineDash([20,18]);ctx.beginPath();ctx.moveTo(178,0);ctx.lineTo(178,300);ctx.moveTo(302,0);ctx.lineTo(302,300);ctx.stroke();ctx.setLineDash([]);ctx.font="32px sans-serif";ctx.textAlign="center";items.forEach(o=>ctx.fillText(o.kind==="star"?"⭐":"🚧",117+laneX(o.lane),o.y));ctx.font="42px sans-serif";ctx.fillText("🤖",117+laneX(lane),245);ctx.fillStyle="#fff";ctx.font="bold 17px sans-serif";ctx.fillText("Stars: "+score,240,28)}function laneX(n){return n*124}function tick(){if(!running)return;frame++;if(frame%48===0)items.push({lane:Math.floor(Math.random()*3),y:-20,kind:Math.random()>.55?"star":"barrier"});items.forEach(o=>o.y+=4);items=items.filter(o=>{if(o.y>215&&o.y<260&&o.lane===lane){if(o.kind==="star"){score++;$("#runStatus").textContent="Nice catch! ⭐";return false}else{running=false;$("#runStatus").textContent="Oops! Barrier hit. Score: "+score;return false}}return o.y<320});draw();if(running)raf=requestAnimationFrame(tick)}[0,1,2].forEach(n=>$("#lane"+n).onclick=()=>{lane=n;draw()});$("#startRun").onclick=()=>{cancelAnimationFrame(raf);lane=1;items=[];score=0;frame=0;running=true;$("#runStatus").textContent="Go Byte, go!";draw();tick()};draw()}
function openStudio(){openModal(`<p class="eyebrow">CREATOR KINGDOM</p><h2>🛠️ Project studio</h2><p>Start planning a game idea. Your projects are saved on this device.</p><label for="projectName">Project name</label><input class="field" id="projectName" placeholder="e.g. Foxes of Moon Valley"><label for="projectGenre">Game type</label><select class="field" id="projectGenre"><option>Adventure</option><option>Platformer</option><option>Puzzle</option><option>Racing</option><option>Survival</option></select><label for="projectGoal">What does the player do?</label><textarea class="field" id="projectGoal" rows="3" placeholder="The player explores a forest and rescues lost animals..."></textarea><label for="projectMechanics">Choose 3 mechanics</label><input class="field" id="projectMechanics" placeholder="jump, collect, solve puzzles"><button class="primary" id="saveProject">Save my game idea</button><div class="project-list" id="projectList">${state.projects.map(p=>`<div class="project-item"><b>${escapeHtml(p.name)}</b><p>${escapeHtml(p.goal)}</p><small>${escapeHtml(p.genre)} • ${new Date(p.date).toLocaleDateString()}</small></div>`).join("")}</div>`);$("#saveProject").onclick=()=>{let name=$("#projectName").value.trim(),goal=$("#projectGoal").value.trim();if(!name||!goal){toast("Add a project name and goal first.");return}state.projects.unshift({name,goal,genre:$("#projectGenre").value,mechanics:$("#projectMechanics").value,date:Date.now()});save();$("#projectName").value="";$("#projectGoal").value="";$("#projectList").innerHTML=state.projects.map(p=>`<div class="project-item"><b>${escapeHtml(p.name)}</b><p>${escapeHtml(p.goal)}</p><small>${escapeHtml(p.genre)}</small></div>`).join("");toast("Project saved on this device! 🏗️")}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openProfile(){openModal(`<p class="eyebrow">YOUR PLAYER PROFILE</p><h2>✨ ${rank()}</h2><p>You have earned <b>${state.xp} XP</b> and <b>${state.gems} gems</b>.</p><div class="progress"><span style="width:${Math.min(100,state.completed.length/lessons.length*100)}%"></span></div><p>${state.completed.length} of ${lessons.length} learning missions mastered.</p><h3>Settings</h3><button class="answer" id="resetProgress">Reset local progress</button><p class="muted">Progress is currently stored on this device. Cloud sync requires a Supabase project and account setup.</p>`);$("#resetProgress").onclick=()=>{if(confirm("Reset all BlendQuest progress on this device?")){state={...defaults};save();renderWorlds();closeModal();toast("Progress reset.")}}}
function openLearn(){openModal(`<p class="eyebrow">LEARN FROM ZERO</p><h2>📚 Your learning path</h2><p>Each lesson explains what the code does, why it is useful and what goes wrong when you choose incorrectly.</p>${lessons.map((l,i)=>`<button class="answer" data-lesson="${i}">${i+1}. ${l.title} ${state.completed.includes(i)?"✓":""}<small style="display:block;color:#765b87">${l.topic}</small></button>`).join("")}`);document.querySelectorAll("[data-lesson]").forEach(b=>b.onclick=()=>{closeModal();openWorld(worlds[Math.min(+b.dataset.lesson,worlds.length-1)].id)})}
function openPlay(){openModal(`<p class="eyebrow">TRAINING ARCADE</p><h2>🎮 Pick a challenge</h2><button class="answer" id="pSub">🚇 Metro Rush — reflexes & collisions</button><button class="answer" id="pBug">🕵️ Bug Detective — debug Python</button><button class="answer" id="pLogic">🧩 Logic Lab — trace a loop</button>`);$("#pSub").onclick=openSubway;$("#pBug").onclick=openDebug;$("#pLogic").onclick=openPuzzle}
function render(){renderStats();renderWorlds();document.body.classList.toggle("rtl",state.lang==="ar");document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";let w=words[state.lang];document.querySelectorAll("[data-i18n]").forEach(el=>{let k=el.dataset.i18n;if(w[k])el.innerHTML=w[k]});$("#langBtn").textContent=state.lang==="en"?"عربي":"English";$("#soundBtn").textContent=state.sound?"♫":"🔇"}
$("#continueBtn").onclick=()=>openLearn();$("#studioJump").onclick=openStudio;$("#createProject").onclick=openStudio;
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>({subway:openSubway,debug:openDebug,puzzle:openPuzzle,skins:openSkins}[b.dataset.open])());
document.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-nav]").forEach(x=>x.classList.toggle("active",x===b));({home:()=>window.scrollTo({top:0,behavior:"smooth"}),learn:openLearn,play:openPlay,studio:openStudio,profile:openProfile}[b.dataset.nav])()});
$("#langBtn").onclick=()=>{state.lang=state.lang==="en"?"ar":"en";save();render()};
// BYTE INTERACTIVE PERSONALITY
const byteDialogues = {
  en: [
    "Hey, Player! Ready for an adventure? 🚀",
    "Psst! I've got a secret coding trick! 🤫",
    "Let's build something AMAZING today! ✨",
    "My circuits are excited! Are yours? 💜",
    "Every bug is a mystery waiting to be solved! 🔎"
  ],
  ar: [
    "أهلاً يا بطل! جاهز للمغامرة؟ 🚀",
    "عندي سر برمجي إلك! 🤫",
    "يلا نبني إشي رهيب اليوم! ✨",
    "دوائري الإلكترونية متحمسة! 💜",
    "كل خطأ برمجي لغز بدنا نحلّه! 🔎"
  ]
};

let byteDialogueIndex = 0;

function byteSpeak(message) {
  const bubble = document.getElementById("byteMessage");
  const robot = document.getElementById("byte");

  if (!bubble || !robot) return;

  bubble.textContent = message;

  robot.classList.remove("byte-cheer");
  void robot.offsetWidth;
  robot.classList.add("byte-cheer");

  clearTimeout(window.byteCheerTimer);

  window.byteCheerTimer = setTimeout(() => {
    robot.classList.remove("byte-cheer");
  }, 900);
}

document.getElementById("byteTalk")?.addEventListener("click", () => {
  const language = state.lang === "ar" ? "ar" : "en";
  const messages = byteDialogues[language];

  byteSpeak(messages[byteDialogueIndex % messages.length]);

  byteDialogueIndex++;
});

// Byte reacts to quiz answers
document.addEventListener("click", (event) => {
  const answer = event.target.closest(".answer");

  if (!answer) return;

  setTimeout(() => {
    if (answer.classList.contains("correct")) {
      byteSpeak(
        state.lang === "ar"
          ? "يا سلام! جواب صحيح! أنا فخور فيك! 🎉"
          : "AMAZING! You got it right! I'm proud of you! 🎉"
      );
    } else if (answer.classList.contains("wrong")) {
      byteSpeak(
        state.lang === "ar"
          ? "ولا يهمك! الأخطاء بتعلّمنا. جرّب مرة ثانية! 💜"
          : "No worries! Mistakes help us learn. Keep trying! 💜"
      );
    }
  }, 50);
});
// BYTE EMOTION CONTROLLER 2.0

(function () {
  const robot = document.getElementById("byte");
  const bubble = document.getElementById("byteMessage");
  const talkButton = document.getElementById("byteTalk");

  if (!robot) return;

  function setByteEmotion(emotion) {
    robot.classList.remove(
      "happy",
      "surprised",
      "sad",
      "waving",
      "byte-cheer"
    );

    void robot.offsetWidth;
    robot.classList.add(emotion);

    clearTimeout(window.byteEmotionTimer);

    window.byteEmotionTimer = setTimeout(() => {
      robot.classList.remove(emotion);
    }, 1800);
  }

  // Byte greets the player with a wave
  setByteEmotion("waving");

  // Every conversation gives Byte a new expression
  let mood = 0;

  talkButton?.addEventListener("click", () => {
    const emotions = [
      "happy",
      "surprised",
      "waving",
      "happy",
      "surprised"
    ];

    setByteEmotion(emotions[mood % emotions.length]);
    mood++;
  });

  // React when Byte's dialogue changes
  if (bubble) {
    const observer = new MutationObserver(() => {
      const message = bubble.textContent.toLowerCase();

      if (/wrong|mistake|try again|غلط|خطأ/.test(message)) {
        setByteEmotion("sad");
      } else if (/amazing|correct|proud|رائع|صحيح|ممتاز/.test(message)) {
        setByteEmotion("happy");
      } else {
        setByteEmotion("surprised");
      }
    });

    observer.observe(bubble, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }
})();
$("#soundBtn").onclick=()=>{state.sound=!state.sound;save();render();toast(state.sound?"Sound effects enabled":"Sound muted")};
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
