const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const tg=window.Telegram?.WebApp; try{tg?.ready();tg?.expand();}catch(e){}
const screens=$$(".screen"), panels=$$(".panel-screen"); let replyTo="", pin="", timerId=null, seconds=0;
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2200)}
function openPanel(id){panels.forEach(x=>x.classList.remove("active"));$("#"+id).classList.add("active")}
function closePanel(id){$("#"+id).classList.remove("active")}
function time(){return new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
let p=0; const bootSteps=["INITIALIZING PRIVATE SESSION...","LOADING NEXUS CORE...","SYNCING INTERFACE...","CONNECTION READY..."];
const bootTimer=setInterval(()=>{p+=Math.floor(Math.random()*17)+8;if(p>100)p=100;$("#progress").style.width=p+"%";$("#bootText").textContent=bootSteps[Math.min(3,Math.floor(p/26))];if(p===100){clearInterval(bootTimer);setTimeout(()=>{$("#boot").classList.remove("active");$("#welcome").classList.add("active")},650)}},330);
$("#startBtn").onclick=()=>{const n=$("#name").value.trim()||tg?.initDataUnsafe?.user?.first_name||"Mehadi";localStorage.setItem("fesaName",n);$("#welcome").classList.remove("active");$("#chatScreen").classList.add("active");toast("PRIVATE SESSION CONNECTED");try{tg?.sendData(JSON.stringify({type:"connect",name:n,time:Date.now()}))}catch(e){}};
$("#name").value=localStorage.getItem("fesaName")||tg?.initDataUnsafe?.user?.first_name||"";
$("#attachBtn").onclick=()=>$("#attachModal").classList.add("show");$("#attachModal").onclick=e=>{if(e.target.id==="attachModal")e.currentTarget.classList.remove("show")};
$("#profileBtn").onclick=()=>openPanel("settingsScreen");$("#backBtn").onclick=()=>openPanel("settingsScreen");
$$("[data-close]").forEach(b=>b.onclick=()=>closePanel(b.dataset.close));
$("#voiceBtn").onclick=()=>{$("#attachModal").classList.remove("show");openPanel("voiceScreen")};
$('[data-action="gallery"]').onclick=()=>{$("#attachModal").classList.remove("show");openPanel("galleryScreen")};
$("#lockBtn").onclick=()=>openPanel("lockScreen");$("#themeBtn").onclick=()=>openPanel("themeScreen");$("#searchBtn").onclick=()=>openPanel("searchScreen");$("#timelineBtn").onclick=()=>openPanel("timelineScreen");$("#disappearBtn").onclick=()=>openPanel("disappearScreen");$("#commandBtn").onclick=()=>openPanel("commandScreen");
$(".reaction-target").oncontextmenu=e=>{e.preventDefault();$("#reactionModal").classList.add("show")};
$(".reaction-target").onclick=()=>{replyTo="Great to hear that! Keep focusing on your goals.";$("#replyText").textContent=replyTo;$("#replyBox").classList.add("show")};
$("#reactionModal").onclick=e=>{if(e.target.tagName==="BUTTON"){toast("Reaction added "+e.target.textContent);e.currentTarget.classList.remove("show")}else if(e.target.id==="reactionModal")e.currentTarget.classList.remove("show")};
$("#closeReply").onclick=()=>{$("#replyBox").classList.remove("show");replyTo=""};
function sendMessage(){
 const input=$("#message"), text=input.value.trim(); if(!text)return;
 const a=document.createElement("article");a.className="msg me";a.innerHTML=`<div class="bubble">${replyTo?`<div style="border-left:2px solid var(--p);padding-left:7px;color:var(--muted);font-size:9px;margin-bottom:6px">${replyTo}</div>`:""}${text.replace(/[<>]/g,"")}<footer>${time()} <em>✓✓</em></footer></div>`;
 $("#chat").insertBefore(a,$("#typing"));input.value="";$("#replyBox").classList.remove("show");replyTo="";$("#chat").scrollTop=$("#chat").scrollHeight;
 try{tg?.sendData(JSON.stringify({type:"message",text,time:Date.now()}))}catch(e){}
 $("#typing").style.display="block";setTimeout(()=>{$("#typing").style.display="none";autoReply(text)},1100);
}
function autoReply(text){const replies=text.toLowerCase().includes("salam")?["Wa Alaikum Assalam 🤝"]:["Message received. Stay focused and keep moving forward. 🚀","Great! FESA is with you. 🔥","Thank you for connecting through FESA Nexus."];const r=replies[Math.floor(Math.random()*replies.length)];const a=document.createElement("article");a.className="msg ceo";a.innerHTML=`<div class="who">MD MEHADI SARKAR</div><div class="bubble">${r}<footer>${time()}</footer></div>`;$("#chat").insertBefore(a,$("#typing"));$("#chat").scrollTop=$("#chat").scrollHeight}
$("#sendBtn").onclick=sendMessage;$("#message").onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage()}};
for(let i=1;i<=9;i++){const b=document.createElement("button");b.textContent=i;b.onclick=()=>addPin(String(i));$("#keypad").appendChild(b)}let zero=document.createElement("button");zero.textContent="0";zero.onclick=()=>addPin("0");$("#keypad").append(document.createElement("span"),zero);
function addPin(n){if(pin.length<4)pin+=n;$$(".dots i").forEach((d,i)=>d.classList.toggle("fill",i<pin.length));if(pin.length===4)setTimeout(()=>{if(pin==="1212"){closePanel("lockScreen");toast("PRIVACY LOCK OPEN")}else{toast("WRONG PIN • DEMO PIN 1212")}pin="";$$(".dots i").forEach(d=>d.classList.remove("fill"))},250)}
$$(".themes button").forEach(b=>b.onclick=()=>{document.body.dataset.theme=b.dataset.theme;$$(".themes button").forEach(x=>x.classList.remove("active"));b.classList.add("active");b.querySelector("small")?.remove();const s=document.createElement("small");s.textContent="Active";b.appendChild(s);localStorage.setItem("fesaTheme",b.dataset.theme);toast(b.dataset.theme.toUpperCase()+" THEME ACTIVE")});
const savedTheme=localStorage.getItem("fesaTheme");if(savedTheme){document.body.dataset.theme=savedTheme}
const messages=["Keep focusing on your goals.","Yes Sir, In Sha Allah 💪","Big goals require strong mindset.","My goal is to make FESA Number 1.","We will achieve bigger goals together."];
$("#searchInput").oninput=e=>{const q=e.target.value.trim().toLowerCase(), arr=q?messages.filter(x=>x.toLowerCase().includes(q)):[];$("#resultCount").textContent=arr.length+" results found";$("#results").innerHTML=arr.map((x,i)=>`<div class="result"><b>${i%2?"You":"MD MEHADI SARKAR"}</b><p>${x.replace(new RegExp(q,"ig"),m=>`<mark>${m}</mark>`)}</p></div>`).join("")};
$("#micBtn").onclick=()=>{if(timerId){clearInterval(timerId);timerId=null;toast("VOICE RECORDING PAUSED");return}timerId=setInterval(()=>{seconds++;$("#timer").textContent=Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")},1000);toast("RECORDING...")};
$$(".commands button").forEach(b=>b.onclick=()=>{const c=b.dataset.cmd;if(c==="/lock")openPanel("lockScreen");if(c==="/theme")openPanel("themeScreen");if(c==="/status")toast("CONNECTION EXCELLENT • 32ms");if(c==="/clear")clearChat();if(c==="/export")exportChat()});
$("#clearBtn").onclick=clearChat;
function clearChat(){if(confirm("Clear conversation?")){$$("#chat .msg,#chat .voice").forEach(x=>x.remove());toast("CONVERSATION CLEARED")}}
function exportChat(){const txt=$$("#chat .bubble").map(x=>x.innerText).join("\n\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/plain"}));a.download="FESA-Connect-V12-Chat.txt";a.click();toast("CHAT EXPORTED")}
document.addEventListener("visibilitychange",()=>{if(document.hidden)document.title="Private Session";else document.title="FESA Connect V12 — Nexus"});
