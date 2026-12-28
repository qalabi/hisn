#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""بناء نسخ اللغات لسور."""
import json, os, re, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')
SRC = os.path.join(ROOT, 'i18n', 'src')
BASE = 'https://qalabi.github.io/hisn'
LANGS = ['ar', 'en', 'fr', 'es', 'de', 'pt', 'ru', 'zh', 'hi', 'id', 'tr', 'ur']
RTL = {'ar', 'ur'}
PAGES = ['index', 'system', 'tools', 'assess', 'report', 'runbook', 'baseline', 'benchmark', '404']
KEEP = {'.git', 'dist', 'i18n', 'node_modules'}

cat = json.load(open(os.path.join(ROOT, 'i18n', 'cat.json'), encoding='utf-8'))
AVAIL = [l for l in LANGS if l in ('ar', 'en') or l in cat]  # بنعلن بس اللغات اللي اتبنت فعلًا


def url(page, lang):
    if lang == 'ar':
        return BASE + '/' if page == 'index' else BASE + '/' + page + '.html'
    if lang == 'en':
        return BASE + '/index-en.html' if page == 'index' else BASE + '/' + page + '-en.html'
    if page == 'index':
        return BASE + '/' + lang + '/'   # صيغة واحدة: الشرطة في التلاتة (canonical · hreflang · sitemap)
    return BASE + '/' + lang + '/' + page + '.html'


def link_target(name, lang):
    if name == 'index.html':
        return '/hisn/' if lang == 'ar' else ('/hisn/index-en.html' if lang == 'en' else '/hisn/' + lang + '/')
    stem = name[:-5]
    if lang == 'ar':
        return '/hisn/' + name
    if lang == 'en':
        return '/hisn/' + stem + '-en.html'
    return '/hisn/' + lang + '/' + name


TAG = re.compile(r'<[^>]*>')


def _lookup(chunk, table):
    """يترجم نص عقدة كاملة (بعد توحيد المسافات) — مش استبدال جزئي جوه الكلمة."""
    raw = chunk
    if not raw or not re.search(r'[\u0600-\u06FF]', raw):
        return raw
    lead = raw[:len(raw) - len(raw.lstrip())]
    trail = raw[len(raw.rstrip()):]
    key = ' '.join(raw.split())
    v = table.get(key)
    if v is None:
        return raw
    return lead + v + trail


def translate(html, table):
    out = []
    pos = 0
    skip_until = None
    for m in TAG.finditer(html):
        text = html[pos:m.start()]
        if skip_until is None:
            out.append(_lookup(text, table))
        else:
            out.append(text)
        tag = m.group(0)
        low = tag.lower()
        if skip_until is None and re.match(r'<(script|style)\b', low):
            skip_until = '</' + low[1:].split()[0].rstrip('>')
        elif skip_until is not None and low.startswith(skip_until):
            skip_until = None
        def attr_sub(mm):
            name, val = mm.group(1), mm.group(2)
            if name.lower() in ('placeholder', 'aria-label', 'title', 'alt', 'content'):
                v2 = table.get(' '.join(val.split()))
                if v2 is not None:
                    return '%s="%s"' % (name, v2)
            return mm.group(0)
        out.append(re.sub(r'([a-zA-Z-]+)="([^"]*)"', attr_sub, tag))
        pos = m.end()
    out.append(_lookup(html[pos:], table))
    return ''.join(out)


def fix_links(html, lang):
    html = re.sub(r'(href|src)="([a-z0-9-]+\.html)"',
                  lambda m: m.group(1) + '="' + link_target(m.group(2), lang) + '"', html)
    def abs_(m):
        attr, v = m.group(1), m.group(2)
        if v.startswith(('http://', 'https://', '//', '#', 'mailto:', 'data:', 'javascript:', '/')):
            return m.group(0)
        return attr + '="' + BASE + '/' + v + '"'
    return re.sub(r'(href|src)="([^"]+)"', abs_, html)


def head_block(page, lang):
    out = ['<link rel="canonical" href="%s">' % url(page, lang)]
    for l in AVAIL:
        out.append('<link rel="alternate" hreflang="%s" href="%s">' % (l, url(page, l)))
    out.append('<link rel="alternate" hreflang="x-default" href="%s">' % url(page, 'ar'))
    return ''.join(out)



META_TX = {
 'fr': {
  "27 سؤالاً تخرج بتقرير درجات وخطة عمل يمكن عرضه على عميل أو مستشار.": "27 questions qui aboutissent à un rapport de scores et à un plan d'action à présenter à un client ou à un consultant.",
  "خط أساس مكتوب لكل طبقة من طبقات الحماية.": "Une base de référence écrite pour chaque couche de protection.",
  "اختر نوع ما تحميه ثم باقة من ثلاث درجات. أدوات حرة مفتوحة المصدر بترخيصها ورابطها الرسمي، مع خطة نشر وتقرير قابل للطباعة.": "Choisissez ce que vous protégez, puis une formule en trois niveaux. Des outils libres et open source avec leur licence et leur lien officiel, un plan de déploiement et un rapport imprimable.",
  "تقرير قابل للطباعة للحزمة المختارة.": "Un rapport imprimable pour la formule choisie.",
  "دليل حادث من ست مراحل وبطاقات لسيناريوهات شائعة.": "Un guide d'incident en six étapes et des fiches pour les scénarios courants.",
  "تسع مراحل لحماية مؤسسة صغيرة، كل مرحلة بضوابطها وأدواتها المجانية الحقيقية، مع تقييم يخرج تقريراً.": "Neuf étapes pour protéger une petite organisation, chacune avec ses contrôles et ses vrais outils gratuits, et une évaluation qui produit un rapport.",
  "دليل عربي لأدوات الأمن المجانية ومفتوحة المصدر مرتبة حسب المهمة، مع الرابط الرسمي لكل أداة وما تناسبه ومستوى صعوبتها.": "Un guide des outils de sécurité gratuits et open source, classés par tâche, avec le lien officiel de chaque outil, ce à quoi il convient et son niveau de difficulté.",
 },
}


def localize_meta(html, lang):
    table = META_TX.get(lang)
    if not table:
        return html
    def sub(m):
        v = m.group(2)
        return m.group(1) + table.get(v, v) + m.group(3)
    for pat in (r'(<meta name="description" content=")([^"]*)(")',
                r'(<meta property="og:description" content=")([^"]*)(")',
                r'(<meta property="og:title" content=")([^"]*)(")'):
        html = re.sub(pat, sub, html)
    return html

def fix_head(html, page, lang):
    d = 'rtl' if lang in RTL else 'ltr'
    html = re.sub(r'<html lang="[a-z]+" dir="(?:rtl|ltr)"', '<html lang="%s" dir="%s"' % (lang, d), html, count=1)
    html = re.sub(r'<link rel="canonical"[^>]*>', '', html)
    html = re.sub(r'<link rel="alternate" hreflang="[^"]*"[^>]*>', '', html)
    html = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda m: m.group(1) + url(page, lang) + m.group(2), html)
    if lang not in ('ar', 'en'):
        html = html.replace('"inLanguage": "ar"', '"inLanguage": "%s"' % lang)
    html = localize_meta(html, lang)
    return html.replace('</head>', head_block(page, lang) + '</head>', 1)


def runtime(html, page, lang):
    data = json.dumps(cat[lang], ensure_ascii=False).replace('</', '<\\/')
    boot = ('<script>window.HISN_LANG=%s;window.HISN_DICT=%s;</script>'
            '<script src="%s/hisn-lang.js?v=17" defer></script>') % (json.dumps(lang), data, BASE)
    redirect = ("<script>(function(){var m=/[?&]lang=([a-z]{2})(?:&|$)/.exec(location.search);"
                "if(m&&m[1]!=='%s'){var p=location.pathname.split('/').pop()||'index.html';"
                "var b='%s/';location.replace(b+(m[1]==='ar'?'':(m[1]==='en'?p.replace(/\\.html$/,'-en.html'):m[1]+'/'+p))+location.hash);}})();</script>") % (lang, BASE)
    # اللغة لازم تتعرّف قبل أي سكربت في الهيد (i18n.js بيسأل عنها)
    html = html.replace('</head>', redirect + boot + '</head>', 1)
    return html


def sitemap():
    rows = []
    for page in PAGES:
        if page == '404':
            continue
        for l0 in AVAIL:
            rows.append('  <url><loc>%s</loc>' % url(page, l0))
            for l in AVAIL:
                rows.append('    <xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (l, url(page, l)))
            rows.append('    <xhtml:link rel="alternate" hreflang="x-default" href="%s"/>' % url(page, 'ar'))
            rows.append('  </url>')
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + '\n'.join(rows) + '\n</urlset>\n')


def main():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    for name in os.listdir(ROOT):
        if name in KEEP or name.endswith('.html') or name == 'sitemap.xml':
            continue
        s = os.path.join(ROOT, name)
        d = os.path.join(DIST, name)
        shutil.copytree(s, d) if os.path.isdir(s) else shutil.copy2(s, d)
    n = 0
    for page in PAGES:
        ar = open(os.path.join(SRC, page + '.html'), encoding='utf-8').read()
        en = open(os.path.join(SRC, page + '-en.html'), encoding='utf-8').read()
        for lang in AVAIL:
            if lang == 'ar':
                html = ar
            elif lang == 'en':
                html = en
            else:
                html = translate(ar, cat[lang])
            html = fix_head(html, page, lang)
            html = fix_links(html, lang)
            if lang not in ('ar', 'en'):
                html = runtime(html, page, lang)
            if lang == 'ar':
                out = os.path.join(DIST, 'index.html' if page == 'index' else page + '.html')
            elif lang == 'en':
                out = os.path.join(DIST, 'index-en.html' if page == 'index' else page + '-en.html')
            else:
                os.makedirs(os.path.join(DIST, lang), exist_ok=True)
                out = os.path.join(DIST, lang, 'index.html' if page == 'index' else page + '.html')
            open(out, 'w', encoding='utf-8').write(html)
            n += 1
    open(os.path.join(DIST, 'sitemap.xml'), 'w', encoding='utf-8').write(sitemap())
    print('langs:', ', '.join(AVAIL), '| pages:', len(PAGES), '| files:', n, '| cats:', {k: len(v) for k, v in cat.items()})


if __name__ == '__main__':
    main()
