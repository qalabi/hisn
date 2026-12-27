/* سور — الترجمة الإنجليزية للصفحة الرئيسية + مبدّل اللغة.
   لا يضيف أي وعد جديد: كل نص هنا ترجمة أمينة لما في النسخة العربية. */
(function () {
  var EN = {
    "doc.title": "Protection systems by type, and a package you choose yourself | Soor",
    "doc.desc": "Pick what you protect, then one of three levels. Free open-source tools with their licence and official link, plus a deployment plan and a printable report.",


    "brand.name": "Soor",
    "plan.start": "Start with:",
    "plan.tools": "Core tools:",
    "plan.chk": "Check when done:",
    "foot.legal": "© 2026 Soor · Hisn — All rights reserved. Copying this site, its design or its data, or republishing it without written permission, is not allowed.",
    "grp.group": "Masar · group of sites",
    "grp.all": "All group sites →",
    "grp.account": "your account across all sites",
    "nav.packages": "Packages",
    "nav.baseline": "Baseline",
    "nav.runbook": "Incident guide",
    "nav.benchmark": "Benchmark",
    "nav.system": "System",
    "nav.assess": "Assessment",
    "nav.tools": "Tools library",
    "nav.report": "Report",

    "hero.kicker": "Soor",
    "hero.h1": "Protection systems built around what you protect, and you choose the package yourself.",
    "hero.lead": "Choose what you protect, then the level of protection that fits. Every package is built from free open-source tools, with their licence and official link, and comes with a deployment plan in order, a baseline, an incident guide, and a printable report.",
    "hero.cta1": "Choose your package",
    "hero.cta2": "Start the self-assessment",

    "sec1.title": "Choose what you protect",
    "sec1.note": "Each type has its own tools. Pick the closest one.",
    "sec2.title": "Choose the package",
    "sec2.note": "Three levels for {type}. Each level includes the one before it.",
    "sec2.free": "Free",
    "tier.free": "Free",
    "sec3.title": "Compare the three levels",
    "sec3.note": "The number is how many tools the layer gets in that level. A dash means the layer is not included.",
    "sec4.title": "Not sure which package fits?",
    "sec4.body": "Answer the self-assessment questions and we will show you what is missing, then give you a report you can print or hand to whoever helps you.",
    "sec4.cta": "Start the assessment",
    "sec5.title": "How a package works",
    "step1.t": "Your type",
    "step1.d": "You say what you protect.",
    "step2.t": "Your package",
    "step2.d": "You pick Basic, Advanced or Full.",
    "step3.t": "Your plan",
    "step3.d": "The plan opens in order, step by step.",
    "step4.t": "Your report",
    "step4.d": "Print the report or save it as PDF.",
    "src.title": "The source, and who is responsible",
    "src.i1": "Every tool on this page has its official link and its licence, and what is written here is what stood in the official source on 4 December 2026. Licences change, so check the official link before relying on it.",
    "src.i2": "We do not test the tools, do not install them and do not run them for you. There is no guarantee of protection and no commitment to a response time.",
    "src.i3": "The decision and the execution are your responsibility, or the responsibility of whoever you bring in.",

    "sample.title": "A sample of the report",
    "sample.note": "Real excerpts from the report generated for the Advanced package: the first step of the deployment plan, and the first baseline items. The report body itself is in Arabic. The rest appears in full in the printable report.",
    "sample.rep": "Protection package report: {type} · {tier} package",
    "sample.date": "Date · package · deployment plan · baseline · incident guide",
    "sample.plan": "2. Deployment plan",
    "sample.start": "Start with:",
    "sample.base": "3. Baseline",
    "sample.rest": "The rest, the deployment plan and baseline for every layer plus the incident guide, appears in full in the printable report.",
    "sample.open": "Open the full report",

    "sec6.title": "What we do not offer",
    "sec6.i1": "No managed service: we do not install the tools or run them for you.",
    "sec6.i2": "No round-the-clock monitoring, and no incident response team.",
    "sec6.i3": "No penetration testing and no compliance audit.",
    "sec6.i4": "No guarantee of protection, and no commitment to a response time.",
    "sec6.i5": "We have not tested the tools ourselves. Licences are as they appeared in their official sources, so check them before relying on them.",
    "sec6.note": "Soor is a free guide that gathers free tools and puts them in order. The decision and the work are yours, or whoever you hire.",

    "proof.certs": "Certifications",
    "proof.stats": "Numbers",

    "tier.label": "{tier} package",
    "tier.choose": "Choose the {tier} package",
    "tier.buy": "Buy now",
    "tier.tools": "Tools in this package ({n})",
    "tier.noExtra": "No extra tool for this type",
    "tier.count": "{n}",

    "cmp.layer": "Layer",
    "cmp.plan": "Deployment plan and report",
    "cmp.opt": "Optional tools",
    "cmp.included": "✓",

    "foot.label": "Masar group sites:",
    "foot.free": "Soor is a free information site. No sales, no payment, no accounts. Tool licences are as they appeared in their official sources on 4 December 2026 and may change, so check the official link before relying on them. We have not tested the tools ourselves.",
    "foot.shop": "Soor is an information site. The three packages are free. The paid package is bought from a product page on an external sales platform; no payment happens inside this site. Tool licences are as they appeared in their official sources on 4 December 2026 and may change, so check the official link before relying on them. We have not tested the tools ourselves."
  };
  var KEY = "soor.lang";

  /* لو الصفحة مبنية بلغة مسار (/fr/ /de/ …) دي هي اللغة الثابتة: مفيش تبديل جوه الصفحة */
  function fixed() { var f = window.HISN_LANG; return (f && f !== "ar" && f !== "en") ? f : null; }
  function lang() { var f = fixed(); if (f) return f; return document.documentElement.getAttribute("lang") === "en" ? "en" : "ar"; }
  function t(k, ar) { var v = EN[k]; return lang() === "en" && v ? v : ar; }
  function fill(s, map) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : m; }); }
  function nTools(n) {
    if (lang() === "en") return n === 1 ? "1 tool" : n + " tools";
    return n === 1 ? "أداة واحدة" : n === 2 ? "أداتان" : n <= 10 ? n + " أدوات" : n + " أداة";
  }

  var arTitle = document.title;
  var descEl = document.querySelector('meta[name="description"]');
  var arDesc = descEl ? descEl.getAttribute("content") : "";

  function setLang(v) {
    if (fixed() && v !== fixed()) return; /* التنقل بين اللغات بالمسارات، مش بالتبديل */
    if (fixed()) return;
    var en = v === "en";
    var root = document.documentElement;
    root.setAttribute("lang", en ? "en" : "ar");
    root.setAttribute("dir", en ? "ltr" : "rtl");
    try { localStorage.setItem(KEY, en ? "en" : "ar"); } catch (e) {}
    document.title = en ? (EN["doc.title"] || arTitle) : arTitle;
    if (descEl) descEl.setAttribute("content", en ? (EN["doc.desc"] || arDesc) : arDesc);
    document.querySelectorAll("[data-t]").forEach(function (el) {
      if (!el.hasAttribute("data-ar")) el.setAttribute("data-ar", el.innerHTML);
      var k = el.getAttribute("data-t");
      el.innerHTML = en && EN[k] ? EN[k] : el.getAttribute("data-ar");
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === (en ? "en" : "ar")));
    });
    if (typeof window.soorRerender === "function") window.soorRerender();
    try { sweep(); } catch (e) {}
  }


  /* كنس أي عنصر [data-t] اتزرع بعد تبديل اللغة (هيدر/فوتر بيتحقنوا متأخر).
     بينفّذ مرة واحدة عند التحميل ومرة بعد كل تبديل لغة — مفيش مراقب، عشان مايبقاش فيه حلقة. */
  function sweep() {
    var en = lang() === "en";
    document.querySelectorAll("[data-t]").forEach(function (el) {
      if (!el.hasAttribute("data-ar")) el.setAttribute("data-ar", el.innerHTML);
      var k = el.getAttribute("data-t");
      var want = en && EN[k] ? EN[k] : el.getAttribute("data-ar");
      if (el.children.length === 0 && el.innerHTML !== want) el.innerHTML = want;
    });
  }
  window.SOOR_SWEEP = sweep;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(sweep, 0); });
  else setTimeout(sweep, 0);
  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ar") return q;
    try { if (localStorage.getItem(KEY) === "en") return "en"; if (localStorage.getItem(KEY) === "ar") return "ar"; } catch (e) {}
    var declared = document.documentElement.getAttribute("lang");
    if (declared === "en" || declared === "ar") return declared;
    return "ar";
  }

  window.SOOR_LANG = { EN: EN, lang: lang, t: t, fill: fill, nTools: nTools, setLang: setLang, initial: initialLang() };
  // الاتجاه واللغة مبكراً حتى لا تقفز الصفحة عند التحميل
  var init = initialLang();
  if (!fixed()) {
    document.documentElement.setAttribute("lang", init);
    document.documentElement.setAttribute("dir", init === "en" ? "ltr" : "rtl");
  }
})();
