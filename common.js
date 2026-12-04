const SITES=[["قالبي — قوالب","https://qalabi.github.io/qalabi/"],["مدقّق","https://qalabi.github.io/invoice-check/"],["الوظائف","https://qalabi.github.io/jobs-site/"],["الترددات","https://qalabi.github.io/channel-frequencies/"],["منتدى الكتب","https://qalabi.github.io/books-forum/"],["دليل العيادات","https://qalabi.github.io/clinic-directory-world/"],["سكينة","https://qalabi.github.io/sakina/"],["حصن","https://qalabi.github.io/hisn/"]];
const LOGO='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 4 7v8c0 7.5 5 13 12 15 7-2 12-7.5 12-15V7z" fill="#0b6b4d"/><path d="m10.5 16 4 4 7-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function chrome(active){
  const pages=[["index.html","ابنِ حزمتك"],["baseline.html","خط الأساس"],["runbook.html","دليل الحادث"],["benchmark.html","المقارنة"],["system.html","المنظومة"],["assess.html","التقييم"],["countries.html","مقارنة الدول"],["tools.html","مكتبة الأدوات"],["report.html","التقرير"]];
  document.body.insertAdjacentHTML("afterbegin",
  '<div class="grp"><div class="wrap"><a href="https://qalabi.github.io/">قالبي · مجموعة مواقع</a><a href="https://qalabi.github.io/">كل مواقع المجموعة ←</a></div></div>'+
  '<header class="top"><div class="wrap"><a class="brand" href="index.html">'+LOGO+'حصن</a><nav>'+pages.map(p=>'<a href="'+p[0]+(p[0]=="report.html"?location.search:"")+'"'+(p[0]==active?' class="on"':'')+'>'+p[1]+'</a>').join("")+'</nav></div></header>');
  document.body.insertAdjacentHTML("beforeend",
  '<footer><div class="wrap"><div class="sites"><b>مواقع مجموعة قالبي:</b>'+SITES.map(s=>'<a href="'+s[1]+'">'+s[0]+'</a>').join("")+'</div>'+
  '<div>حصن موقع مجاني للمعلومات. لا بيع ولا دفع ولا حسابات. تراخيص الأدوات كما ظهرت في مصادرها الرسمية بتاريخ 4 ديسمبر 2026، وقد تتغير، فراجع الرابط الرسمي قبل الاعتماد. لم نختبر الأدوات بأنفسنا.</div></div></footer>');
}
function parse(){const q=new URLSearchParams(location.search);const p=PROFILES[q.get("p")]?q.get("p"):null;const o=(q.get("o")||"").split(",").filter(x=>OPTIONS[x]);return{p,o}}
function build(p,o){
  const out={};
  LAYERS.forEach(L=>{
    const m=PROFILES[p].m[L.id];let c=[...m.c],op=[...m.o];
    o.forEach(k=>{(OPTIONS[k].add[L.id]||[]).forEach(t=>{if(!c.includes(t)){c.push(t);op=op.filter(x=>x!==t)}})});
    out[L.id]={c,o:op};
  });return out;
}
function toolHTML(id,core){const t=TOOLS[id];return '<div class="tool"><div><b>'+esc(t.n)+'</b> <span class="tag'+(core?' c':'')+'">'+(core?'أساسي':'اختياري')+'</span> <span class="tag">'+esc(t.lic)+'</span></div><div>'+esc(t.d)+'</div><div class="meta"><a href="'+t.url+'" rel="noopener">الموقع الرسمي</a> · <a href="'+t.src+'" rel="noopener">المصدر</a></div></div>'}
function stackHTML(st){return LAYERS.map(L=>{const s=st[L.id];const inner=s.c.map(i=>toolHTML(i,1)).join("")+s.o.map(i=>toolHTML(i,0)).join("");return '<div class="card"><h3>'+esc(L.n)+'</h3>'+(inner||'<p class="note">لا أداة ضرورية لهذا النوع في حالتك. اقرأ خط الأساس واكتفِ به.</p>')+'</div>'}).join("")}
function planHTML(st){let n=0;return '<div class="plan">'+ORDER.map(id=>{const L=LAYERS.find(l=>l.id==id),s=st[id];n++;const names=s.c.map(i=>TOOLS[i].n).join("، ");return '<div class="card step"><h3>'+esc(L.n)+'</h3><p><b>ابدأ بـ:</b> '+esc(PLAN[id].do)+'</p>'+(names?'<p class="note">الأدوات الأساسية: '+esc(names)+'</p>':'')+'<b>تحقق بعد الانتهاء:</b><ul class="chk">'+PLAN[id].chk.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>'}).join("")+'</div>'}
