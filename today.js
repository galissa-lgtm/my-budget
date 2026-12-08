/* Family Wallet add-on: bottom bar, My Day, My meals, menu picker, grocery sync, timer, calculator. */
(function(){
var TASKS=[
 {id:"kitchen",t:"Kitchen reset",h:"10 minutes: dishes, counters, floor spots"},
 {id:"clutter",t:"Clutter sweep, whole house",h:"10 minutes: put things back where they live"},
 {id:"bedroom",t:"Bedroom and laundry reset",h:"Make the bed, start or fold one load"}
];
var CATS=["Rice","Pasta","Beans & lentils","Wraps","Soups","Chapati & mandazi","Easy & leftovers","Other"];
var PREP={
 "Rice":["Wash the rice and leave it in water.","Chop the onions and tomatoes.","Cut and season the meat, chicken or fish."],
 "Pilau":["Wash the rice.","Slice the onions.","Season the meat with pilau spice and garlic."],
 "Pasta":["Chop the vegetables.","Put the water on to boil.","Get the sauce ingredients ready."],
 "Beans & lentils":["Rinse the beans or lentils (soak them if needed).","Chop the onions and tomatoes.","Wash and cut the greens."],
 "Wraps":["Wash and dry the lettuce.","Season the filling.","Take out the wraps."],
 "Soups":["Put the pot on early.","Cut the meat and vegetables.","Peel the potatoes."],
 "Chapati & mandazi":["Measure the flour and sugar.","Get the oil ready.","Make the dough and let it rest."],
 "Easy & leftovers":["Take out the leftovers.","Warm them up.","Add fresh vegetables."],
 "Other":["Take out the ingredients.","Chop what needs chopping."]
};
var DEF=[
["Wali + mchuzi wa kuku wa nyanya","Rice","rice,chicken,onions,tomatoes,garlic,cooking oil"],
["Wali + mchuzi wa samaki wa nazi (light)","Rice","rice,fish,coconut milk,onions,tomatoes,cooking oil"],
["Wali + mchuzi wa minced meat (keema mild)","Rice","rice,minced meat,onions,tomatoes,garlic,cooking oil"],
["Wali + mchuzi wa kuku wa kukaanga kisha kuchemsha","Rice","rice,chicken,onions,tomatoes,garlic,cooking oil"],
["Pilau ya nyama (beef pilau)","Rice","rice,meat,pilau spice,onions,garlic,cooking oil"],
["Pilau ya kuku","Rice","rice,chicken,pilau spice,onions,garlic,cooking oil"],
["Pilau ya mboga (vegetable pilau)","Rice","rice,carrots,pilau spice,onions,garlic,cooking oil"],
["Pilau ya samaki","Rice","rice,fish,pilau spice,onions,garlic,cooking oil"],
["Pasta ya minced meat (classic red sauce, mild)","Pasta","pasta,minced meat,tomatoes,onions,garlic,cooking oil"],
["Chicken chow mein pasta","Pasta","pasta,chicken,carrots,onions,garlic,cooking oil"],
["Creamy chicken pasta (light milk)","Pasta","pasta,chicken,milk,onions,garlic"],
["Egg & veggie pasta","Pasta","pasta,eggs,carrots,onions,tomatoes,cooking oil"],
["Maharage + ugali + shoga","Beans & lentils","beans,maize flour,greens,onions,tomatoes,cooking oil"],
["Maharage + ugali + green beans","Beans & lentils","beans,maize flour,green beans,onions,tomatoes,cooking oil"],
["Adas + wali + carrots","Beans & lentils","lentils,rice,carrots,onions,tomatoes,cooking oil"],
["Chicken tikka wrap","Wraps","chicken,wraps,lettuce,yogurt,onions"],
["Egg & potato wrap","Wraps","eggs,potatoes,wraps,lettuce,yogurt"],
["Tuna & sweetcorn wrap","Wraps","tuna,sweetcorn,wraps,lettuce,yogurt"],
["Minced meat shawarma-style wrap","Wraps","minced meat,wraps,lettuce,tomatoes,yogurt"],
["Supu ya kuku","Soups","chicken,potatoes,carrots,onions,garlic"],
["Supu ya nyama (beef)","Soups","meat,potatoes,carrots,onions,garlic"],
["Supu ya adas (dal soup)","Soups","lentils,carrots,onions,tomatoes,garlic"],
["Supu ya mboga + viazi","Soups","potatoes,carrots,cabbage,onions,garlic"],
["Leftovers / wali plain + mboga","Easy & leftovers","rice,spinach"],
["Simple meal / leftovers","Easy & leftovers",""]
];
var SUG=[
["Wali + beef curry (mchuzi wa nyama)","Rice","rice,meat,onions,tomatoes,garlic,cooking oil"],
["Wali + chicken curry (mild)","Rice","rice,chicken,onions,tomatoes,garlic,cooking oil"],
["Wali wa nazi + samaki","Rice","rice,fish,coconut milk,onions,cooking oil"],
["Biryani ya kuku","Rice","rice,chicken,yogurt,onions,garlic,cooking oil"],
["Vegetable fried rice with egg","Rice","rice,eggs,carrots,onions,cooking oil"],
["Wali + mchuzi wa mayai (egg curry)","Rice","rice,eggs,onions,tomatoes,cooking oil"],
["Pasta ya tuna","Pasta","pasta,tuna,tomatoes,onions,cooking oil"],
["Spaghetti bolognese","Pasta","pasta,minced meat,tomatoes,onions,garlic"],
["Macaroni cheese (light)","Pasta","pasta,milk,cheese"],
["Pasta ya kuku na mboga","Pasta","pasta,chicken,carrots,onions,cooking oil"],
["Githeri","Beans & lentils","beans,maize,onions,tomatoes,cooking oil"],
["Ndengu + chapati","Beans & lentils","green grams,wheat flour,onions,tomatoes,cooking oil"],
["Ugali + sukuma wiki + eggs","Beans & lentils","maize flour,greens,eggs,onions,tomatoes,cooking oil"],
["Chicken & avocado wrap","Wraps","chicken,avocado,wraps,lettuce,yogurt"],
["Beef & veggie wrap","Wraps","meat,wraps,lettuce,tomatoes,carrots"],
["Supu ya maharage","Soups","beans,potatoes,carrots,onions,garlic"],
["Supu ya nyanya (tomato soup)","Soups","tomatoes,onions,garlic,bread"],
["Chapati + maharage","Chapati & mandazi","wheat flour,beans,onions,tomatoes,cooking oil"],
["Chapati + mayai","Chapati & mandazi","wheat flour,eggs,onions,cooking oil"],
["Mandazi + chai","Chapati & mandazi","wheat flour,sugar,coconut milk,milk,tea leaves,cooking oil"],
["Pancakes + eggs","Chapati & mandazi","wheat flour,eggs,milk,sugar"],
["Omelette + salad","Easy & leftovers","eggs,tomatoes,cucumber,onions"],
["Sandwiches + fruit","Easy & leftovers","bread,eggs,bananas"]
];

var css=document.createElement("style");
css.textContent="main{padding-bottom:110px!important}"+
"nav#nav{position:fixed;left:0;right:0;bottom:0;margin:0;gap:0;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));z-index:5}"+
"nav#nav button,nav#nav button.on[data-t]{border:0;background:none;color:var(--mute);font:700 12px Nunito,sans-serif;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:0}"+
"nav#nav button span{font-size:22px;line-height:1}"+
"nav#nav button.on[data-t]{color:var(--td,#7a1a38)}"+
"button[data-a=drawer]{--c:#7a1a38!important}"+
".tk{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:14px;margin-bottom:10px;font:inherit}"+
".tk .bx{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid var(--td,#7a1a38);display:grid;place-items:center;color:transparent;font-weight:700}"+
".tk.done .bx{background:var(--food);border-color:var(--food);color:#fff}"+
".tk.done b{text-decoration:line-through;opacity:.7}"+
".tk:focus-visible{outline:3px solid var(--td,#7a1a38);outline-offset:2px}"+
".winm{background:var(--wishsoft);color:var(--wish);font-weight:700;text-align:center;border-radius:16px;padding:14px;margin-bottom:10px}"+
".lnk{display:block;text-align:center;text-decoration:none}"+
".tbl{width:100%;border-collapse:collapse;margin-top:8px}.tbl th{text-align:left;background:var(--track);padding:8px;font-size:14px}.tbl td{padding:8px;border-top:1px solid var(--line);font-size:15px;vertical-align:middle}"+
".acc{display:flex;justify-content:space-between;align-items:center;width:100%;padding:12px 4px;margin-top:6px;background:none;border:0;border-top:1px solid var(--line);color:var(--ink);font:inherit;text-align:left}"+
".arr{font-size:20px;color:var(--ink);line-height:1}a.acc{text-decoration:none}.acc.ch{padding-left:16px;font-weight:600}"+
".lb{background:none;border:0;color:var(--td,#7a1a38);font:700 15px Nunito,sans-serif;text-decoration:underline;padding:4px 6px}"+
"#calc{position:fixed;right:12px;bottom:calc(144px + env(safe-area-inset-bottom,0px));width:224px;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:8px;z-index:50;box-shadow:0 6px 24px rgba(0,0,0,.28)}"+
"#calc .cb{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13px;color:var(--mute);margin-bottom:4px}"+
"#calc .cb button{background:none;border:0;font-size:22px;line-height:1;color:var(--mute);padding:0 6px}"+
"#calc .scr{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:6px 8px;text-align:right;font:700 22px Fraunces,Georgia,serif;overflow:auto;margin-bottom:6px}"+
"#calc .g{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}"+
"#calc .g button{padding:9px 0;font:700 16px Nunito,sans-serif;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}"+
"#calc .g button.op{background:var(--td,#7a1a38);color:#fff;border-color:transparent}"+
"#fab{position:fixed;right:14px;bottom:calc(88px + env(safe-area-inset-bottom,0px));width:46px;height:46px;border-radius:50%;border:0;background:var(--td,#7a1a38);display:grid;place-items:center;z-index:6;box-shadow:0 4px 14px rgba(0,0,0,.3)}";
document.head.appendChild(css);

function low(x){return String(x==null?"":x).trim().toLowerCase();}
function dk(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function di(){return (new Date().getDay()+6)%7;}
function done(){if(!S.tday||S.tday.d!==dk())S.tday={d:dk(),done:{}};return S.tday.done;}

/* ---- meal book ---- */
function gc(n){n=low(n);
 if(/wrap|shawarma|sandwich/.test(n))return "Wraps";
 if(/pasta|spaghetti|macaroni|lasagn|noodle|chow/.test(n))return "Pasta";
 if(/supu|soup/.test(n))return "Soups";
 if(/chapati|chapo|mandazi|maandazi|pancake/.test(n))return "Chapati & mandazi";
 if(/rice|wali|pilau|biryani/.test(n))return "Rice";
 if(/maharage|ugali|adas|lentil|bean|githeri|ndengu/.test(n))return "Beans & lentils";
 if(/leftover/.test(n))return "Easy & leftovers";
 return "Other";}
function ens(){
 if(!S.book){S.book=DEF.map(function(d){return {n:d[0],c:d[1],ing:d[2]?d[2].split(","):[]};});}
 if(!S.bookv||S.bookv<3){
  S.bookv=3;
  S.book.forEach(function(x){if(x.c==="Rice & stew"||x.c==="Pilau")x.c="Rice";if(x.c==="Other")x.c=gc(x.n);});
  SUG.forEach(function(d){if(!S.book.some(function(x){return low(x.n)===low(d[0]);}))S.book.push({n:d[0],c:d[1],ing:d[2]?d[2].split(","):[],s:1});});
  (S.menu||[]).forEach(function(t){t=String(t||"").trim();if(t&&!S.book.some(function(x){return low(x.n)===low(t);}))S.book.push({n:t,c:gc(t),ing:[]});});
  save();
 }
 if(S.meals&&S.meals.length){S.meals.forEach(function(n){addMeal(n);});S.meals=[];save();}
}
function addMeal(n,c,ing){n=String(n).trim();if(!n)return;if(!S.book)S.book=[];
 if(S.book.some(function(x){return low(x.n)===low(n);}))return;
 S.book.push({n:n,c:c||gc(n),ing:ing||[]});}
function findDish(t){t=low(t);if(!t)return null;ens();var b=S.book,i;
 for(i=0;i<b.length;i++)if(low(b[i].n)===t)return b[i];
 for(i=0;i<b.length;i++){var n=low(b[i].n);if(n.indexOf(t)>-1||t.indexOf(n)>-1)return b[i];}
 return null;}
function usedOn(n){return S.mealUsed&&S.mealUsed[low(n)];}
function ago(n){var u=usedOn(n);if(!u)return "not cooked yet";var df=Math.round((new Date(iso(new Date())+"T12:00:00")-new Date(u+"T12:00:00"))/864e5);
 if(df<0)return "planned this week";if(df===0)return "today";if(df===1)return "yesterday";if(df<14)return df+" days ago";return Math.round(df/7)+" weeks ago";}
function byOldest(){ens();var a=S.book.map(function(x,i){return {n:x.n,c:x.c,i:i,u:usedOn(x.n)||"0000"};});
 a.sort(function(x,y){return x.u<y.u?-1:x.u>y.u?1:0;});return a;}
function markUsed(n,idx){S.mealUsed=S.mealUsed||{};var d=new Date();d.setDate(d.getDate()-(di()-idx));S.mealUsed[low(n)]=iso(d);}
function catOf(j){var d=findDish(S.menu[j]);return d?d.c:null;}
function pickDish(day,excl){
 var av=[];[day-1,day+1].forEach(function(j){if(j>=0&&j<7){var c=catOf(j);if(c)av.push(c);}});
 var cnt={};for(var j=0;j<7;j++){if(j===day)continue;var c2=catOf(j);if(c2)cnt[c2]=(cnt[c2]||0)+1;}
 var all=byOldest().filter(function(x){return x.c!=="Easy & leftovers"&&excl.indexOf(low(x.n))<0;});
 var l=all.filter(function(x){return av.indexOf(x.c)<0;});if(!l.length)l=all;
 l.sort(function(a,b){return ((cnt[a.c]||0)-(cnt[b.c]||0))||(a.u<b.u?-1:a.u>b.u?1:0);});
 return l.length?l[Math.floor(Math.random()*Math.min(4,l.length))]:null;
}
function optGroups(){ens();var h="";CATS.forEach(function(c){var o="";S.book.forEach(function(x,i){if(x.c===c)o+='<option value="'+i+'">'+esc(x.n)+'</option>';});if(o)h+='<optgroup label="'+esc(c)+'">'+o+'</optgroup>';});return h;}
function setDay(i,d){S.menu[i]=d.n;markUsed(d.n,i);syncShop();save();}
function syncShop(){
 ens();var need={};
 S.menu.forEach(function(t){var d=findDish(t);if(d)d.ing.forEach(function(g){if(!need[low(g)])need[low(g)]=g;});});
 S.shop=(S.shop||[]).filter(function(x){return !x.a||need[low(x.name)]||x.done||parseFloat(x.price)>0;});
 Object.keys(need).forEach(function(k){
  if(S.shop.some(function(x){return low(x.name)===k;}))return;
  S.shop.push({id:uid(),name:need[k],price:"",cat:guess(k),done:false,a:1});
 });
}
function attachMeals(){
 ens();var dl=document.getElementById("mealsList");
 if(!dl){dl=document.createElement("datalist");dl.id="mealsList";document.body.appendChild(dl);}
 dl.innerHTML=S.book.map(function(x){return '<option value="'+esc(x.n)+'">';}).join("");
 document.querySelectorAll("input[data-m]").forEach(function(i){i.setAttribute("list","mealsList");});
}
var OPEN={},PK={day:null,open:null};
var DN=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
function pickerHTML(day){
 ens();var h='<div style="margin-top:8px">';
 CATS.forEach(function(c){
  var l=[];S.book.forEach(function(x,i){if(x.c===c)l.push(i);});if(!l.length)return;
  h+='<button class="acc" data-ta="pcat" data-id="'+esc(c)+'"><span><b>'+esc(c)+'</b></span><span class="arr">'+(PK.open===c?"\u25BE":"\u25B8")+'</span></button>';
  if(PK.open===c)l.forEach(function(i){h+='<button class="acc ch" data-ta="choose" data-i="'+i+'" data-day="'+day+'">'+esc(S.book[i].n)+'</button>';});
 });
 return h+'</div>';
}
function menuHTML(){
 var h='<h2>Menu for the week</h2><div class="mute">Choose a dish for each day. The shopping list fills itself.</div><div class="f"><button class="btn" data-ta="wpick">Fill the empty days for me</button></div>';
 DN.forEach(function(d,i){
  var t=(S.menu[i]||"").trim();
  h+='<div class="cat"><div class="row" style="align-items:center"><b>'+d+'</b><button class="lb" data-ta="chg" data-i="'+i+'">'+(PK.day===i?"Close":(t?"Change":"Choose"))+'</button></div>'+
   '<div style="margin-top:4px">'+(t?esc(t):'<span class="mute">Not planned</span>')+'</div>'+
   '<div class="f"><button class="btn ghost" data-ta="dpick" data-i="'+i+'" style="flex:0 0 auto">Pick for me</button></div>'+(PK.day===i?pickerHTML(i):"")+'</div>';
 });
 return h;
}
function mealsPanel(){
 ens();var all=byOldest();
 var h='<div class="card" style="margin-top:14px"><button class="acc" style="border-top:0;margin:0" data-ta="acc" data-id="__all"><b>Add or remove meals</b><span class="arr">'+(OPEN.__all?"\u25BE":"\u25B8")+'</span></button>';
 if(OPEN.__all){
  h+='<b style="display:block;margin-top:6px">Add a dish</b><input id="mnew" placeholder="Dish name" style="margin-top:8px"><div class="f"><select id="mcat">'+CATS.map(function(c){return '<option>'+esc(c)+'</option>';}).join("")+'</select></div><input id="ming" placeholder="What to buy (optional): rice, chicken, onions" style="margin-top:8px"><div class="f"><button class="btn" data-ta="madd">Add dish</button></div>';
  h+='<div class="mute" style="margin:12px 0 2px">Open a group to see its dishes. NEW is one of my ideas. Tap \u00D7 to remove a dish.</div>';
  CATS.forEach(function(c){
   var l=all.filter(function(x){return x.c===c;});
   h+='<button class="acc" data-ta="acc" data-id="'+esc(c)+'"><span><b>'+esc(c)+'</b> <span class="mute">('+l.length+')</span></span><span class="arr">'+(OPEN[c]?"\u25BE":"\u25B8")+'</span></button>';
   if(OPEN[c]){
    h+='<table class="tbl">';
    l.forEach(function(x){var b=S.book[x.i];h+='<tr><td><b>'+esc(x.n)+'</b>'+(b.s&&!usedOn(x.n)?' <span class="tag" style="--c:var(--wish);--soft:var(--wishsoft)">NEW</span>':'')+'<br><span class="mute">'+ago(x.n)+'</span></td><td style="width:44px;text-align:right"><button class="x" aria-label="Remove" data-ta="mdel" data-i="'+x.i+'">\u00D7</button></td></tr>';});
    if(!l.length)h+='<tr><td class="mute">No dishes here yet.</td></tr>';
    h+='</table>';
   }
  });
 }
 return h+'</div>';
}

/* ---- timer ---- */
var TM={len:600,left:600,end:0,run:false,ctx:null};
function fmt(s){var m=Math.floor(s/60),x=s%60;return m+":"+(x<10?"0":"")+x;}
function tmUI(){var e=document.getElementById("tmr"),b=document.getElementById("tgo");if(e)e.textContent=fmt(TM.left);if(b)b.textContent=TM.run?"Pause":(TM.left===0?"Done":"Start");}
function beep(){try{var c=TM.ctx;if(c){for(var i=0;i<3;i++){var o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=0.2;o.start(c.currentTime+i*0.4);o.stop(c.currentTime+i*0.4+0.25);}}}catch(e){}try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,300]);}catch(e){}}
setInterval(function(){if(!TM.run)return;TM.left=Math.max(0,Math.ceil((TM.end-Date.now())/1000));if(TM.left===0){TM.run=false;beep();}tmUI();},400);
function timerCard(){
 return '<div class="card" style="--c:var(--td,#7a1a38)"><h2>Timer</h2><div class="big" id="tmr">'+fmt(TM.left)+'</div>'+
 '<div class="f"><button class="btn ghost" data-ta="tset" data-m="5">5 min</button><button class="btn ghost" data-ta="tset" data-m="10">10 min</button><button class="btn ghost" data-ta="tset" data-m="15">15 min</button></div>'+
 '<div class="f"><button class="btn" id="tgo" data-ta="tgo">'+(TM.run?"Pause":(TM.left===0?"Done":"Start"))+'</button><button class="btn ghost" data-ta="treset">Reset</button></div></div>';
}

/* ---- calculator ---- */
var CK={disp:"0",acc:null,op:null,fresh:true};
function cc(a,b,o){return o==="+"?a+b:o==="\u2212"?a-b:o==="\u00D7"?a*b:(b===0?0:a/b);}
function fn(x){return String(Math.round(x*1e8)/1e8);}
function ckUI(){var e=document.getElementById("cscr");if(e)e.textContent=CK.disp;}
function ckey(k){
 if((k>="0"&&k<="9")||k==="."){
  if(CK.fresh){CK.disp=(k==="."?"0.":k);CK.fresh=false;}
  else if(k==="."&&CK.disp.indexOf(".")>-1)return;
  else CK.disp=(CK.disp==="0"&&k!==".")?k:CK.disp+k;
 }else if(k==="C"){CK={disp:"0",acc:null,op:null,fresh:true};}
 else if(k==="\u232B"){CK.disp=CK.disp.length>1?CK.disp.slice(0,-1):"0";}
 else if(k==="%"){CK.disp=fn(parseFloat(CK.disp)/100);CK.fresh=true;}
 else if(k==="="){if(CK.op!==null){CK.disp=fn(cc(CK.acc,parseFloat(CK.disp),CK.op));CK.acc=null;CK.op=null;CK.fresh=true;}}
 else{
  if(CK.op!==null&&!CK.fresh){CK.acc=cc(CK.acc,parseFloat(CK.disp),CK.op);CK.disp=fn(CK.acc);}else CK.acc=parseFloat(CK.disp);
  CK.op=k;CK.fresh=true;
 }
 ckUI();
}
function calcOpen(){
 var old=document.getElementById("calc");if(old)old.remove();
 var keys=["C","\u232B","%","\u00F7","7","8","9","\u00D7","4","5","6","\u2212","1","2","3","+","0",".","=","Use"];
 var g=keys.map(function(k){return '<button type="button" data-ck="'+k+'" class="'+("\u00F7\u00D7\u2212+=".indexOf(k)>-1&&k.length===1?"op":"")+'">'+k+'</button>';}).join("");
 var d=document.createElement("div");d.id="calc";
 d.innerHTML='<div class="cb"><span>Calculator</span><button type="button" data-ck="close" aria-label="Close calculator">\u00D7</button></div><div class="scr" id="cscr">'+CK.disp+'</div><div class="g">'+g+'</div>';
 document.body.appendChild(d);
}
function calcClose(){var c=document.getElementById("calc");if(c)c.remove();}

/* ---- colors ---- */
function dk2(){var t=S.theme||"auto";return t==="dark"||(t==="auto"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);}
function applyDay(){var k=S.colors&&S.colors.today,p=PAL[k];document.documentElement.style.setProperty("--td",p?(dk2()?p[2]:p[0]):(dk2()?"#f0a3bb":"#7a1a38"));}
function sw(attr,id,cur){return '<div class="sw">'+Object.keys(PAL).map(function(c){return '<button type="button" class="swb'+(cur===c?" sel":"")+'" aria-label="'+c+'" data-ta="'+attr+'" data-id="'+id+'" data-c="'+c+'" style="background:'+PAL[c][0]+'"></button>';}).join("")+'</div>';}
function colorBoxes(){
 document.querySelectorAll("#v .card").forEach(function(c){
  var del=c.querySelector("[data-a=delkid]");if(!del)return;
  var id=del.dataset.id,p=PAL[S.boxcol&&S.boxcol[id]];if(!p)return;
  var col=dk2()?p[2]:p[0];
  c.style.setProperty("--c",col);c.style.borderLeft="8px solid "+col;
  var big=c.querySelector(".big");if(big)big.style.color=col;
 });
}

/* ---- drawer wrapper ---- */
var _d=drawer;
function drawerInner(){
 if(dr==="shop"){syncShop();save();}
 _d();applyDay();
 if(dr==="menu"){
  var box=document.getElementById("dr");
  box.querySelectorAll("input[data-x]").forEach(function(x){var p=x.previousElementSibling;if(p&&p.textContent.indexOf("Extra things")>-1)p.remove();x.remove();});
  box.querySelectorAll(".mute").forEach(function(e){if(e.textContent.indexOf("extra box")>-1)e.remove();});
  var nv=box.querySelector("nav");
  if(nv){while(nv.nextSibling)nv.nextSibling.remove();nv.insertAdjacentHTML("afterend",menuHTML()+mealsPanel());}
 }
 attachMeals();
 if(dr!=="colors")return;
 var cb=document.querySelector("#dr > div:last-child");if(!cb)return;
 cb.querySelectorAll("b").forEach(function(b){if(b.textContent.indexOf("boxes")>-1)b.textContent=b.textContent.replace("boxes","pocket");});
 var h='<div class="card"><b>My Day</b>'+sw("dcol","today",(S.colors&&S.colors.today)||"wine")+'</div>';
 S.boxes.forEach(function(x){h+='<div class="card"><b>Pocket: '+esc(x.name)+'</b>'+sw("kcol",x.id,S.boxcol&&S.boxcol[x.id])+'</div>';});
 cb.insertAdjacentHTML("beforeend",h);
}
drawer=function(){
 var d0=document.getElementById("dr"),st=d0?d0.scrollTop:0;
 drawerInner();
 d0=document.getElementById("dr");if(d0)d0.scrollTop=st;
};

/* ---- password: any 6+ characters ---- */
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

/* ---- My Day ---- */
var showPrep=false;
function prepHTML(dish){
 var d=findDish(dish);
 if(!d)return '<div class="mute" style="padding:6px 4px 10px">No prep notes for this dish yet.</div>';
 var key=(d.c==="Rice"&&low(d.n).indexOf("pilau")>-1)?"Pilau":d.c;
 var steps=(PREP[key]||PREP.Other).map(function(s){return '<li>'+esc(s)+'</li>';}).join("");
 return '<div style="padding:4px 4px 10px">'+(d.ing.length?'<div><b>Take out:</b> '+esc(d.ing.join(", "))+'</div>':"")+'<ol style="margin:8px 0 0;padding-left:20px">'+steps+'</ol></div>';
}
function view(){
 ens();
 var dn=done(),n=0,i=di(),dish=(S.menu[i]||"").trim(),tm=(S.menu[(i+1)%7]||"").trim();
 var h='<div class="card" style="--c:var(--td,#7a1a38)"><div class="row" style="align-items:center"><span class="mute">Dinner today</span><button class="lb" data-ta="chg" data-i="'+i+'">'+(PK.day===i?"Close":(dish?"Change":"Choose"))+'</button></div>';
 if(dish){
  h+='<div class="big" style="font-size:26px;margin-top:4px">'+esc(dish)+'</div>'+(tm?'<div class="mute" style="margin-top:6px">Tomorrow: '+esc(tm)+'</div>':'')+
   '<button class="acc" data-ta="prep" style="margin-top:12px"><span><b>Prep</b></span><span class="arr">'+(showPrep?"\u25BE":"\u25B8")+'</span></button>'+(showPrep?prepHTML(dish):"")+
   '<a class="acc" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(dish+" recipe")+'"><span><b>Video tutorial</b> <span class="mute">YouTube</span></span><span class="arr">\u25B6</span></a>';
 }else h+='<div class="big" style="font-size:22px;margin-top:4px">Nothing planned for today</div>';
 if(PK.day===i)h+=pickerHTML(i);
 h+='</div>';
 h+=timerCard();
 h+='<h2 style="margin:18px 0 10px">Three things for today</h2>';
 TASKS.forEach(function(t){
  if(dn[t.id])n++;
  h+='<button class="tk'+(dn[t.id]?" done":"")+'" data-ta="task" data-id="'+t.id+'" aria-pressed="'+(dn[t.id]?"true":"false")+'"><span class="bx">\u2713</span><span><b>'+esc(t.t)+'</b><br><span class="mute">'+esc(t.h)+'</span></span></button>';
 });
 if(n===TASKS.length)h+='<div class="winm">All three done. The house is in good shape today.</div>';
 return h+'<div class="mute">A missed day starts fresh tomorrow. No streaks to break.</div>';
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
 var fb=document.getElementById("fab");if(fb)fb.remove();
 if(t==="food"||t==="kids")document.body.insertAdjacentHTML("beforeend",'<button id="fab" data-ta="calc" aria-label="Calculator"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg></button>');
 else calcClose();
 if(t==="today"){document.getElementById("v").innerHTML=view();attachMeals();}
};

document.addEventListener("click",function(e){
 var k=e.target.closest("[data-ck]");
 if(k){var v=k.dataset.ck;
  if(v==="close")calcClose();
  else if(v==="Use"){var a=document.getElementById("eamt");if(a){a.value=CK.disp;}calcClose();}
  else ckey(v);
  return;}
 var b=e.target.closest("[data-ta]");if(!b)return;
 var a=b.dataset.ta;
 if(a==="task"){var d=done();d[b.dataset.id]=!d[b.dataset.id];save();render();}
 else if(a==="prep"){showPrep=!showPrep;render();}
 else if(a==="pick"){var pk=pickDish(di(),[low(S.menu[di()])]);if(pk){setDay(di(),pk);render();}}
 else if(a==="dpick"){var ix=+b.dataset.i,pk2=pickDish(ix,S.menu.map(low));if(pk2){setDay(ix,pk2);render();}}
 else if(a==="wpick"){var ex=S.menu.map(low);for(var j=0;j<7;j++){if(!(S.menu[j]||"").trim()){var p3=pickDish(j,ex);if(p3){ex.push(low(p3.n));S.menu[j]=p3.n;markUsed(p3.n,j);}}}syncShop();save();render();}
 else if(a==="madd"){
  var nm=document.getElementById("mnew"),nv=nm?nm.value.trim():"";
  if(nv){var ct=document.getElementById("mcat").value,ig=document.getElementById("ming").value.split(",").map(function(x){return x.trim();}).filter(Boolean);addMeal(nv,ct,ig);save();drawer();}
 }
 else if(a==="mdel"){ens();S.book.splice(+b.dataset.i,1);save();drawer();}
 else if(a==="calc"){if(document.getElementById("calc"))calcClose();else calcOpen();}
 else if(a==="chg"){var cd=+b.dataset.i;PK.day=(PK.day===cd)?null:cd;PK.open=null;render();}
 else if(a==="pcat"){PK.open=(PK.open===b.dataset.id)?null:b.dataset.id;render();}
 else if(a==="choose"){ens();var cdsh=S.book[+b.dataset.i];if(cdsh){setDay(+b.dataset.day,cdsh);PK.day=null;PK.open=null;render();}}
 else if(a==="tset"){TM.run=false;TM.len=+b.dataset.m*60;TM.left=TM.len;render();}
 else if(a==="treset"){TM.run=false;TM.left=TM.len;render();}
 else if(a==="tgo"){
  try{if(!TM.ctx)TM.ctx=new (window.AudioContext||window.webkitAudioContext)();if(TM.ctx.resume)TM.ctx.resume();}catch(x){}
  if(TM.run){TM.left=Math.max(0,Math.ceil((TM.end-Date.now())/1000));TM.run=false;}
  else{if(TM.left===0)TM.left=TM.len;TM.end=Date.now()+TM.left*1000;TM.run=true;}
  tmUI();
 }
 else if(a==="dcol"){S.colors=S.colors||{};S.colors.today=b.dataset.c;save();drawer();}
 else if(a==="kcol"){S.boxcol=S.boxcol||{};S.boxcol[b.dataset.id]=b.dataset.c;save();drawer();}
 else if(a==="shop"){dr="shop";drawer();}
 else if(a==="menu"){dr="menu";drawer();}
 else if(a==="acc"){OPEN[b.dataset.id]=!OPEN[b.dataset.id];drawer();}
});

document.addEventListener("change",function(e){
 var el=e.target,ds=el.dataset||{};
 if(ds.dsel!==undefined&&el.value!==""){ens();var d=S.book[+el.value];if(d){setDay(+ds.dsel,d);render();}return;}
 if(ds.m!==undefined){var v=el.value.trim();if(v){ens();if(!findDish(v))addMeal(v,"Other");markUsed(v,+ds.m);syncShop();save();attachMeals();}}
});

ens();
render();
})();
