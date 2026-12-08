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


var SEED=["Wali + mchuzi wa kuku wa nyanya","Wali + mchuzi wa samaki wa nazi (light)","Wali + mchuzi wa minced meat (keema, mild)","Wali + mchuzi wa kuku wa kukaanga kisha kuchemsha","Wali plain + mboga","Adas + wali + carrots","Pilau ya nyama (beef pilau)","Pilau ya kuku","Pilau ya mboga (vegetable pilau)","Pilau ya samaki","Pasta ya minced meat (classic red sauce, mild)","Chicken chow mein pasta","Creamy chicken pasta (light milk)","Egg & veggie pasta","Maharage + ugali + shoga","Maharage + ugali + green beans","Chicken tikka wrap (kuku wa kuoka, mild masala, lettuce, yogurt sauce kidogo)","Egg & potato wrap","Tuna & sweetcorn wrap","Minced meat shawarma-style wrap","Supu ya kuku","Supu ya nyama (beef)","Supu ya adas (dal soup)","Supu ya mboga + viazi","Chapati + maharage","Ugali + sukuma wiki + mayai","Githeri (maize and beans)","Wali + maharage ya nazi","Egg fried rice with veggies","Viazi karai + kachumbari"];
function seedMeals(){if(S.mealsSeeded)return;SEED.forEach(function(n){addMeal(n);});S.mealsSeeded=1;save();}
function hasW(l,a){return a.some(function(w){return l.indexOf(w)>-1;});}
function prepFor(n){
 var l=String(n).toLowerCase(),t="45 min",s=[];
 var meat=hasW(l,["kuku","chicken","nyama","beef","samaki","fish","minced","keema"])&&l.indexOf("tuna")<0;
 if(l.indexOf("wrap")>-1||l.indexOf("shawarma")>-1){
  if(l.indexOf("egg")>-1){t="30 min";s=["Peel, dice and boil the potatoes for 10 to 12 minutes.","Fry a little onion, add the potatoes, then the beaten eggs. Salt and stir until set.","Wash and slice the lettuce.","Warm the wraps in a dry pan, fill, roll and serve."];}
  else if(l.indexOf("tuna")>-1){t="15 min";s=["Drain the tuna and sweetcorn into a bowl. Add a little yogurt, salt and pepper.","Wash and slice the lettuce.","Warm the wraps in a dry pan.","Fill, roll and serve. No cooking needed."];}
  else if(l.indexOf("minced")>-1||l.indexOf("shawarma")>-1){t="35 min";s=["Fry the onion, then add the minced meat with mild spices and salt. Cook about 15 minutes.","Mix the yogurt sauce and slice the lettuce.","Warm the wraps in a dry pan.","Fill, roll and serve."];}
  else{t="40 min";s=["Mix the chicken with yogurt, mild masala and salt. Leave for 10 minutes or more.","Fry or bake the chicken 15 to 20 minutes until cooked through.","Wash the lettuce and mix a little yogurt sauce.","Warm the wraps, fill, roll and serve."];}
 }else if(l.indexOf("pasta")>-1){
  t="35 min";
  var sauce=l.indexOf("minced")>-1?"Fry onion, add the mince, then tomatoes. Simmer 20 minutes for a mild red sauce.":l.indexOf("chow")>-1?"Stir-fry chicken strips with carrots and cabbage, add a little soy sauce.":l.indexOf("creamy")>-1?"Fry onion and garlic, cook the chicken pieces, then add light milk and simmer until creamy.":"Scramble the eggs with onion, then add chopped vegetables and cook until soft.";
  s=["Boil water with salt for the pasta.",sauce,"Cook the pasta about 10 minutes. Drain, keep a little pasta water.","Mix the pasta into the sauce and serve hot."];
 }else if(l.indexOf("pilau")>-1){
  t="1 hr 10 min";s=["Brown a lot of onion in oil.","Add pilau spice, salt and the meat, chicken, fish or vegetables. Cook until nearly tender (meat about 30 minutes, fish or vegetables 10).","Add washed rice and water, about 2 cups of water for each cup of rice.","Cover and cook on low heat for 20 minutes without stirring. Rest 5 minutes, then serve."];
 }else if(l.indexOf("supu")>-1){
  t=l.indexOf("nyama")>-1?"1 hr 15 min":l.indexOf("kuku")>-1?"50 min":l.indexOf("adas")>-1?"45 min":"40 min";
  s=["Put the meat, chicken or lentils in a pot with water, onion, garlic and salt.","Simmer until soft (beef about 1 hour, chicken 35 minutes, lentils 30 minutes).","Add potatoes, carrots or other vegetables for the last 15 to 20 minutes.","Add pepper and fresh coriander if you have it. Serve hot."];
 }else if(l.indexOf("chapati")>-1){
  t="1 hr";s=["Mix the chapati dough and rest it 20 minutes.","Put the beans on to simmer with onion and tomato.","Roll and cook the chapati one by one.","Taste the beans for salt and serve."];
 }else if(l.indexOf("githeri")>-1||l.indexOf("maharage")>-1){
  t="1 hr 30 min";s=["Beans take longest. Soak them overnight, or use beans you already boiled (then it is about 40 minutes).","Boil the beans until soft, about 1 hour.","Fry onion and tomato, add the beans (and coconut milk if you use it) and simmer 15 minutes."];
  if(l.indexOf("ugali")>-1)s.push("Make the ugali last: boil water, add flour and stir about 10 minutes.");
  if(l.indexOf("wali")>-1)s.push("Wash and cook the rice, about 20 minutes.");
 }else if(l.indexOf("adas")>-1){
  t="45 min";s=["Wash the lentils and boil with onion until soft, about 25 minutes.","Fry onion and tomato with a little cumin, then add to the lentils.","Wash and cook the rice, about 20 minutes.","Slice and cook the carrots. Serve together."];
 }else if(l.indexOf("ugali")>-1){
  t="30 min";s=["Wash and slice the greens (sukuma wiki or cabbage).","Fry onion and tomato, add the greens and cook about 8 minutes. Add eggs if you use them.","Boil water, add maize flour and stir hard for about 10 minutes.","Serve the ugali hot with the greens."];
 }else if(l.indexOf("fried rice")>-1){
  t="30 min";s=["Cook the rice ahead and let it cool (cold rice fries best).","Scramble the eggs and set them aside.","Fry onion and chopped vegetables, then add the rice and a little soy sauce.","Mix in the eggs and serve."];
 }else if(l.indexOf("viazi")>-1){
  t="40 min";s=["Peel and cut the potatoes. Boil 10 minutes.","Fry until golden with salt and a little turmeric.","Slice tomato and onion for kachumbari, add lemon and salt.","Serve together."];
 }else if(l.indexOf("plain")>-1){
  t="25 min";s=["Wash and cook the rice, about 20 minutes.","Wash and chop the mboga (greens).","Fry onion, add the greens and cook 8 to 10 minutes.","Serve together."];
 }else if(l.indexOf("wali")>-1){
  t="50 min";s=["Start the stew first: fry onion, add tomatoes, then the meat, chicken or fish. Simmer 25 to 30 minutes (fish and coconut need less).","Wash the rice and cook about 20 minutes.","Taste the stew for salt.","Serve the stew over the rice."];
 }else{
  s=["Check you have everything for this dish.","Start the slowest part first (meat, beans or rice).","Prepare the sides while it cooks.","Taste, add salt, and serve."];
 }
 if(meat)s.unshift("Take the meat out of the freezer in the morning, or thaw it in cold water now.");
 return {time:t,steps:s};
}
function dinnerCard(){
 var i=di(),t=String(S.menu[i]||"").trim(),n=(S.meals||[]).length;
 var h='<div class="card" style="--c:var(--td,#7a1a38)"><h2>Dinner tonight</h2>';
 if(t){
  var p=prepFor(t);
  h+='<div style="font-weight:800;font-size:24px;line-height:1.25;margin:2px 0 12px;color:var(--td,#7a1a38)">Today\u2019s dinner is '+esc(t)+'</div>'+
   '<details open><summary style="font-weight:700;cursor:pointer;padding:4px 0">Prep guide \u00B7 about '+esc(p.time)+'</summary><ol style="margin:8px 0 0;padding-left:22px">'+
   p.steps.map(function(x){return '<li style="margin:6px 0">'+esc(x)+'</li>';}).join("")+'</ol></details>'+
   '<div class="f"><button class="btn ghost" data-ta="shop">Shopping list</button><button class="btn ghost" data-ta="menu">Change menu</button></div>';
 }else{
  h+='<div class="mute">No dinner is planned for today yet.</div><div class="f"><button class="btn" data-ta="menu">Plan my menu</button><button class="btn ghost" data-ta="shop">Shopping list</button></div>';
 }
 h+='<div class="f"><input id="tmeal" placeholder="Add a meal your family eats"><button class="btn ghost" data-ta="addmeal" style="flex:0 0 auto">Add</button></div><div class="mute" style="margin-top:8px">'+n+' meals in My meals. Remove any in Settings, My meals.</div></div>';
 return h;
}

function view(){
 var dn=done(),n=0;
 var h=dinnerCard();
 h+=timerCard();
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
 var h='<div class="row"><button class="btn ghost" data-d="home" style="--c:var(--ink)">\u2039 Settings</button><button class="x" aria-label="Close" data-a="close">\u00D7</button></div><div style="margin-top:10px"><h2>My meals</h2><div class="mute">Your dinners. Add your own or tap \u00D7 to remove any. The ones not cooked for longest are first.</div><div class="f"><input id="mnew" placeholder="Add a dish"><button class="btn" data-ta="madd" style="flex:0 0 auto">Add</button></div>';
 var l=byOldest();
 if(!l.length)h+='<div class="empty">No dishes yet. Add one above.</div>';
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
 else if(a==="menu"){dr="menu";drawer();}
});

window.fwMarkUsed=markUsed;
seedMeals();
render();
})();
