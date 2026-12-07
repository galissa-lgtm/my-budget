/* Today screen for Family Wallet. Add this file next to index.html. */
(function(){
var TASKS=[
 {id:"kitchen",t:"Kitchen reset",h:"10 minutes: dishes, counters, floor spots"},
 {id:"clutter",t:"Clutter sweep, whole house",h:"10 minutes: put things back where they live"},
 {id:"bedroom",t:"Bedroom and laundry reset",h:"Make the bed, start or fold one load"}
];
var css=document.createElement("style");
css.textContent="main{padding-bottom:110px!important}nav#nav{position:fixed;left:0;right:0;bottom:0;margin:0;gap:0;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px));z-index:5}nav#nav button,nav#nav button.on[data-t]{border:0;background:none;color:var(--mute);font:700 12px Nunito,sans-serif;padding:6px 0;display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:0}nav#nav button span{font-size:22px;line-height:1}nav#nav button.on[data-t]{color:#7a1a38}button[data-a=drawer]{--c:#7a1a38!important}@media (prefers-color-scheme:dark){nav#nav button.on[data-t]{color:#f0a3bb}}.tk{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:14px;margin-bottom:10px;font:inherit}.tk .bx{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid #7a1a38;display:grid;place-items:center;color:transparent;font-weight:700}.tk.done .bx{background:var(--food);border-color:var(--food);color:#fff}.tk.done b{text-decoration:line-through;opacity:.7}.tk:focus-visible{outline:3px solid #7a1a38;outline-offset:2px}.winm{background:var(--wishsoft);color:var(--wish);font-weight:700;text-align:center;border-radius:16px;padding:14px;margin-bottom:10px}";
document.head.appendChild(css);

function dk(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function di(){return (new Date().getDay()+6)%7;}
function done(){if(!S.tday||S.tday.d!==dk())S.tday={d:dk(),done:{}};return S.tday.done;}

function view(){
 var dn=done(),n=0,meals=S.meals||[],i=di();
 var h='<div class="card" style="--c:#9b2347"><h2>Dinner tonight</h2>'+
  '<input data-m="'+i+'" value="'+esc(S.menu[i]||"")+'" placeholder="What is for dinner?" aria-label="Tonight\'s dinner">'+
  '<div class="f"><button class="btn" data-ta="pick">Pick one for me</button><button class="btn ghost" data-ta="shop">Shopping list</button></div>'+
  '<div class="f"><input id="tmeal" placeholder="Add a meal your family eats"><button class="btn ghost" data-ta="addmeal" style="flex:0 0 auto">Add</button></div>'+
  '<div class="mute" style="margin-top:8px">'+(meals.length?meals.length+" meals in your rotation":"Add a few meals, then tap Pick one for me.")+'</div></div>';
 h+='<h2 style="margin:18px 0 10px">Three things for today</h2>';
 TASKS.forEach(function(t){
  if(dn[t.id])n++;
  h+='<button class="tk'+(dn[t.id]?" done":"")+'" data-ta="task" data-id="'+t.id+'" aria-pressed="'+(dn[t.id]?"true":"false")+'"><span class="bx">\u2713</span><span><b>'+esc(t.t)+'</b><br><span class="mute">'+esc(t.h)+'</span></span></button>';
 });
 if(n===TASKS.length)h+='<div class="winm">All three done. The house is in good shape today.</div>';
 return h+'<div class="mute">A missed day starts fresh tomorrow. No streaks to break.</div>';
}

var BC=["#5b4b9a","#2b7a57","#2563a8","#b83280","#c2410c","#0f766e","#b91c1c","#b87708"];
function colorBoxes(){
 document.querySelectorAll("#v .card").forEach(function(c){
  var del=c.querySelector("[data-a=delkid]");if(!del)return;
  var id=del.dataset.id,idx=S.boxes.findIndex(function(x){return x.id===id});
  var col=(S.boxcol&&S.boxcol[id])||BC[(idx<0?0:idx)%BC.length];
  c.style.setProperty("--c",col);c.style.borderLeft="8px solid "+col;
  var big=c.querySelector(".big");if(big)big.style.color=col;
  c.insertAdjacentHTML("beforeend",'<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">'+BC.map(function(k){return '<button type="button" aria-label="Choose color" data-ta="bcol" data-id="'+id+'" data-c="'+k+'" style="width:30px;height:30px;border-radius:50%;padding:0;background:'+k+';border:3px solid '+(k===col?"var(--ink)":"transparent")+'"></button>';}).join("")+'</div>');
 });
}
var _r=render;
render=function(){
 var t=tab;
 if(t==="today")tab="food";
 _r();
 tab=t;
 var tabs=[["food","Bills","\uD83C\uDFE0"],["today","My Day","\u2600\uFE0F"],["kids","Funds","\uD83D\uDCBC"],["boxes","Pocket","\uD83E\uDDD2"],["wish","Wishes","\uD83C\uDF81"]];
 document.getElementById("nav").innerHTML=tabs.map(function(x){return '<button data-t="'+x[0]+'" class="'+(t===x[0]?"on":"")+'"><span>'+x[2]+'</span>'+x[1]+'</button>';}).join("");
 if(t==="boxes")colorBoxes();
 if(t==="today")document.getElementById("v").innerHTML=view();
};

document.addEventListener("click",function(e){
 var b=e.target.closest("[data-ta]");if(!b)return;
 var a=b.dataset.ta;
 if(a==="task"){var d=done();d[b.dataset.id]=!d[b.dataset.id];save();render();}
 else if(a==="pick"){
  var ml=S.meals||[];
  if(!ml.length){var inp=document.getElementById("tmeal");if(inp)inp.focus();return;}
  S.menu[di()]=ml[Math.floor(Math.random()*ml.length)];save();render();
 }
 else if(a==="addmeal"){
  var el=document.getElementById("tmeal"),v=el?el.value.trim():"";
  if(v){S.meals=S.meals||[];S.meals.push(v);save();render();}
 }
 else if(a==="bcol"){S.boxcol=S.boxcol||{};S.boxcol[b.dataset.id]=b.dataset.c;save();render();}
 else if(a==="shop"){dr="shop";drawer();}
});

render();
})();
