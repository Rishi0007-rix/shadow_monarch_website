function playAriseVoice() {
    const speech = new SpeechSynthesisUtterance("ARISE!");
    speech.pitch = 0.55;
    speech.rate = 0.75;
    speech.volume = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600); };

$("#enterBtn").addEventListener("click",()=>{
    playAriseVoice();
    $("#intro").classList.add("hidden");toast("[SYSTEM] Welcome, Player.");});
window.addEventListener("load",()=>setTimeout(()=>$("#intro").classList.add("hidden"),6500));

// Cursor glow and subtle image parallax
const aura=$(".cursor-aura"), backdrop=$("#heroBackdrop");
window.addEventListener("pointermove",(e)=>{aura.style.left=e.clientX+"px";aura.style.top=e.clientY+"px";aura.style.opacity="1";if(innerWidth>800){const x=(e.clientX/innerWidth-.5)*12;const y=(e.clientY/innerHeight-.5)*10;backdrop.style.transform=`scale(1.08) translate(${x}px,${y}px)`;}});
document.addEventListener("pointerleave",()=>aura.style.opacity="0");

// Ambient particles
const canvas=$("#particles"), ctx=canvas.getContext("2d");let particles=[];
function resizeCanvas(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);particles=Array.from({length:Math.min(85,Math.floor(innerWidth/15))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.4,v:Math.random()*.45+.12,a:Math.random()*.6+.15}));}
function drawParticles(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of particles){p.y-=p.v;p.x+=Math.sin(p.y*.012)*.22;if(p.y<0){p.y=innerHeight;p.x=Math.random()*innerWidth;}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(190,145,255,${p.a})`;ctx.shadowBlur=12;ctx.shadowColor="#a66bff";ctx.fill();}requestAnimationFrame(drawParticles);}
resizeCanvas();addEventListener("resize",resizeCanvas);drawParticles();

const soldierCards=$$(".soldier-card");let selected=soldierCards[0];
function selectSoldier(card){selected=card;soldierCards.forEach(c=>c.classList.toggle("selected",c===card));$("#soldierName").textContent=card.dataset.name.toUpperCase();$("#soldierDesc").textContent=card.dataset.desc;$("#soldierPower").textContent=card.dataset.power;$("#extractBtn").dataset.soldier=card.dataset.name;}
soldierCards.forEach(c=>c.addEventListener("click",()=>selectSoldier(c)));
let recruited=JSON.parse(localStorage.getItem("shadowArmy")||"[]");
function renderArmy(){ $("#armyCount").textContent=recruited.length;$("#collectionList").textContent=recruited.length?recruited.join("  ✦  "):"No shadows recruited yet. Choose a soldier and press ARISE."; }
renderArmy();
function recruit(name){if(recruited.includes(name)){toast(`[SYSTEM] ${name} already serves the Monarch.`);return;}recruited.push(name);localStorage.setItem("shadowArmy",JSON.stringify(recruited));renderArmy();showModal("SHADOW EXTRACTED",`${name} has joined your Shadow Army. Your command grows stronger.`);}
function playAriseVoice() {
    const voice = new SpeechSynthesisUtterance("ARISE!");
    voice.pitch = 0.55;
    voice.rate = 0.75;
    voice.volume = 1;

    speechSynthesis.cancel();
    speechSynthesis.speak(voice);
}
$("#extractBtn").addEventListener("click",()=>{
    playAriseVoice();
    recruit(selected.dataset.name);
});("click",()=>recruit(selected.dataset.name));

$("#ariseBtn").addEventListener("click",()=>{
    playAriseVoice();
    const next=soldierCards.find(c=>!recruited.includes(c.dataset.name));if(next){selectSoldier(next);recruit(next.dataset.name);}else showModal("THE ARMY ANSWERS","All featured shadows have already joined your collection.");});

function showModal(title,message){$("#modalTitle").textContent=title;$("#modalText").textContent=message;$("#modal").classList.add("open");}
$("#modalClose").addEventListener("click",()=>$("#modal").classList.remove("open"));$("#modalOk").addEventListener("click",()=>$("#modal").classList.remove("open"));$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("open");});
function exchange(){document.body.classList.add("teleport");toast("[SYSTEM] SHADOW EXCHANGE ACTIVATED");document.body.animate([{filter:"brightness(1)"},{filter:"brightness(3) hue-rotate(35deg)"},{filter:"brightness(.35)"},{filter:"brightness(1)"}],{duration:900,easing:"ease-in-out"});}
$("#exchangeBtn").addEventListener("click",exchange);
function domain(){const el=$("#domainOverlay");el.classList.remove("active");void el.offsetWidth;el.classList.add("active");toast("[SYSTEM] MONARCH'S DOMAIN EXPANDED");setTimeout(()=>el.classList.remove("active"),2400);}
$("#domainBtn").addEventListener("click",domain);
$$(".ability-card").forEach(card=>card.addEventListener("click",()=>{const effect=card.dataset.effect;if(effect==="extract")recruit(selected.dataset.name);if(effect==="exchange")exchange();if(effect==="domain")domain();if(effect==="arise")$("#ariseBtn").click();}));

let xp=Number(localStorage.getItem("shadowXP")||720),level=Number(localStorage.getItem("shadowLevel")||100),questClaimed=localStorage.getItem("shadowQuestDate")===new Date().toDateString();
function updateXP(){ $("#xpValue").textContent=xp;$("#levelValue").textContent=level;$("#xpBar").style.width=(xp/1000*100)+"%";$("#questBtn").disabled=questClaimed;$("#questBtn").style.opacity=questClaimed?".45":"1";$("#questMessage").textContent=questClaimed?"[SYSTEM] Daily quest completed. Return tomorrow.":"[SYSTEM] A daily quest is available."; }
updateXP();
$("#questBtn").addEventListener("click",()=>{if(questClaimed)return;xp+=100;if(xp>=1000){level+=1;xp-=1000;toast("[SYSTEM] LEVEL UP!");}questClaimed=true;localStorage.setItem("shadowXP",xp);localStorage.setItem("shadowLevel",level);localStorage.setItem("shadowQuestDate",new Date().toDateString());updateXP();toast("[SYSTEM] QUEST COMPLETE: +100 XP");});

const roleMap={"Sung Jin-Woo":"Shadow Monarch — command over shadows","Igris":"Blood-Red Commander — swordsmanship and honour","Beru":"Ant King — speed and aerial combat","Bellion":"Grand Marshal — supreme swordsmanship","Tusk":"High Orc Shaman — destructive magic","Iron":"Armoured Tank — defence and strength","Kaisel":"Wyvern Mount — flight and transport"};
function updateCompare(){const a=$("#compareOne").value,b=$("#compareTwo").value;$("#compareResult").textContent=a===b?"Choose two different characters to compare.":`${a}: ${roleMap[a]}.  VS  ${b}: ${roleMap[b]}.`;}
$("#compareOne").addEventListener("change",updateCompare);$("#compareTwo").addEventListener("change",updateCompare);updateCompare();

// Sound is opt-in; place your own licensed/royalty-free ambient track at audio/ambient.mp3.
const audio=$("#bgAudio");$("#soundBtn").addEventListener("click",async()=>{if(audio.paused){try{await audio.play();$("#soundBtn").innerHTML="♫ <span>SOUND ON</span>";toast("Ambient audio enabled.");}catch(e){toast("Add your own audio file at audio/ambient.mp3 first.");}}else{audio.pause();$("#soundBtn").innerHTML="♫ <span>SOUND OFF</span>";}});
function playAriseVoice() {
    const speech = new SpeechSynthesisUtterance("ARISE!");

    speech.pitch = 0.55;
    speech.rate = 0.75;
    speech.volume = 1;

    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => /male/i.test(v.name));
s
    if (voice) speech.voice = voice;

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}
const extractButton = $("#extractBtn");

if (extractButton) {
    extractButton.addEventListener("click", () => {
        const soldierName = extractButton.dataset.soldier;

        if (!soldierName) {
            toast("Select a shadow first!");
            return;
        }

        playAriseVoice();
        recruit(soldierName);
    });
}
