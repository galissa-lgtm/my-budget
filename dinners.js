(function(){
function meals(){if(!S.meals)S.meals=[];return S.meals}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function sel(i){
 var L=meals(),cur=String(S.menu[i]||""),has=false,o='<option value="">Choose a meal</option>';
 L.forEach(function(n){if(n.toLowerCase()===cur.toLowerCase())has=true});
 if(cur&&!has)o+='<option value="'+esc(cur)+'" selected>'+esc(cur)+'</option>';
 L.forEach(function(n){o+='<option value="'+esc(n)+'"'+(has&&n.toLowerCase()===cur.toLowerCase()?' selected':'')+'>'+esc(n)+'</option>'});
 return '<select data-m="'+i+'" aria-label="Dinner for day '+(i+1)+'" style="margin-top:6px">'+o+'</select>';
}
var old=menuView;
menuView=function(){
 var h='<button class="btn" data-dn="pick" style="width:100%;font-size:18px;padding:16px;--c:#9b2347">\uD83C\uDFB2 Pick for me</button><div class="mute" style="margin:6px 0 14px">Fills all 7 days from My meals. Or choose each day below. Your shopping list is built from it.</div>';
 if(!meals().length)h+='<div class="empty">My meals is empty. Add some meals first.</div>';
 h+=old().replace(/<input data-m="(\d+)"[^>]*>/g,function(m0,i){return sel(+i)});
 h+='<button class="btn ghost" data-d="mymeals" style="width:100%;margin-top:14px">\uD83C\uDF7D Add or remove meals</button>';
 return h};
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-dn]");if(!b||b.dataset.dn!=="pick")return;
 var L=meals();if(!L.length)return;
 var out=[],pool=[];
 while(out.length<7){if(!pool.length)pool=shuf(L);out.push(pool.pop())}
 out.forEach(function(n,i){S.menu[i]=n;S.extra[i]="";if(window.fwMarkUsed)window.fwMarkUsed(n,i)});
 S.shop=S.shop.filter(function(x){return parseFloat(x.price)>0});
 S.dropped={};
 save();render();
});
})();
