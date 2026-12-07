/* Today screen for Family Wallet. Add this file next to index.html. */
(function(){
var TASKS=[
 {id:"kitchen",t:"Kitchen reset",h:"10 minutes: dishes, counters, floor spots"},
 {id:"clutter",t:"Clutter sweep, whole house",h:"10 minutes: put things back where they live"},
 {id:"bedroom",t:"Bedroom and laundry reset",h:"Make the bed, start or fold one load"}
];
var css=document.createElement("style");
css.textContent="main{padding-bottom:110px!important}nav#nav{position:fixed;left:0;right:0;bottom:0;margin:0;gap:0;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));z-index:5}nav#nav button,nav#nav button.on[data-t]{border:0;background:none;color:var(--mute);font:700 12px Nunito,sans-serif;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:0}nav#nav button span{font-size:22px;line-height:1}nav#nav button.on[data-t]{color:var(--td,#7a1a38)}button[data-a=drawer]{--c:#7a1a38!important}.tk{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:14px;margin-bottom:10px;font:inherit}.tk .bx{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--td,#7a1a38);display:grid;place-items:center;color:transparent;font-weight:700}.tk.done .bx{background:var(--food);border-color:var(--food);color:#fff}.tk.done b{text-decoration:line-through;opacity:.7}.tk:focus-visible{outline:3px solid var(--td,#7a1a38);outline-offset:2px}.winm{background:var(--wishsoft);color:var(--wish);font-weight:700;text-align:center;border-radius:16px;padding:14px;margin-bottom:10px}";
document.head.appendChild(css);

function dk(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function di(){return (new Date().getDay()+6)%7;}
function done(){if(!S.tday||S.tday.d!==dk())S.tday={d:dk(),done:{}};return S.tday.done;}

function view(){
 var dn=done(),n=0,meals=S.meals||[],i=di();
 var h='<div class="card" style="--c:var(--td,#7a1a38)"><h2>Dinner tonight</h2>'+
  '<input data-m="'+i+'" value="'+esc(S.menu[i]||"")+'" placeholder="What is for dinner?" aria-label="Tonight\'s dinner">'+
  '<div class="f"><button class="btn" data-ta="pick">Pick one for me</button><button class="btn ghost" data-ta="shop">Shopping list</button></div>'+
  '<div class="f"><input id="tmeal" placeholder="Add a meal your family eats"><button class="btn ghost" data-ta="addmeal" style="flex:0 0 auto">Add</button></div>'+
  '<div class="mute" style="margin-top:8px">'+(meals.length?meals.length+" meals in your rotation":"Add a few meals, then tap Pick one for me.")+'</div></div>';
 h+=chips()+timerCard();
 h+='<h2 style="margin:18px 0 10px">Three things for today</h2>';
 TASKS.forEach(function(t){
  if(dn[t.id])n++;
  h+='<button class="tk'+(dn[t.id]?" done":"")+'" data-ta="task" data-id="'+t.id+'" aria-pressed="'+(dn[t.id]?"true":"false")+'"><span class="bx">\u2713</span><span><b>'+esc(t.t)+'</b><br><span class="mute">'+esc(t.h)+'</span></span></button>';
 });
 if(n===TASKS.length)h+='<div class="winm">All three done. The house is in good shape today.</div>';
 return h+'<div class="mute">A missed day starts fresh tomorrow. No streaks to break.</div>';
}

function dk2(){var t=S.theme||"auto";return t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);}
function applyDay(){var k=S.colors&&S.colors.today;var p=PAL[k];document.documentElement.style.setProperty("--td",p?(dk2()?p[2]:p[0]):(dk2()?"#f0a3bb":"#7a1a38"));}
function sw(attr,id,cur){return '<div class="sw">'+Object.keys(PAL).map(function(c){return '<button type="button" class="swb'+(cur===c?" sel":"")+'" aria-label="'+c+'" data-ta="'+attr+'" data-id="'+id+'" data-c="'+c+'" style="background:'+PAL[c][0]+'"></button>';}).join("")+'</div>';}
function colorBoxes(){
 document.querySelectorAll("#v .card").forEach(function(c){
  var del=c.querySelector("[data-a=delkid]");if(!del)return;
  var id=del.dataset.id,k=S.boxcol&&S.boxcol[id],p=PAL[k];if(!p)return;
  var col=dk2()?p[2]:p[0];
  c.style.setProperty("--c",col);c.style.borderLeft="8px solid "+col;
  var big=c.querySelector(".big");if(big)big.style.color=col;
 });
}
var _d=drawer;
drawer=function(){
 if(dr==="mymeals"){mealsDrawer();return;}
 _d();applyDay();
 if(dr==="home"){var mb=document.querySelector("#dr button[data-d=menu]");if(mb&&!document.querySelector("#dr button[data-d=mymeals]"))mb.insertAdjacentHTML("afterend",'<button class="btn set" data-d="mymeals">\uD83C\uDF7D My meals</button>');}
 attachMeals();
 if(dr!=="colors")return;
 var box=document.querySelector("#dr > div:last-child");if(!box)return;
 box.querySelectorAll("b").forEach(function(b){if(b.textContent.indexOf("boxes")>-1)b.textContent=b.textContent.replace("boxes","pocket");});
 var h='<div class="card"><b>My Day</b>'+sw("dcol","today",(S.colors&&S.colors.today)||"wine")+'</div>';
 S.boxes.forEach(function(x){h+='<div class="card"><b>Pocket: '+esc(x.name)+'</b>'+sw("kcol",x.id,S.boxcol&&S.boxcol[x.id])+'</div>';});
 box.insertAdjacentHTML("beforeend",h);
};
var _p=pinAct;
pinAct=async function(a){
 if(a==="pinok"&&lk.mode==="set"){
  var i=document.getElementById("pin"),v=i?i.value:"";
  if(v.length>=6){lk={mode:"again",first:v,changing:lk.changing,rec:lk.rec,msg:""};lockUI();return;}
  lk.msg="Use at least 6 characters.";lockUI();return;
 }
 return _p(a);
};
var _l=lockUI;
lockUI=function(){
 _l();
 document.querySelectorAll("#lock .mute").forEach(function(e){if(e.textContent.indexOf("with letters and numbers")>-1)e.textContent="At least 6 characters. Numbers are fine.";});
 document.querySelectorAll("#lock .bad").forEach(function(e){if(e.textContent.indexOf("stronger")>-1)e.textContent="Please choose a new password.";});
};
/* ---- meals memory ---- */
function low(x){return String(x).trim().toLowerCase();}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addMeal(n){n=String(n).trim();if(!n)return;S.meals=S.meals||[];if(!S.meals.some(function(x){return low(x)===low(n);}))S.meals.push(n);}
function usedOn(n){return S.mealUsed&&S.mealUsed[low(n)];}
function ago(n){var u=usedOn(n);if(!u)return "not cooked yet";var df=Math.round((new Date(iso(new Date())+"T12:00:00")-new Date(u+"T12:00:00"))/864e5);if(df<0)return "planned this week";if(df===0)return "today";if(df===1)return "yesterday";if(df<14)return df+" days ago";return Math.round(df/7)+" weeks ago";}
function byOldest(){var a=(S.meals||[]).map(function(n,i){return {n:n,i:i,u:usedOn(n)||"0000"};});a.sort(function(x,y){return x.u<y.u?-1:x.u>y.u?1:0;});return a;}
function markUsed(n,idx){S.mealUsed=S.mealUsed||{};var d=new Date();d.setDate(d.getDate()-(di()-idx));S.mealUsed[low(n)]=iso(d);}
function attachMeals(){
 var dl=document.getElementById("mealsList");
 if(!dl){dl=document.createElement("datalist");dl.id="mealsList";document.body.appendChild(dl);}
 dl.innerHTML=(S.meals||[]).map(function(n){return '<option value="'+esc(n)+'">';}).join("");
 document.querySelectorAll("input[data-m]").forEach(function(i){i.setAttribute("list","mealsList");});
}
function mealsDrawer(){
 document.getElementById("ov").classList.add("open");
 var d=document.getElementById("dr");d.classList.add("open");
 var h='<div class="row"><button class="btn ghost" data-d="home" style="--c:var(--ink)">\u2039 Settings</button><button class="x" aria-label="Close" data-a="close">\u00D7</button></div><div style="margin-top:10px"><h2>My meals</h2><div class="mute">Every dish you write in the menu is saved here. The ones you have not cooked for longest are first.</div><div class="f"><input id="mnew" placeholder="Add a dish"><button class="btn" data-ta="madd" style="flex:0 0 auto">Add</button></div>';
 var l=byOldest();
 if(!l.length)h+='<div class="empty">No dishes yet. Write your menu and they will appear here.</div>';
 l.forEach(function(x){h+='<div class="cat"><div class="row"><span><b>'+esc(x.n)+'</b><br><span class="mute">'+ago(x.n)+'</span></span><button class="x" aria-label="Delete" data-ta="mdel" data-i="'+x.i+'">\u00D7</button></div></div>';});
 d.innerHTML=h+'</div>';
}
document.addEventListener("change",function(e){
 var el=e.target;
 if(el.dataset&&el.dataset.m!==undefined){var v=el.value.trim();if(v){addMeal(v);markUsed(v,+el.dataset.m);save();attachMeals();}}
});
/* ---- timer ---- */
var TM={len:600,left:600,end:0,run:false,ctx:null};
function fmt(s){var m=Math.floor(s/60),x=s%60;return m+":"+(x<10?"0":"")+x;}
function tmUI(){var e=document.getElementById("tmr"),b=document.getElementById("tgo");if(e)e.textContent=fmt(TM.left);if(b)b.textContent=TM.run?"Pause":(TM.left===0?"Done":"Start");}
function beep(){try{var c=TM.ctx;if(!c)return;for(var i=0;i<3;i++){var o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=0.2;o.start(c.currentTime+i*0.4);o.stop(c.currentTime+i*0.4+0.25);}}catch(e){}try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,300]);}catch(e){}}
setInterval(function(){if(!TM.run)return;TM.left=Math.max(0,Math.ceil((TM.end-Date.now())/1000));if(TM.left===0){TM.run=false;beep();}tmUI();},400);
function timerCard(){
 return '<div class="card" style="--c:var(--td,#7a1a38)"><h2>Timer</h2><div class="big" id="tmr">'+fmt(TM.left)+'</div>'+
 '<div class="f"><button class="btn ghost" data-ta="tset" data-m="5">5 min</button><button class="btn ghost" data-ta="tset" data-m="10">10 min</button><button class="btn ghost" data-ta="tset" data-m="15">15 min</button></div>'+
 '<div class="f"><button class="btn" id="tgo" data-ta="tgo">'+(TM.run?"Pause":(TM.left===0?"Done":"Start"))+'</button><button class="btn ghost" data-ta="treset">Reset</button></div></div>';
}
function chips(){
 var l=byOldest().slice(0,5);if(!l.length)return "";
 var h='<div class="card" style="--c:var(--td,#7a1a38)"><h2>Not cooked for a while</h2><div class="mute">Tap one to make it tonight\'s dinner.</div>';
 l.forEach(function(x){h+='<button class="tk" data-ta="usem" data-i="'+x.i+'" style="margin:8px 0 0"><span><b>'+esc(x.n)+'</b><br><span class="mute">'+ago(x.n)+'</span></span></button>';});
 return h+'</div>';
}
var _r=render;
render=function(){
 var t=tab;
 if(t==="today")tab="food";
 _r();
 tab=t;
 var tabs=[["food","Bills","\uD83C\uDFE0"],["today","My Day","\u2600\uFE0F"],["kids","Funds","\uD83D\uDCBC"],["boxes","Pocket","\uD83E\uDDD2"],["wish","Wishes","\uD83C\uDF81"]];
 document.getElementById("nav").innerHTML=tabs.map(function(x){return '<button data-t="'+x[0]+'" class="'+(t===x[0]?"on":"")+'"><span>'+x[2]+'</span>'+x[1]+'</button>';}).join("");
 applyDay();
 if(t==="boxes")colorBoxes();
 if(t==="boxes")document.querySelectorAll("#v h2").forEach(function(h){if(h.textContent.indexOf("boxes")>-1)h.textContent=h.textContent.replace("boxes","pocket");});
 if(t==="today"){document.getElementById("v").innerHTML=view();attachMeals();}
};

document.addEventListener("click",function(e){
 var b=e.target.closest("[data-ta]");if(!b)return;
 var a=b.dataset.ta;
 if(a==="task"){var d=done();d[b.dataset.id]=!d[b.dataset.id];save();render();}
 else if(a==="pick"){
  var ml=byOldest();
  if(!ml.length){var inp=document.getElementById("tmeal");if(inp)inp.focus();return;}
  var pk=ml[Math.floor(Math.random()*Math.min(3,ml.length))].n;
  S.menu[di()]=pk;markUsed(pk,di());save();render();
 }
 else if(a==="addmeal"){
  var el=document.getElementById("tmeal"),v=el?el.value.trim():"";
  if(v){addMeal(v);save();render();}
 }
 else if(a==="dcol"){S.colors=S.colors||{};S.colors.today=b.dataset.c;save();drawer();}
 else if(a==="kcol"){S.boxcol=S.boxcol||{};S.boxcol[b.dataset.id]=b.dataset.c;save();drawer();}
 else if(a==="usem"){var nm=(S.meals||[])[+b.dataset.i];if(nm){S.menu[di()]=nm;markUsed(nm,di());save();render();}}
 else if(a==="madd"){var ni=document.getElementById("mnew"),nv=ni?ni.value.trim():"";if(nv){addMeal(nv);save();mealsDrawer();}}
 else if(a==="mdel"){(S.meals||[]).splice(+b.dataset.i,1);save();mealsDrawer();}
 else if(a==="tset"){TM.run=false;TM.len=+b.dataset.m*60;TM.left=TM.len;render();}
 else if(a==="treset"){TM.run=false;TM.left=TM.len;render();}
 else if(a==="tgo"){
  try{if(!TM.ctx)TM.ctx=new (window.AudioContext||window.webkitAudioContext)();if(TM.ctx.resume)TM.ctx.resume();}catch(x){}
  if(TM.run){TM.left=Math.max(0,Math.ceil((TM.end-Date.now())/1000));TM.run=false;}
  else{if(TM.left===0)TM.left=TM.len;TM.end=Date.now()+TM.left*1000;TM.run=true;}
  tmUI();
 }
 else if(a==="shop"){dr="shop";drawer();}
});

render();
})();
