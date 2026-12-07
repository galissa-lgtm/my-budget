(function(){
var DN=["Ugali and sukuma wiki","Rice and beans","Chapati and lentils","Pilau","Chicken and rice","Fish and potatoes","Spaghetti with eggs","Githeri","Cabbage and ugali","Beef stew with rice"];
function D(){if(!S.dinners)S.dinners=DN.map(function(n){return{n:n,x:""}});return S.dinners}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var old=menuView;
menuView=function(){
 var L=D(),h='<button class="btn" data-dn="pick" style="width:100%;font-size:18px;padding:16px;--c:#9b2347">🎲 Pick for me</button><div class="mute" style="margin:6px 0 14px">Fills all 7 days from your dinner list below. Your shopping list is built from it.</div>'+old();
 h+='<h2 style="margin-top:22px">My dinner list</h2>';
 if(!L.length)h+='<div class="empty">Your list is empty. Add a dinner below.</div>';
 L.forEach(function(x,i){h+='<div class="exp"><span>'+esc(x.n)+'</span><button class="x" aria-label="Remove" data-dn="del" data-i="'+i+'">×</button></div>'});
 h+='<input id="dnn" placeholder="Add a dinner" style="margin-top:8px"><input id="dnx" placeholder="Extra things to buy (optional)" style="margin-top:8px"><div class="f"><button class="btn" data-dn="add">Add dinner</button></div>';
 return h};
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-dn]");if(!b)return;
 var a=b.dataset.dn,L=D();
 if(a==="pick"){
  if(!L.length)return;
  var out=[],pool=[];
  while(out.length<7){if(!pool.length)pool=shuf(L);out.push(pool.pop())}
  out.forEach(function(x,i){S.menu[i]=x.n;S.extra[i]=x.x||""});
  S.shop=S.shop.filter(function(x){return parseFloat(x.price)>0});
  S.dropped={};
 }else if(a==="add"){
  var n=document.getElementById("dnn").value.trim();if(!n)return;
  L.push({n:n,x:document.getElementById("dnx").value.trim()});
 }else if(a==="del"){L.splice(+b.dataset.i,1)}
 save();render();
});
})();
