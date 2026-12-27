(function(){
'use strict';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function renderSystem(sys,tools){
  var box=document.getElementById('stages');
  var EN=(window.SOOR_LANG&&SOOR_LANG.lang&&SOOR_LANG.lang()==='en');
  function pick(a,b){return (EN&&b)?b:a}
  box.innerHTML='';
  sys.stages.forEach(function(s,i){
    var d=el('details','stage');if(i===0)d.open=true;d.id='stage-'+s.id;
    var sm=el('summary');sm.appendChild(el('span','num',String(s.n)));
    var tt=el('span');tt.appendChild(el('span','t',pick(s.title,s.titleEn)));tt.appendChild(el('span','g',pick(s.goal,s.goalEn)));sm.appendChild(tt);d.appendChild(sm);
    var b=el('div','body');
    var a=el('div');a.appendChild(el('h4',null,pick('ما يفعله قطاع الأمن في هذه المرحلة','What the security industry does at this stage')));a.appendChild(el('p',null,pick(s.industry,s.industryEn)));b.appendChild(a);
    var c=el('div');c.appendChild(el('h4',null,pick('الضوابط الأساسية','Core controls')));var u=el('ul');pick(s.controls,s.controlsEn).forEach(function(x){u.appendChild(el('li',null,x))});c.appendChild(u);b.appendChild(c);
    var tl=el('div');tl.appendChild(el('h4',null,pick('أدوات مجانية لهذه المرحلة','Free tools for this stage')));var ch=el('div','toolchips');
    s.tools.forEach(function(id){var t=tools[id];if(!t)return;var l=el('a',null,t.name);l.href='tools.html#tool-'+id;ch.appendChild(l)});
    tl.appendChild(ch);b.appendChild(tl);
    var h=el('div');h.appendChild(el('h4',null,pick('متى تحتاج مختصاً','When you need a specialist')));h.appendChild(el('p',null,pick(s.hire,s.hireEn)));b.appendChild(h);
    d.appendChild(b);box.appendChild(d);
  });
  var m=/^#stage-(.+)$/.exec(location.hash);if(m){var e=document.getElementById('stage-'+m[1]);if(e){e.open=true;e.scrollIntoView()}}
}
window.__renderSystem=function(){ if(window.__sys) renderSystem(window.__sys, window.__tools||{}) };
Promise.all([fetch('/hisn/data/system.json?v=2').then(function(r){return r.json()}),fetch('/hisn/data/tools.json?v=2').then(function(r){return r.json()})]).then(function(r){
  var sys=r[0],tools={};r[1].forEach(function(t){tools[t.id]=t});
  window.__sys=sys; window.__tools=tools;
  renderSystem(sys,tools);
}).catch(function(){document.getElementById('err').hidden=false});
})();
