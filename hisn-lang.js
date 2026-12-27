/* سور — طبقة اللغات لمسارات /fr/ /de/ … */
(function () {
  'use strict';
  var L = window.HISN_LANG, D = window.HISN_DICT || {};
  if (!L || L === 'ar' || L === 'en') return;
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, TEXTAREA: 1 };
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function tr(t) {
    var k = norm(t), v = D[k];
    if (v === undefined) return t;
    var lead = /^\s*/.exec(t)[0], trail = /\s*$/.exec(t)[0];
    return lead + v + trail;
  }
  var seen = new WeakMap();
  function walk() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (SKIP[p]) return NodeFilter.FILTER_REJECT;
      return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } });
    while (w.nextNode()) {
      var n = w.currentNode;
      if (!seen.has(n)) seen.set(n, n.nodeValue);
      var o = seen.get(n), v = tr(o);
      if (v !== o && n.nodeValue !== v) n.nodeValue = v;
    }
    for (var i = 0; i < ATTRS.length; i++) {
      var els = document.querySelectorAll('[' + ATTRS[i] + ']');
      for (var j = 0; j < els.length; j++) {
        var el = els[j], a = ATTRS[i], cur = el.getAttribute(a);
        if (!el.__hl) el.__hl = {};
        if (!(a in el.__hl)) el.__hl[a] = cur;
        var v2 = tr(el.__hl[a]);
        if (v2 !== cur) el.setAttribute(a, v2);
      }
    }
  }
  function start() {
    walk();
    new MutationObserver(function () { walk(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
