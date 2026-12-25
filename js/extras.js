(()=>{
const $=s=>document.querySelector(s),KEY="anjali27-extras";
let st={s:[],g:0,t:0,c:0,hi:0};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}status()};
const pop=el=>{el.classList.remove("x-pop");void el.offsetWidth;el.classList.add("x-pop")};
const pics=[...document.querySelectorAll("#memoryGrid img")].map(i=>({src:i.getAttribute("src"),alt:i.alt}));
const pick=a=>a[Math.random()*a.length|0];
const btn=(id,t)=>`<button type="button" class="btn btn-soft" id="${id}">${t}</button>`;
$("#xRoot").innerHTML=`
<section class="x" id="xScratch"><h2>Scratch and see</h2><p id="xCount"></p><div class="x-grid" id="xCards"></div>${btn("xAgain","Scratch again")}</section>
<section class="x"><h2>Catch the teeth</h2><p id="xHud">Catch 🦷 and ⭐, dodge 🦠. Best: ${st.hi}</p><canvas id="xGame" width="300" height="360"></canvas>${btn("xL","◀ Left")}${btn("xGo","Start game")}${btn("xR","Right ▶")}</section>
<section class="x"><h2>Fix your brother’s teeth</h2><p id="xSay" class="x-card" aria-live="polite"></p><div class="x-mouth" id="xMouth"></div><p id="xTool"></p>${btn("xFix","New patient")}</section>
<section class="x"><h2>Sibling court</h2><div class="x-card" id="xCourt" aria-live="polite"></div></section>
<section class="x"><h2>The secret envelope</h2><button type="button" id="xEnv" aria-label="Birthday envelope">✉️</button><ul id="xTasks" style="list-style:none;padding:0"></ul><div class="x-card" id="xMsg" hidden></div>${btn("xReset","Reset all progress")}</section>`;

/* scratch */
const cards=["Award: Most Dramatic Reaction to Small Inconveniences","Roast: tells people to floss, hides the chocolate",1,"Secret: your brother thinks you’re cool. Deny everything.","Prize: one argument won. Expires at midnight.",4];
function scratch(){$("#xCards").innerHTML="";cards.forEach((c,i)=>{
const d=document.createElement("div");d.className="x-card x-s";
const p=typeof c=="number"&&pics[c];
if(p){const im=new Image();im.src=p.src;im.alt=p.alt;im.onerror=()=>d.prepend("Photo is hiding");d.append(im)}else d.textContent=typeof c=="string"?c:"Bonus: you’re 27!";
const v=document.createElement("canvas");v.width=300;v.height=200;d.append(v);$("#xCards").append(d);
const x=v.getContext("2d",{willReadFrequently:true});x.fillStyle="#a88ff5";x.fillRect(0,0,300,200);x.fillStyle="#fff";x.font="bold 28px sans-serif";x.textAlign="center";x.fillText("Scratch me",150,108);
x.globalCompositeOperation="destination-out";x.lineWidth=46;x.lineCap="round";
const done=()=>{d.classList.add("done");pop(d);if(!st.s.includes(i))st.s.push(i);count();save()};
if(st.s.includes(i))d.classList.add("done");
let last;const at=e=>{const r=v.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*200/r.height]};
const rub=e=>{const n=at(e);x.beginPath();x.moveTo(...last);x.lineTo(n[0]+.1,n[1]);x.stroke();last=n};
v.onpointerdown=e=>{v.setPointerCapture(e.pointerId);last=at(e);rub(e)};
v.onpointermove=e=>{if(last)rub(e)};
v.onpointerup=v.onpointercancel=()=>{last=null;const a=x.getImageData(0,0,300,200).data;let n=0;for(let k=3;k<a.length;k+=64)if(!a[k])n++;if(n>a.length/64*.45)done()};
});count()}
const count=()=>$("#xCount").textContent=`${st.s.length} / ${cards.length} revealed`;
$("#xAgain").onclick=()=>{st.s=[];save();scratch()};

/* arcade */
const g=$("#xGame").getContext("2d");let bx=150,items=[],score=0,left=0,prev=0,gap=0,raf;
const move=x=>bx=Math.max(30,Math.min(270,x));
function draw(){g.clearRect(0,0,300,360);g.textAlign="center";g.font="30px serif";items.forEach(o=>g.fillText(o.c,o.x,o.y));g.font="44px serif";g.fillText("🧺",bx,345)}
function tick(t){const dt=Math.min(.05,(t-prev)/1000);prev=t;left-=dt;gap-=dt;
if(gap<=0){const r=Math.random();items.push({x:25+Math.random()*250,y:0,c:r<.08?"⭐":r<.35?"🦠":"🦷"});gap=Math.max(.3,.75-score/600)}
items=items.filter(o=>{o.y+=(130+Math.min(score,300)*.6)*dt;if(o.y>310&&o.y<355&&Math.abs(o.x-bx)<34){score=Math.max(0,score+(o.c=="⭐"?30:o.c=="🦷"?10:-15));return false}return o.y<390});
draw();$("#xHud").textContent=`Score ${score} · ${Math.max(0,Math.ceil(left))}s · Best ${st.hi}`;
if(left>0)return raf=requestAnimationFrame(tick);
st.hi=Math.max(st.hi,score);st.g=1;save();$("#xGo").textContent="Play again";
$("#xHud").textContent=`${score} points. ${score>=200?"Tooth Kingdom bows to you.":score>=80?"Decent, Doctor. The molars survived.":"Please don’t tell your patients about this."} Best ${st.hi}`}
$("#xGo").onclick=()=>{cancelAnimationFrame(raf);items=[];score=0;left=30;gap=0;prev=performance.now();raf=requestAnimationFrame(tick)};
$("#xGame").onpointerdown=$("#xGame").onpointermove=e=>{const r=e.target.getBoundingClientRect();move((e.clientX-r.left)*300/r.width);draw()};
$("#xL").onclick=()=>{move(bx-45);draw()};$("#xR").onclick=()=>{move(bx+45);draw()};draw();

/* fix the teeth */
const steps=[["🦠","Tap every germ to brush it away.","Hey! Those germs were my friends."],["🕳️","Tap each cavity three times to drill it.","OW. Is this revenge for the last slice?"],["⚪","Tap each hole once to fill it.","Do I get the family discount?"]];
let stage=0,todo=0;
function level(){const m=$("#xMouth");m.innerHTML="";const bad=[1,4,6];todo=3;
for(let i=0;i<8;i++){const b=document.createElement("button");b.type="button";b.textContent=bad.includes(i)?steps[stage][0]:"";b.setAttribute("aria-label",bad.includes(i)?"Bad tooth":"Healthy tooth");let hits=stage==1?3:1;
b.onclick=()=>{if(!bad.includes(i)||!hits)return;pop(b);if(--hits)return;b.textContent="✨";if(--todo)return;
if(++stage<3)return setTimeout(level,600);st.t=1;save();$("#xSay").textContent="“Fine. You’re a good dentist. Don’t tell anyone I said it.”";$("#xTool").textContent="Patient fixed. Bill: ₹0, as usual."};m.append(b)}
$("#xSay").textContent=`“${steps[stage][2]}”`;$("#xTool").textContent=steps[stage][1]}
$("#xFix").onclick=()=>{stage=0;level()};level();

/* sibling court */
const cases=[["stealing the last dessert",["It had my name on it","What dessert?"]],["being bossy without a licence",["I’m the responsible one","Stop talking, Judge"]],["taking forty minutes to say “five minutes”",["Perfection takes time","My clock is different"]]];
const fines=["one chai for your brother","one compliment, said with a straight face","free dental check-up for your brother"];
let n=0;
function court(){const el=$("#xCourt"),done=n==cases.length;el.innerHTML="";const p=document.createElement("p");
p.textContent=done?`Court adjourned. Sentence: ${fines.join(", ")}. Appeals are not accepted.`:`Case ${n+1} of 3: Anjali is charged with ${cases[n][0]}. Your defence?`;el.append(p);
(done?["Retry the case"]:cases[n][1]).forEach(t=>{const b=document.createElement("button");b.type="button";b.className="btn btn-soft";b.textContent=t;b.onclick=()=>{if(done){n=0;return court()}
p.textContent="Objection overruled. Guilty!";el.querySelectorAll("button").forEach(x=>x.remove());
const nx=document.createElement("button");nx.type="button";nx.className="btn btn-primary";nx.textContent=n<2?"Next charge":"Hear the sentence";nx.onclick=()=>{if(++n==3){st.c=1;save()}court()};el.append(nx)};el.append(b)});pop(el)}
court();

/* envelope: reads the existing 27-unlock count */
const n27=()=>parseInt($("#surprisesCountText").textContent)||0;
const tasks=()=>[[`27 Unlockables (${n27()}/27)`,n27()==27],[`Scratch cards (${st.s.length}/6)`,st.s.length==6],["Finish one arcade round",st.g],["Fix your brother’s teeth",st.t],["Face sibling court",st.c]];
function status(){const t=$("#xTasks");if(!t)return;t.innerHTML=tasks().map(([a,d])=>`<li>${d?"✅":"🔒"} ${a}</li>`).join("")}
new MutationObserver(status).observe($("#surprisesCountText"),{childList:true,characterData:true,subtree:true});
$("#xEnv").onclick=()=>{const e=$("#xEnv"),m=$("#xMsg");pop(e);m.hidden=false;pop(m);
if(!tasks().every(t=>t[1])){m.textContent="Sealed. Finish the list first, Doctor.";return}
e.textContent="💌";m.style.whiteSpace="pre-line";m.textContent="Happy 27th Birthday, Anjali! 🎂\n\nCongratulations on surviving another year of being dramatic, bossy and professionally qualified to tell people to open their mouths.\n\nKeep smiling, keep annoying everyone, and please remember that your favourite brother deserves free dental treatment.\n\n— Your Extremely Talented (and Underappreciated) Brother 😂";
const r=document.createElement("button");r.type="button";r.className="btn btn-primary";r.textContent="Seal it and open again";r.onclick=()=>{m.hidden=true;e.textContent="✉️"};m.append(document.createElement("br"),r)};
$("#xReset").onclick=()=>{if(!confirm("Erase all progress, including the 27 unlockables?"))return;try{localStorage.removeItem(KEY);localStorage.removeItem("anjali27-unlocked")}catch(e){}location.reload()};
scratch();status();
})();
