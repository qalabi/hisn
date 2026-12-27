const SITES=[["قالبي — قوالب","https://qalabi.github.io/qalabi/"],["مدقّق","https://qalabi.github.io/invoice-check/"],["الوظائف","https://qalabi.github.io/jobs-site/"],["الترددات","https://qalabi.github.io/channel-frequencies/"],["منتدى الكتب","https://qalabi.github.io/books-forum/"],["دليل العيادات","https://qalabi.github.io/clinic-directory-world/"],["سكينة","https://qalabi.github.io/sakina/"],["سور","https://qalabi.github.io/hisn/"]];
const LOGO='<img class="brand-mark" src="brand/mark-96.png" alt="" width="29" height="29">';
const LANGS=["ar","en","fr","es","de","pt","ru","zh","hi","id","tr","ur"];
const LANG_LABEL={ar:"عربي",en:"EN",fr:"FR",es:"ES",de:"DE",pt:"PT",ru:"RU",zh:"中文",hi:"हिन्दी",id:"ID",tr:"TR",ur:"اردو"};
/* مسار نفس الصفحة بلغة تانية */
function langHref(l){
  var path=location.pathname.replace(/^\/hisn\//,"");
  var m=/^(fr|es|de|pt|ru|zh|hi|id|tr|ur)\//.exec(path);
  if(m)path=path.slice(m[0].length);
  var stem=path.replace(/-en\.html$/,".html");
  if(l==="ar")return "/hisn/"+(stem==="index.html"?"":stem)+location.search;
  if(l==="en")return "/hisn/"+stem.replace(/\.html$/,"-en.html")+location.search;
  return "/hisn/"+l+"/"+stem+location.search;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* دالة ترجمة آمنة: تعمل عربية إن لم تُحمّل i18n.js */
function t(k,ar){return (window.SOOR_LANG&&SOOR_LANG.lang()==="en"&&SOOR_LANG.EN[k])||ar}
function soorChrome(active){
  window.__soorActive=active;
  const bi=document.documentElement.getAttribute("data-bi")==="1";
  const cur=window.HISN_LANG||((window.SOOR_LANG&&SOOR_LANG.lang())||"ar");
  document.querySelectorAll(".grp,header.top,footer").forEach(n=>n.remove());
  const pages=[["index.html",t("nav.packages","الباقات")],["baseline.html",t("nav.baseline","خط الأساس")],["runbook.html",t("nav.runbook","دليل الحادث")],["benchmark.html",t("nav.benchmark","المقارنة")],["system.html",t("nav.system","المنظومة")],["assess.html",t("nav.assess","التقييم")],["tools.html",t("nav.tools","مكتبة الأدوات")],["report.html",t("nav.report","التقرير")]];
  document.body.insertAdjacentHTML("afterbegin",
  '<header class="top"><div class="wrap"><a class="brand" href="index.html">'+LOGO+'<span>'+esc(t("brand.name","سور"))+'</span></a><nav>'+pages.map(p=>'<a href="'+p[0]+(p[0]=="report.html"?location.search:"")+'"'+(p[0]==active?' class="on" aria-current="page"':'')+'>'+esc(p[1])+'</a>').join("")+'</nav>'+
  (bi?'<div class="lang" role="group" aria-label="Language / اللغة">'+LANGS.map(function(l){return '<button type="button" data-lang="'+l+'" aria-pressed="'+(cur===l)+'">'+LANG_LABEL[l]+'</button>'}).join("")+'</div>':'')+
  '</div></header>');
  document.body.insertAdjacentHTML("beforeend",
  '<footer><div class="wrap">'+
  '<div class="fine">'+(shopOn()?t("foot.shop","سور موقع معلومات. الباقات الثلاث مجانية. الباقة المدفوعة تُشترى من صفحة المنتج على منصة بيع خارجية، ولا يتم أي دفع داخل هذا الموقع. تراخيص الأدوات كما ظهرت في مصادرها الرسمية بتاريخ 4 ديسمبر 2026، وقد تتغير، فراجع الرابط الرسمي قبل الاعتماد. لم نختبر الأدوات بأنفسنا."):t("foot.free","سور موقع مجاني للمعلومات. لا بيع ولا دفع ولا حسابات. تراخيص الأدوات كما ظهرت في مصادرها الرسمية بتاريخ 4 ديسمبر 2026، وقد تتغير، فراجع الرابط الرسمي قبل الاعتماد. لم نختبر الأدوات بأنفسنا."))+'</div></div></footer>');
  document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",function(){
    const v=b.getAttribute("data-lang");
    if(v===cur)return;
    location.href=langHref(v);
  }));
}
function parse(){const q=new URLSearchParams(location.search);const p=PROFILES[q.get("p")]?q.get("p"):null;const o=(q.get("o")||"").split(",").filter(x=>OPTIONS[x]);const k=TYPES[q.get("k")]?q.get("k"):null;const t=TIERS[q.get("t")]?q.get("t"):null;return{p,o,k,t}}
function build(p,o,t){
  const out={};const tier=t&&TIERS[t];
  LAYERS.forEach(L=>{
    if(tier&&!tier.layers.includes(L.id))return;
    const m=PROFILES[p].m[L.id];let c=[...m.c],op=[...m.o];
    o.forEach(k=>{(OPTIONS[k].add[L.id]||[]).forEach(t=>{if(!c.includes(t)){c.push(t);op=op.filter(x=>x!==t)}})});
    out[L.id]={c,o:(tier&&!tier.opt)?[]:op};
  });return out;
}
function toolHTML(id,core){const t=TOOLS[id];return '<div class="tool"><div><b>'+esc(t.n)+'</b> <span class="tag'+(core?' c':'')+'">'+(core?'أساسي':'اختياري')+'</span> <span class="tag">'+esc(t.lic)+'</span></div><div>'+esc(t.d)+'</div><div class="meta"><a href="'+t.url+'" rel="noopener">الموقع الرسمي</a> · <a href="'+t.src+'" rel="noopener">المصدر</a></div></div>'}
function stackHTML(st){return LAYERS.filter(L=>st[L.id]).map(L=>{const s=st[L.id];const inner=s.c.map(i=>toolHTML(i,1)).join("")+s.o.map(i=>toolHTML(i,0)).join("");return '<div class="card"><h3>'+esc(L.n)+'</h3>'+(inner||'<p class="note">لا أداة ضرورية لهذا النوع في حالتك. اقرأ خط الأساس واكتفِ به.</p>')+'</div>'}).join("")}
function planHTML(st){
  const isEn=(window.SOOR_LANG&&SOOR_LANG.lang&&SOOR_LANG.lang()==="en");
  const sep=isEn?", ":"، ";
  let n=0;
  return '<div class="plan">'+ORDER.filter(id=>st[id]).map(id=>{
    const L=LAYERS.find(l=>l.id==id),s=st[id];n++;
    const names=s.c.map(i=>isEn&&TOOLS[i].en?TOOLS[i].en:TOOLS[i].n).join(sep);
    const P=PLAN[id]||{do:"",chk:[]};
    const doTxt=isEn&&P.doEn?P.doEn:P.do;
    const chk=isEn&&P.chkEn?P.chkEn:P.chk;
    const startLbl=t("plan.start","ابدأ بـ:");
    const toolsLbl=t("plan.tools","الأدوات الأساسية:");
    const chkLbl=t("plan.chk","تحقق بعد الانتهاء:");
    return '<div class="card step"><h3>'+esc(L.n)+'</h3><p><b>'+esc(startLbl)+'</b> '+esc(doTxt)+'</p>'+(names?'<p class="note">'+esc(toolsLbl)+' '+esc(names)+'</p>':'')+'<b>'+esc(chkLbl)+'</b><ul class="chk">'+chk.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>'}).join("")+'</div>'}
