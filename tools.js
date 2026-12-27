(function(){
'use strict';
var CATS={net:'مسح الشبكات ومراقبتها',pass:'كلمات المرور والأسرار',enc:'التشفير والخصوصية',endpoint:'حماية الأجهزة ومكافحة الفيروسات',siem:'تحليل السجلات وSIEM',web:'اختبار تطبيقات الويب',vuln:'فحص الثغرات',forensics:'التحقيق الجنائي وتحليل البرمجيات الخبيثة',osint:'الاستخبارات من المصادر المفتوحة',mobile:'أمن الموبايل',phish:'التصيد والبريد',backup:'النسخ الاحتياطي',harden:'التقوية وقوائم الامتثال',learn:'التعلم والمعامل'};
var CATS_EN={net:'Network scanning and monitoring',pass:'Passwords and secrets',enc:'Encryption and privacy',endpoint:'Device protection and antivirus',siem:'Log analysis and SIEM',web:'Web application testing',vuln:'Vulnerability scanning',forensics:'Forensics and malware analysis',osint:'Open source intelligence',mobile:'Mobile security',phish:'Phishing and email',backup:'Backup',harden:'Hardening and compliance checklists',learn:'Learning and labs'};
var PLAT={w:'ويندوز',l:'لينكس',m:'ماك',a:'أندرويد',web:'ويب'};
var PLAT_EN={w:'Windows',l:'Linux',m:'macOS',a:'Android',web:'Web'};
var LEVEL={b:'مبتدئ',t:'يحتاج سطر أوامر',s:'يحتاج خادماً'};
var LEVEL_EN={b:'Beginner',t:'Needs a command line',s:'Needs a server'};
var data=[],cat='all',q='';
var $=function(id){return document.getElementById(id)};
function en(){return !!(window.SOOR_LANG&&SOOR_LANG.lang&&SOOR_LANG.lang()==='en')}
function pick(a,b){return (en()&&b)?b:a}
function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function tabs(){
  var box=$('tabs');box.textContent='';
  [['all',pick('الكل','All')]].concat(Object.keys(CATS).map(function(k){return [k,pick(CATS[k],CATS_EN[k])]})).forEach(function(c){
    var b=el('button',c[0]===cat?'on':'',c[1]);b.type='button';b.setAttribute('aria-pressed',c[0]===cat?'true':'false');
    b.addEventListener('click',function(){cat=c[0];render()});box.appendChild(b);
  });
}
function card(t){
  var c=el('div','c');c.id='tool-'+t.id;
  var h=el('h2');var a=el('a',null,t.name);a.href=t.url;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label',pick('الموقع الرسمي لأداة '+t.name+' (يفتح في نافذة جديدة)','Official site of '+t.name+' (opens in a new window)'));
  h.appendChild(a);c.appendChild(h);
  var meta=[pick(CATS[t.cat],CATS_EN[t.cat]),pick(LEVEL[t.level],LEVEL_EN[t.level])].concat(t.plat.map(function(p){return pick(PLAT[p],PLAT_EN[p])})).join(' · ');
  c.appendChild(el('small',null,meta));
  c.appendChild(el('p','d',pick(t.desc,t.descEn)));
  var w=el('p','w');
  if(t.status==='archived'){w.textContent=pick('تنبيه: أرشف مالك المستودع المشروع وأصبح للقراءة فقط. لا تعتمد عليه دون التأكد من بديل.','Note: the repository owner archived the project and it is now read-only. Do not rely on it without checking for an alternative.');c.appendChild(w)}
  if(t.status==='stale'){w.textContent=pick('تنبيه: آخر تعديل في المستودع كان في '+t.updated+'. الأفضل البحث عن بديل نشط.','Note: the last change in the repository was in '+t.updated+'. Better to look for an active alternative.');c.appendChild(w)}
  return c;
}
function render(){
  tabs();
  var n=norm(q).split(/\s+/).filter(Boolean);
  var list=data.filter(function(t){
    if(cat!=='all'&&t.cat!==cat)return false;
    for(var i=0;i<n.length;i++){if(t._tx.indexOf(n[i])<0)return false}
    return true;
  });
  var res=$('results');res.textContent='';
  list.forEach(function(t){res.appendChild(card(t))});
  if(!list.length)res.appendChild(el('p','i',pick('مفيش نتائج.','No results.')));
  $('count').textContent=pick('عرض '+list.length+' من '+data.length+' أداة','Showing '+list.length+' of '+data.length+' tools');
}
window.__renderTools=render;
function init(d){
  data=d;data.forEach(function(t){t._tx=norm([t.name,t.id,t.desc,t.descEn,t.who,t.whoEn,t.best,t.bestEn,CATS[t.cat],CATS_EN[t.cat]].join(' '))});
  $('q').addEventListener('input',function(e){q=e.target.value.trim();render()});
  render();
  var m=/^#tool-(.+)$/.exec(location.hash);if(m){var e=document.getElementById('tool-'+m[1]);if(e){e.classList.add('hl');e.scrollIntoView();}}
}
fetch('/hisn/data/tools.json?v=3').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(init).catch(function(){$('err').hidden=false;$('count').textContent='';});
})();
