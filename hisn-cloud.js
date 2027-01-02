(function () {
function L(ar,en){return document.documentElement.getAttribute('lang')==='en'?en:ar}
  'use strict';
  var SB = 'https://looepytttvyowhtenmnp.supabase.co';
  var KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
  var SS = 'hisn.cloud.session';
  var LS = 'qalabi-security-assess-v1';
  var AT = 'hisn.cloud.at';
  var s = null, lastErr = '', busy = false, timer = null;
  var dead = false;
  /* هل الجلسة المخزّنة لسه شغالة؟ التوكن بيفضل شكله سليم بعد ما الحساب يتقفل أو يتشال،
     فلازم نسأل السيرفر نفسه قبل ما نكتب «متزامن». */
  function verifySession() {
    if (!s) { dead = false; return Promise.resolve(); }
    if (s.exp && s.exp * 1000 < Date.now() + 60000) { dead = true; return Promise.resolve(); }
    return fetch(SB + '/auth/v1/user', { headers: { apikey: KEY, Authorization: 'Bearer ' + s.at } })
      .then(function (r) { dead = (r.status === 401 || r.status === 403 || r.status === 400); })
      .catch(function () { dead = true; });
  }


  try { s = JSON.parse(localStorage.getItem(SS) || 'null'); } catch (e) { s = null; }

  function writeSession(v) {
    try { v ? localStorage.setItem(SS, JSON.stringify(v)) : localStorage.removeItem(SS); } catch (e) {}
  }

  function api(path, opt) {
    opt = opt || {};
    return fetch(SB + '/rest/v1/' + path, {
      method: opt.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        apikey: KEY,
        Authorization: 'Bearer ' + s.at,
        Prefer: opt.prefer || ''
      },
      body: opt.body
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (x) { throw new Error('HTTP ' + r.status + ' ' + x.slice(0, 120)); });
      return r.status === 204 ? null : r.json().catch(function () { return null; });
    });
  }

  function authReq(path, body) {
    return fetch(SB + '/auth/v1/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error_description || j.msg || j.message || ('HTTP ' + r.status));
        return j;
      });
    });
  }

  function adopt(j, email) {
    s = { at: j.access_token, rt: j.refresh_token, uid: j.user && j.user.id, email: email };
    writeSession(s);
  }

  function localDoc() {
    try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; }
  }

  function pull() {
    if (!s) return Promise.resolve(false);
    return api('hisn_assessments?select=data,updated_at&user_id=eq.' + s.uid).then(function (rows) {
      var row = rows && rows[0];
      if (!row) return false;
      var mine = localStorage.getItem(AT) || '';
      if (String(row.updated_at) <= mine) return false;
      try { localStorage.setItem(LS, JSON.stringify(row.data || {})); localStorage.setItem(AT, row.updated_at); } catch (e) {}
      return true;
    });
  }

  function push() {
    if (!s || dead) return Promise.resolve();
    if (busy) return Promise.resolve();
    busy = true;
    paint('sync');
    var now = new Date().toISOString();
    return api('hisn_assessments?on_conflict=user_id', {
      method: 'POST',
      prefer: 'resolution=merge-duplicates,return=minimal',
      body: JSON.stringify([{ user_id: s.uid, data: localDoc(), updated_at: now }])
    }).then(function () {
      try { localStorage.setItem(AT, now); } catch (e) {}
      lastErr = ''; paint('ok');
    }).catch(function (e) {
      lastErr = e.message || 'error'; paint('err');
    }).then(function () { busy = false; });
  }

  function soon() {
    clearTimeout(timer);
    timer = setTimeout(push, 700);
  }

  /* ---------- الواجهة ---------- */
  var CSS = '#hcloud-btn{position:fixed;bottom:16px;right:16px;z-index:9000;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:1px solid #12233a22;background:#fff;color:#12233a;font:600 13px/1 system-ui,"Segoe UI",Tahoma,sans-serif;box-shadow:0 6px 24px #12233a2b;cursor:pointer}'
    + '#hcloud-btn[data-st=sync]{color:#b26a00}#hcloud-btn[data-st=err]{color:#c0392b}'
    + '#hcloud-btn i{width:8px;height:8px;border-radius:50%;background:#1f9d63;display:inline-block}'
    + '#hcloud-btn[data-st=sync] i{background:#e0a800}#hcloud-btn[data-st=err] i{background:#c0392b}'
    + '#hcloud{position:fixed;inset:0;z-index:9001;background:#0b162280;display:flex;align-items:center;justify-content:center;padding:16px}'
    + '#hcloud .box{background:#fff;border-radius:16px;padding:22px;max-width:420px;width:100%;font:14px/1.7 system-ui,"Segoe UI",Tahoma,sans-serif;color:#12233a}'
    + '#hcloud h3{margin:0 0 6px;font-size:17px}'
    + '#hcloud p{margin:0 0 12px;font-size:13px;color:#5d6c7a}'
    + '#hcloud label{display:block;font-size:12.5px;margin:8px 0 4px;color:#5d6c7a}'
    + '#hcloud input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cfd8e0;border-radius:10px;font:inherit;direction:ltr}'
    + '#hcloud .row{display:flex;gap:8px;margin-top:14px}'
    + '#hcloud button{flex:1;padding:11px 12px;border-radius:10px;border:1px solid #12233a;background:#12233a;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}'
    + '#hcloud button.ghost{background:#fff;color:#12233a}'
    + '#hcloud .msg{margin-top:12px;font-size:12.5px;min-height:18px}'
    + '#hcloud .msg.bad{color:#c0392b}#hcloud .msg.ok{color:#1f9d63}'
    + '#hcloud .close{position:absolute;top:10px;right:14px;background:none;border:0;font-size:22px;color:#8b98a4;cursor:pointer;padding:4px}'
    + 'html.hisn-cloud-in [data-cloud-hide]{display:none!important}'
    + '[data-cloud-show]{display:none}html.hisn-cloud-in [data-cloud-show]{display:inline}';

  function ensureUI() {
    if (!document.getElementById('hcloud-style')) {
      var st = document.createElement('style');
      st.id = 'hcloud-style'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('hcloud-btn')) {
      var b = document.createElement('button');
      b.id = 'hcloud-btn'; b.type = 'button';
      b.innerHTML = '<i></i><span id="hcloud-label">'+L('المزامنة السحابية','Cloud sync')+'</span>';
      b.addEventListener('click', openPanel);
      document.body.appendChild(b);
    }
  }

  function setBtn(state) {
    var b = document.getElementById('hcloud-btn');
    var l = document.getElementById('hcloud-label');
    if (!b || !l) return;
    b.setAttribute('data-st', dead ? 'err' : (state || (lastErr ? 'err' : 'ok')));
    l.textContent = state === 'sync' ? L('بيزامن…','Syncing…') : (!s ? L('المزامنة السحابية','Cloud sync') : dead ? L('سجّل دخولك تاني','Sign in again') : (lastErr ? L('المزامنة فيها مشكلة','Sync has a problem') : L('متزامن','Synced')));
  }

  function paint(state) {
    try { document.documentElement.classList.toggle('hisn-cloud-in', !!s && !dead); } catch (e) {}
    setBtn(state || (lastErr ? 'err' : 'ok'));
  }

  function openPanel() {
    var old = document.getElementById('hcloud');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'hcloud';
    d.innerHTML = (s && !dead) ? signedInHTML() : signInHTML();
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    var box = d.querySelector('.box');
    box.style.position = 'relative';
    var x = document.createElement('button');
    x.className = 'close'; x.type = 'button'; x.textContent = '×';
    x.addEventListener('click', function () { d.remove(); });
    box.appendChild(x);
    wire(d);
  }

  function signInHTML() {
    return '<div class="box"><h3>احفظ التقييم على حسابك</h3>'
      + '<p>سجّل دخولك بالبريد وكلمة السر، والتقييم بيتحفظ في حسابك ويفتح على أي جهاز. من غير تسجيل دخول، التقييم بيفضل في المتصفح ده بس.</p>'
      + '<label>البريد</label><input id="hc-email" type="email" autocomplete="email">'
      + '<label>كلمة السر (٦ حروف على الأقل)</label><input id="hc-pass" type="password" autocomplete="current-password">'
      + '<div class="row"><button type="button" id="hc-in">دخول</button>'
      + '<button type="button" class="ghost" id="hc-up">حساب جديد</button></div>'
      + '<div class="msg" id="hc-msg"></div></div>';
  }

  function signedInHTML() {
    var at = '';
    try { at = localStorage.getItem(AT) || ''; } catch (e) {}
    return '<div class="box"><h3>التقييم متزامن</h3>'
      + '<p dir="ltr" style="text-align:start">' + (s.email || '') + '</p>'
      + '<div style="font-size:12.5px;color:#5d6c7a">آخر مزامنة: ' + (at ? at.replace('T', ' ').slice(0, 16) : 'الآن') + '</div>'
      + '<div class="row"><button type="button" id="hc-now">زامن الآن</button>'
      + '<button type="button" class="ghost" id="hc-out">خروج</button></div>'
      + '<div class="msg" id="hc-msg"></div></div>';
  }

  function msg(text, kind) {
    var m = document.getElementById('hc-msg');
    if (m) { m.textContent = text; m.className = 'msg ' + (kind || ''); }
  }

  function wire(d) {
    var inB = d.querySelector('#hc-in'), upB = d.querySelector('#hc-up');
    var nowB = d.querySelector('#hc-now'), outB = d.querySelector('#hc-out');
    function creds() {
      return {
        email: ((d.querySelector('#hc-email') || {}).value || '').trim(),
        password: (d.querySelector('#hc-pass') || {}).value || ''
      };
    }
    if (inB) inB.addEventListener('click', function () {
      var c = creds();
      if (!c.email || !c.password) { msg('اكتب البريد وكلمة السر', 'bad'); return; }
      msg('بيدخل…', '');
      authReq('token?grant_type=password', c).then(function (j) {
        adopt(j, c.email);
        return pull().then(function () { return push(); });
      }).then(function () {
        sessionStorage.setItem('hisn.cloud.reload', '1');
        location.reload();
      }).catch(function (e) {
        msg(e.message === 'Invalid login credentials' ? 'البريد أو كلمة السر غلط' : e.message, 'bad');
      });
    });
    if (upB) upB.addEventListener('click', function () {
      var c = creds();
      if (!c.email || c.password.length < 6) { msg('اكتب بريد وكلمة سر ٦ حروف على الأقل', 'bad'); return; }
      msg('جارٍ إنشاء الحساب…', '');
      authReq('signup', c).then(function (j) {
        adopt(j, c.email);
        return pull().then(function () { return push(); });
      }).then(function () {
        sessionStorage.setItem('hisn.cloud.reload', '1');
        location.reload();
      }).catch(function (e) { msg(e.message, 'bad'); });
    });
    if (nowB) nowB.addEventListener('click', function () {
      msg('بيزامن…', '');
      push().then(function () { msg(lastErr ? lastErr : 'تم', lastErr ? 'bad' : 'ok'); paint(); });
    });
    if (outB) outB.addEventListener('click', function () { s = null; writeSession(null); d.remove(); paint(); });
  }

  /* ---------- التشغيل ---------- */
  function boot() {
    ensureUI();
    paint();
    var origSave = window.save;
    if (typeof origSave === 'function') {
      window.save = function () {
        var r = origSave.apply(window, arguments);
        if (s) soon();
        return r;
      };
    }
    /* the page keeps its save() private (window.save is undefined), so also hook the form's own events */
    ['change', 'input'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var t = e.target;
        if (s && t && t.closest && t.closest('#form')) soon();
      }, true);
    });
    if (s) verifySession().then(function () {
      paint();
      if (dead) return;
      if (sessionStorage.getItem('hisn.cloud.reload')) sessionStorage.removeItem('hisn.cloud.reload');
      pull().then(function (changed) {
        paint();
        if (changed) { location.reload(); }
      }).catch(function (e) { lastErr = e.message; paint('err'); });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
