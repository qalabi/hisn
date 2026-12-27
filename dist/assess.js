(function(){
'use strict';
var KEY='qalabi-security-assess-v1',sys,tools={},ans={},meta={},notes={};
function T(ar,en){return (window.SOOR_LANG&&SOOR_LANG.lang&&SOOR_LANG.lang()==='en')?en:ar}
function ST(s){return T(s.title,s.titleEn)}
function QQ(q){return T(q.q,q.qEn)}
function FF(q){return T(q.fix,q.fixEn)}
function OPTN(){return [['2',T('نعم','Yes')],['1',T('جزئياً','Partly')],['0',T('لا','No')],['na',T('لا ينطبق','Not applicable')]]}
function ALB(k){var m={'2':T('نعم','Yes'),'1':T('جزئياً','Partly'),'0':T('لا','No'),'na':T('لا ينطبق','Not applicable')};return m[k]||k}
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function save(){try{localStorage.setItem(KEY,JSON.stringify({meta:meta,ans:ans,notes:notes}))}catch(e){}}
function load(){try{var d=JSON.parse(localStorage.getItem(KEY)||'null');if(d){meta=d.meta||{};ans=d.ans||{};notes=d.notes||{}}}catch(e){}}
function applyMeta(){['org','assessor','date','scope'].forEach(function(k){$(k).value=meta[k]||''})}
function build(){
  var box=$('qs');box.textContent='';
  sys.stages.forEach(function(s){
    var sec=el('section','panel qstage');sec.appendChild(el('h2',null,s.n+'. '+ST(s)));
    sys.questions.filter(function(q){return q.stage===s.id}).forEach(function(q){
      var f=el('fieldset','q');f.appendChild(el('legend',null,QQ(q)));
      var o=el('div','opts');
      OPTN().forEach(function(p){var l=el('label');var i=document.createElement('input');i.type='radio';i.name=q.id;i.value=p[0];i.checked=ans[q.id]===p[0];
        i.addEventListener('change',function(){ans[q.id]=p[0];save();progress()});l.appendChild(i);l.appendChild(el('span',null,p[1]));o.appendChild(l)});
      f.appendChild(o);
      var n=el('label','q-note',T('ملاحظة (اختياري)','Note (optional)'));var inp=document.createElement('input');inp.type='text';inp.value=notes[q.id]||'';
      inp.addEventListener('input',function(){notes[q.id]=inp.value;save()});n.appendChild(inp);f.appendChild(n);
      sec.appendChild(f);
    });
    box.appendChild(sec);
  });
  progress();
}
function progress(){var n=Object.keys(ans).filter(function(k){return ans[k]!=null}).length;$('msg').textContent=T('تمت الإجابة على '+n+' من '+sys.questions.length+' سؤالاً','Answered '+n+' of '+sys.questions.length+' questions')}
function score(){
  var st={},tot=0,max=0;
  sys.stages.forEach(function(s){st[s.id]={s:s,got:0,max:0,answered:0,total:0}});
  sys.questions.forEach(function(q){var r=st[q.stage];r.total++;var a=ans[q.id];if(a==null)return;r.answered++;if(a==='na')return;r.got+=(+a)/2*q.w;r.max+=q.w});
  sys.stages.forEach(function(s){var r=st[s.id];r.pct=r.max?Math.round(r.got/r.max*100):null;tot+=r.got;max+=r.max});
  return {st:st,pct:max?Math.round(tot/max*100):null};
}
function lvl(p){if(p==null)return[T('لا توجد بيانات','No data yet'),''];if(p<40)return[T('ضعيف: ابدأ بالأساسيات','Weak: start with the basics'),'low'];if(p<70)return[T('متوسط: توجد فجوات واضحة','Medium: clear gaps'),'mid'];return[T('جيد: حافظ عليه وحسّنه','Good: keep it and improve it'),'']}
function bar(p){var b=el('div','bar '+lvl(p)[1]);var i=el('i');i.style.width=(p||0)+'%';b.appendChild(i);b.setAttribute('role','img');b.setAttribute('aria-label',(p==null?T('لا بيانات','No data'):p+'%'));return b}
function gaps(){
  var out=[];
  sys.questions.forEach(function(q){var a=ans[q.id];if(a==null||a==='na'||a==='2')return;
    var days=(q.w===3&&a==='0')?30:((q.w===3&&a==='1')||(q.w===2&&a==='0'))?60:90;
    out.push({q:q,a:a,days:days});});
  out.sort(function(x,y){return x.days-y.days||y.q.w-x.q.w||sys.questions.indexOf(x.q)-sys.questions.indexOf(y.q)});
  return out;
}
function stageOf(id){return sys.stages.filter(function(s){return s.id===id})[0]}
function table(heads,rows){var w=el('div','tblwrap'),t=el('table','tbl'),th=el('thead'),tr=el('tr');heads.forEach(function(h){var c=el('th',null,h);c.scope='col';tr.appendChild(c)});th.appendChild(tr);t.appendChild(th);
  var tb=el('tbody');rows.forEach(function(r){var tr=el('tr');r.forEach(function(c,j){var td=el('td',null,c);td.setAttribute('data-label',heads[j]);tr.appendChild(td)});tb.appendChild(tr)});t.appendChild(tb);w.appendChild(t);return w}

/* نتيجة محفوظة على جهاز الزائر: تفضل بعد ما يقفل الصفحة، وليها زرار مسح. */
function saveResult(){
  try{ var sc=score(); localStorage.setItem('hisn_result', JSON.stringify({at:new Date().toISOString(), pct:sc.pct, answered:Object.keys(ans).length})); }catch(e){}
  renderSavedBar();
}
function clearResult(){
  try{ localStorage.removeItem('hisn_result'); }catch(e){}
  renderSavedBar();
}
function renderSavedBar(){
  var bar=$('savedbar'); if(!bar) return;
  var r=null; try{ r=JSON.parse(localStorage.getItem('hisn_result')||'null'); }catch(e){}
  bar.textContent='';
  if(!r){ bar.hidden=true; return; }
  bar.hidden=false;
  var d=(r.at||'').slice(0,10);
  bar.appendChild(el('span',null,T('عندك تقييم محفوظ على الجهاز ده','You have a saved assessment on this device')+(r.pct!=null?T(' — الدرجة ',' — score ')+r.pct+'%':'')+(d?T(' — بتاريخ ',' — dated ')+d:'')+'.'));
  var open=el('button','btn',T('افتح التقرير','Open the report'));open.type='button';
  open.addEventListener('click',function(){ report(); });
  var clr=el('button','btn ghost',T('امسح المحفوظ','Clear the saved one'));clr.type='button';
  clr.addEventListener('click',function(){ clearResult(); $('report').hidden=true; });
  bar.appendChild(open);bar.appendChild(clr);
}

function report(){
  collectMeta();
  var R=$('report');R.textContent='';R.hidden=false;
  var sc=score(),g=gaps(),answered=Object.keys(ans).length;
  var rep=el('div','rep');
  rep.appendChild(el('h2',null,T('تقرير التقييم الذاتي لأمن المعلومات','Information security self-assessment report')));
  var kv=el('div','kv');
  [[T('المؤسسة','Organisation'),meta.org||T('غير مذكورة','not given')],[T('المُقيِّم','Assessor'),meta.assessor||T('غير مذكور','not given')],[T('التاريخ','Date'),meta.date||new Date().toISOString().slice(0,10)],[T('النطاق','Scope'),meta.scope||T('غير مذكور','not given')],[T('الأسئلة المجاب عنها','Questions answered'),answered+T(' من ',' of ')+sys.questions.length]].forEach(function(p){var d=el('div');d.appendChild(el('span',null,p[0]+': '));d.appendChild(el('b',null,p[1]));kv.appendChild(d)});
  rep.appendChild(kv);
  rep.appendChild(el('h3',null,T('الخلاصة','Summary')));
  var sd=el('div','score');sd.appendChild(el('span','big',sc.pct==null?'-':sc.pct+'%'));sd.appendChild(bar(sc.pct));sd.appendChild(el('span',null,lvl(sc.pct)[0]));rep.appendChild(sd);
  var weak=sys.stages.filter(function(s){return sc.st[s.id].pct!=null}).sort(function(a,b){return sc.st[a.id].pct-sc.st[b.id].pct}).slice(0,3);
  if(weak.length)rep.appendChild(el('p',null,T('أضعف المراحل: ','Weakest stages: ')+weak.map(function(s){return ST(s)+' ('+sc.st[s.id].pct+'%)'}).join(T('، ',', '))+'.'));
  if(answered<sys.questions.length)rep.appendChild(el('p',null,T('تنبيه: لم يُجَب عن '+(sys.questions.length-answered)+' سؤالاً، وهي مستبعدة من الدرجة.','Note: '+(sys.questions.length-answered)+' questions were not answered and are excluded from the score.')));
  rep.appendChild(el('h3',null,T('الدرجة لكل مرحلة','Score by stage')));
  sys.stages.forEach(function(s){var r=sc.st[s.id];var row=el('div','srow');row.appendChild(el('span',null,s.n+'. '+ST(s)));row.appendChild(bar(r.pct));row.appendChild(el('span',null,r.pct==null?'-':r.pct+'%'));rep.appendChild(row)});
  rep.appendChild(el('h3',null,T('خطة العمل المقترحة','Suggested action plan')));
  if(!g.length)rep.appendChild(el('p',null,T('لا توجد فجوات ضمن الإجابات الحالية.','No gaps within the current answers.')));
  else{
    var rows=g.map(function(x,i){var s=stageOf(x.q.stage);var tl=s.tools.slice(0,3).map(function(id){return tools[id]?tools[id].name:''}).filter(Boolean).join('، ');
      return [String(i+1),T('خلال '+x.days+' يوماً','Within '+x.days+' days'),ST(s),QQ(x.q)+' ('+ALB(x.a)+')',FF(x.q),tl]})
    rep.appendChild(table([T('#','#'),T('المهلة','Due'),T('المرحلة','Stage'),T('الفجوة','Gap'),T('الإجراء المقترح','Suggested action'),T('أدوات مجانية للبدء','Free tools to start')],rows));
  }
  rep.appendChild(el('h3',null,T('ورقة عمل المستشار','Adviser worksheet')));
  rep.appendChild(el('p','mut',T('للمتابعة بين العميل والمستشار: يملأ المسؤول والتاريخ والحالة يدوياً.','For follow-up between client and adviser: owner, date and status are filled in by hand.')));
  var wrows=g.map(function(x){return [x.q.id.toUpperCase(),ST(stageOf(x.q.stage)),T('وزن '+x.q.w,'Weight '+x.q.w),notes[x.q.id]||'','','','']});
  if(wrows.length)rep.appendChild(table([T('المرجع','Ref'),T('المرحلة','Stage'),T('الأهمية','Weight'),T('ملاحظة العميل','Client note'),T('المسؤول','Owner'),T('الموعد','Due'),T('الحالة','Status')],wrows));
  var okn=sys.questions.filter(function(q){return notes[q.id]&&ans[q.id]==='2'});
  if(okn.length){rep.appendChild(el('h3',null,T('ملاحظات على ضوابط مطبقة','Notes on controls already in place')));var u=el('ul');okn.forEach(function(q){u.appendChild(el('li',null,QQ(q)+' : '+notes[q.id]))});rep.appendChild(u)}
  rep.appendChild(el('h3',null,T('حدود هذا التقرير','Limits of this report')));
  rep.appendChild(el('p',null,T('هذا تقييم ذاتي يعتمد على إجابات المُقيِّم ولم يُتحقق منها فنياً. وهو ليس تدقيقاً مستقلاً ولا اختبار اختراق ولا شهادة امتثال لأي معيار. الدرجة تقدير لترتيب الأولويات فقط. الأدوات المقترحة مجانية أو مفتوحة المصدر وتحتاج إلى إعداد صحيح، وأي فحص يجب أن يكون على أنظمة تملكها أو بإذن مكتوب.','This is a self-assessment based on the assessor answers, not technically verified. It is not an independent audit, a penetration test, or a certificate of compliance with any standard. The score only helps to rank priorities. The suggested tools are free or open source and need correct setup, and any scanning must be on systems you own or with written permission.')));
  var pr=el('p','noprint');var b=el('button','btn',T('تصدير التقرير PDF','Export the report as PDF'));b.type='button';b.addEventListener('click',function(){window.print()});pr.appendChild(b);rep.appendChild(pr);
  R.appendChild(rep);R.scrollIntoView();
  $('msg').textContent=T('تم إنشاء التقرير أسفل الصفحة','The report is created below');
  saveResult();
}
function collectMeta(){['org','assessor','date','scope'].forEach(function(k){meta[k]=$(k).value.trim()});save()}
function init(r){
  sys=r[0];r[1].forEach(function(t){tools[t.id]=t});load();applyMeta();build();renderSavedBar();
  ['org','assessor','date','scope'].forEach(function(k){$(k).addEventListener('input',collectMeta)});
  $('make').addEventListener('click',report);
  $('export').addEventListener('click',function(){collectMeta();var b=new Blob([JSON.stringify({meta:meta,ans:ans,notes:notes},null,1)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='security-assessment.json';document.body.appendChild(a);a.click();a.remove()});
  $('import').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var fr=new FileReader();fr.onload=function(){try{var d=JSON.parse(fr.result);meta=d.meta||{};ans=d.ans||{};notes=d.notes||{};save();applyMeta();build();$('msg').textContent=T('تم استيراد الإجابات','Answers imported')}catch(x){$('msg').textContent=T('الملف غير صالح','The file is not valid')}};fr.readAsText(f)});
  $('clear').addEventListener('click',function(){if(!confirm(T('مسح كل الإجابات؟','Clear all answers?')))return;ans={};notes={};meta={};save();applyMeta();build();$('report').hidden=true;$('report').textContent=''});
}
window.__renderAssess=function(){build();if($('report')&&!$('report').hidden){report()}};
Promise.all([fetch('/hisn/data/system.json?v=4').then(function(r){return r.json()}),fetch('/hisn/data/tools.json?v=4').then(function(r){return r.json()})]).then(init).catch(function(){$('err').hidden=false});
})();
