/* عدّل هذه القيم */
var RATE=250, COMMISSION=0.10, WA="213697872996", TG="zed_tecx";
var W="أدرار,الشلف,الأغواط,أم البواقي,باتنة,بجاية,بسكرة,بشار,البليدة,البويرة,تمنراست,تبسة,تلمسان,تيارت,تيزي وزو,الجزائر,الجلفة,جيجل,سطيف,سعيدة,سكيكدة,سيدي بلعباس,عنابة,قالمة,قسنطينة,المدية,مستغانم,المسيلة,معسكر,ورقلة,وهران,البيض,إليزي,برج بوعريريج,بومرداس,الطارف,تندوف,تيسمسيلت,الوادي,خنشلة,سوق أهراس,تيبازة,ميلة,عين الدفلى,النعامة,عين تموشنت,غرداية,غليزان,تيميمون,برج باجي مختار,أولاد جلال,بني عباس,عين صالح,عين قزام,تقرت,جانت,المغير,المنيعة".split(",");
var $=function(i){return document.getElementById(i)};
var fmt=function(n){return Math.round(n).toLocaleString("en-US")+" دج"};
var code="";

$("wil").innerHTML='<option value="">اختر الولاية</option>'+W.map(function(w,i){return "<option>"+(i+1)+" - "+w+"</option>"}).join("");


function calc(){
  var pr=parseFloat($("price").value)||0, sh=parseFloat($("ship").value)||0, q=Math.max(1,parseInt($("qty").value,10)||1);
  var base=(pr*q+sh)*RATE, fee=base*COMMISSION;
  $("o-base").textContent=fmt(base); $("o-fee").textContent=fmt(fee); $("o-total").textContent=fmt(base+fee);
  $("o-rate").textContent=RATE; $("o-pct").textContent=Math.round(COMMISSION*100);
  return {q:q,total:base+fee};
}
function msg(){
  var c=calc();
  if(!code) code="J"+Date.now().toString(36).slice(-5).toUpperCase();
  return "رقم الطلب: "+code+"\nالرابط: "+($("link").value||"-")+
    "\nاللون: "+($("color").value||"-")+"\nالخيار: "+($("size").value||"-")+"\nالكمية: "+c.q+
    "\nالسعر التقديري: "+fmt(c.total)+"\nالاسم: "+$("name").value+"\nالهاتف: "+$("phone").value+
    "\nالولاية: "+$("wil").value+"\nملاحظات: "+($("notes").value||"-");
}
function valid(){
  var e="";
  if(!/^https?:\/\//i.test($("link").value.trim())) e="أدخل رابط المنتج الصحيح.";
  else if(!$("name").value.trim()||!$("phone").value.trim()) e="أدخل الاسم ورقم الهاتف.";
  else if(!$("wil").value) e="اختر الولاية.";
  $("err").textContent=e; return !e;
}
function saved(){try{localStorage.setItem("jsr",JSON.stringify({n:$("name").value,p:$("phone").value,w:$("wil").value}))}catch(x){}}
function done(){saved();$("done").innerHTML='رقم طلبك: <span class="code">'+code+'</span>. احتفظ به لمتابعة الحالة.';}
$("send-wa").addEventListener("click",function(e){
  if(!valid()){e.preventDefault();return}
  this.href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg()); done();
});
$("send-tg").addEventListener("click",function(){
  if(!valid())return;
  var m=msg();
  try{navigator.clipboard.writeText(m)}catch(x){}
  window.open("https://t.me/"+TG,"_blank","noopener");
  done(); $("done").innerHTML+=" نسخنا الرسالة، الصقها في المحادثة.";
});
["link","price","ship","qty","color","size","name","phone","wil","notes"].forEach(function(id){$(id).addEventListener("input",calc)});
$("f-wa").href="https://wa.me/"+WA; $("f-tg").href="https://t.me/"+TG;
try{var s=JSON.parse(localStorage.getItem("jsr")||"null"); if(s){$("name").value=s.n||"";$("phone").value=s.p||"";$("wil").value=s.w||""}}catch(x){}
calc();
