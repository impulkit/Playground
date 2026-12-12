#!/usr/bin/env python3
"""Make the fast web version of Kyun from dist/index.html.

    python3 tools/split_for_web.py      # → dist-web/index.html + dist-web/b/*.json + dist-web/search.json

dist/index.html carries every story inside one 17 MB file. That is right for sharing a single file
(WhatsApp, offline), but slow to open on mobile data. The web version is a small "shell" with what the
feed needs (titles, hooks, surprising facts, photos, links), plus:
  b/NN.json      article bodies in ~100 buckets, fetched when a story opens (and prefetched just before)
  search.json    extra text for full search, fetched the first time Search opens
"""
import json, os, re, sys, zlib

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
NB = 100
# python3 tools/split_for_web.py --lang hi   -> dist-web/hi/ from dist/hi/index.html
LANG = sys.argv[sys.argv.index('--lang') + 1] if '--lang' in sys.argv else 'en'
SUB = '' if LANG == 'en' else LANG + '/'
src = open(os.path.join(ROOT, 'dist', SUB, 'index.html'), encoding='utf-8').read()


def block(name):
    m = re.search(r'(<script type="application/json" id="d-%s">)(.*?)(</script>)' % name, src, re.S)
    if not m:
        sys.exit('block %s not found' % name)
    return m, json.loads(m.group(2).replace('<\\/', '</'))


def put(html, name, data):
    m = re.search(r'(<script type="application/json" id="d-%s">)(.*?)(</script>)' % name, html, re.S)
    blob = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return html[:m.start()] + m.group(1) + blob + m.group(3) + html[m.end():]


_, NODES = block('NODES')
_, DEEP = block('DEEP')
STOP = set('that this with from they their there have were which when what about into than then them these those also been more most some such only over very your just like even because would could after before while where other many much each make made does doing being here same both well'.split())
HEAVY = ['text', 'st', 'quiz', 'src', 'certNote']
buckets = {}
search = {}
shell = []
for n in NODES:
    i = n['id']
    b = zlib.crc32(i.encode()) % NB
    st = n.get('quiz') or (n.get('st') if (n.get('st') or {}).get('t') == 'predict' else None)
    rec = {k: n[k] for k in HEAVY if k in n}
    rec['links'] = n.get('links', [])
    buckets.setdefault(b, {})[i] = {'n': rec, 'd': DEEP.get(i)}
    light = {k: v for k, v in n.items() if k not in HEAVY and k != 'links'}
    light['links'] = [{'to': l['to']} for l in n.get('links', [])]
    light['b'] = b
    if st and not st.get('allok') and st.get('options'):
        light['hq'] = 1
    d = DEEP.get(i) or {}
    txt = ' '.join(n.get('text', []) + [s.get("h", "") for s in d.get("sec", [])] + [' '.join(map(str, f)) for f in d.get("facts", [])])
    clean = re.sub(r'\[\[@?[a-z0-9-]+\|?([^\]]*)\]\]', r'\1', txt).lower()
    seen, words = set(), []
    have = (n.get('q', '') + ' ' + n.get('hook', '') + ' ' + n.get('wow', '')).lower()
    toks = re.findall(r"[a-z\u00c0-\u024f][a-z\u00c0-\u024f'-]{3,}", clean) if LANG == 'en' else [t for t in re.split(r"[\s.,;:!?()\[\]{}\"'\u201c\u201d\u2018\u2019\u0964\u0965\u2013\u2014/-]+", clean) if len(t) >= 3]
    for w in toks:
        if w not in seen and w not in STOP and w not in have:
            seen.add(w); words.append(w)
    search[i] = ' '.join(words)
    shell.append(light)

_, REL = block('RELATED')
REL = {k: [[r[0], round(r[1], 2), r[2]] for r in v[:6]] for k, v in REL.items()}

# Fast first screen. The page itself carries only what Today's first screen needs: every story's id, subject,
# question and short name, plus hook, surprising fact and links for a small pool (the daily entries, the
# first-visit challenge stories and ~160 photo stories that rotate each build). Everything else (the other
# hooks and facts, related stories, timeline, places, dictionary, photo pages) is one core.<hash>.json that
# the app fetches right after the first paint (app/main.js: Data).
import hashlib, datetime
_, CH = block('CHALLENGE')
_, PT = block('PHOTO_TITLES')
pool = {n['id'] for n in shell if n.get('dt')}
pool |= set((CH or {}).get('start', [])) | {x.get('id') for x in (CH or {}).get('q', [])}
day = (datetime.datetime.utcnow() + datetime.timedelta(hours=5, minutes=30)).strftime('%Y-%m-%d')
cands = sorted((n['id'] for n in shell if n['id'] in PT and n.get('wow') and n.get('hook')),
               key=lambda i: hashlib.md5((day + i).encode()).hexdigest())
pool |= set(cands[:160])
# Today's issue also picks the background to the latest news (its links and closest related stories): ship those too
_daily = sorted((n for n in shell if n.get('dt')), key=lambda n: n['dt'], reverse=True)[:3]
for n in _daily:
    pool |= {l['to'] for l in n.get('links', [])}
    pool |= {r[0] for r in REL.get(n['id'], [])[:4]}
for n in shell:
    if n['id'] in pool:
        n['p'] = 1   # in the page from the start: Today's issue only picks these, so its pages never depend on load timing
LITE = ('hook', 'wow')
core_n = {}
for n in shell:
    core_n[n['id']] = [n.get('hook'), n.get('wow'), [l['to'] for l in n.get('links', [])], n.get('cert')]
    if n['id'] not in pool:
        for k in LITE + ('cert',):
            n.pop(k, None)
        n['links'] = []
core = {'N': core_n, 'RELATED': REL, 'PHOTO_TITLES': PT}
for name in ('TIMELINE', 'PLACES', 'GLOSSARY'):
    core[name] = block(name)[1]
core_blob = json.dumps(core, ensure_ascii=False, separators=(',', ':'))
core_name = 'core.' + hashlib.md5(core_blob.encode()).hexdigest()[:10] + '.json'

# rows instead of objects: [[keys...], [values...], ...]; app/main.js unpacks them before anything else runs
KEYS = []
for n in shell:
    for k in n:
        if k not in KEYS:
            KEYS.append(k)
packed = [KEYS] + [[n.get(k) for k in KEYS] for n in shell]
for r in packed[1:]:
    while r and r[-1] is None:
        r.pop()
out = put(src, 'NODES', packed)
out = put(out, 'RELATED', {})
out = put(out, 'TIMELINE', [])
out = put(out, 'PLACES', [])
out = put(out, 'GLOSSARY', {})
out = put(out, 'PHOTO_TITLES', {k: v for k, v in PT.items() if k in pool})
# Photos for the first screen ride in the page too, so Home and In the News don't wait for photos.json (1 MB).
# photos.json is baked on GitHub after each publish; read the published copy (KYUN_PHOTOS, or the playground
# checkout next to this one) and keep only the pool's entries.
_pj = os.environ.get('KYUN_PHOTOS') or os.path.join(ROOT, '..', 'playground', 'kyun', 'photos.json')
try:
    _allp = json.load(open(_pj, encoding='utf-8'))
except (OSError, ValueError):
    _allp = {}
    print('split_for_web: no photos.json at %s, first-screen photos not baked' % _pj)
_m_bp, _bp = block('BAKED_PHOTOS')
_bp = dict(_bp or {})
for _i in pool:
    _e = _allp.get(_i)
    if _i not in _bp and isinstance(_e, dict) and _e.get('thumb'):
        _bp[_i] = {k: _e[k] for k in ('thumb', 'author', 'license', 'file') if _e.get(k)}
        _bp[_i]['thumb'] = _bp[_i]['thumb'].split('?utm_source=')[0]   # tracking query only
out = put(out, 'BAKED_PHOTOS', _bp)
print('split_for_web: %d first-screen photos baked into the page' % len(_bp))
out = put(out, 'DEEP', {})
out = out.replace('<script type="application/json" id="d-DEEP">', '<script type="application/json" id="d-SPLIT">1</script>\n<script type="application/json" id="d-CORE">"%s"</script>\n<script type="application/json" id="d-DEEP">' % core_name, 1)
# The app code becomes its own hashed file (the browser caches its compiled form) and runs only after the first
# frame has painted, so the page shows today's saved home screen, or the empty frame, before any heavy work.
m_js = re.search(r'<script>\n(/\* Generated by tools/build.py from /content\. \*/.*?)</script>\n</body>', out, re.S)
app_js = m_js.group(1)
app_name = 'app.' + hashlib.md5(app_js.encode()).hexdigest()[:10] + '.js'
out = out[:m_js.start()] + '</body>' + out[m_js.end():]
# The data blocks (story index, app text, subjects...) move to shell.<hash>.json too, so the page the browser must
# read before its first frame is only the styles, the empty frame and two tiny scripts.
shell_data = {}
def _take(m):
    k = m.group(1)
    if k in ('SPLIT', 'CORE'):
        return m.group(0)
    shell_data[k] = json.loads(m.group(2).replace('<\\/', '</'))
    return ''
out = re.sub(r'<script type="application/json" id="d-([A-Z_]+)">(.*?)</script>\n?', _take, out, flags=re.S)
shell_blob = json.dumps(shell_data, ensure_ascii=False, separators=(',', ':'))
shell_name = 'shell.' + hashlib.md5(shell_blob.encode()).hexdigest()[:10] + '.json'
loader = ('<script>(function(){var get=function(){return fetch("%s").then(function(r){if(!r.ok)throw 0;return r.json()})},'
          'D=get().catch(function(){return new Promise(function(ok){setTimeout(ok,800)}).then(get)}),'
          'go=function(){if(go.d)return;go.d=1;D.then(function(j){window.__D=j;var s=document.createElement("script");s.src="%s";document.body.appendChild(s)})};'
          'requestAnimationFrame(function(){setTimeout(go,0)});setTimeout(go,150)})()</script>\n</body>') % (shell_name, app_name)
out = out.replace('</body>', loader, 1) if out.count('</body>') == 1 else out[:out.rfind('</body>')] + loader + out[out.rfind('</body>') + 7:]
out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8"><link rel="preload" href="%s" as="fetch" crossorigin="anonymous"><link rel="preload" href="%s" as="script">' % (shell_name, app_name), 1)
# photos.json (every story's photo link) is needed by the first screen; core (2.8 MB) is not needed by Home or
# In the News, so it downloads at low priority after the shell, the app and the photos
out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8"><link rel="preload" href="%s" as="fetch" crossorigin="anonymous" fetchpriority="low">' % core_name, 1)
out = out.replace('<meta charset="utf-8">', '<meta charset="utf-8"><link rel="preload" href="%sphotos.json" as="fetch" crossorigin="anonymous">' % ('../' if SUB else ''), 1)
# web fonts must never hold up the first paint (system font until Inter arrives)
out = re.sub(r'<link rel="stylesheet" href="(https://fonts.googleapis.com/[^"]+)">',
             lambda m: '<link rel="stylesheet" href="%s" media="print" onload="this.media=&#39;all&#39;">' % m.group(1), out)
# Mark the page as split so the app fetches bodies on demand.
# (the d-SPLIT marker, which tells the app to fetch bodies on demand, is added next to d-CORE above)

d = os.path.join(ROOT, 'dist-web', SUB)
os.makedirs(os.path.join(d, 'b'), exist_ok=True)
for f in os.listdir(os.path.join(d, 'b')):
    os.remove(os.path.join(d, 'b', f))
for f in os.listdir(d):
    if f == 'deep.json' or re.match(r'(core|shell)\.[0-9a-f]+\.json$|app\.[0-9a-f]+\.js$', f):
        os.remove(os.path.join(d, f))
open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(out)
open(os.path.join(d, core_name), 'w', encoding='utf-8').write(core_blob)
open(os.path.join(d, app_name), 'w', encoding='utf-8').write(app_js)
open(os.path.join(d, shell_name), 'w', encoding='utf-8').write(shell_blob)
for b, recs in buckets.items():
    open(os.path.join(d, 'b', '%02d.json' % b), 'w', encoding='utf-8').write(json.dumps(recs, ensure_ascii=False, separators=(',', ':')))
open(os.path.join(d, 'search.json'), 'w', encoding='utf-8').write(json.dumps(search, ensure_ascii=False, separators=(',', ':')))
# copy installable-app files and link-preview pictures
import shutil, html as H
web = os.path.join(ROOT, 'web')
if os.path.isdir(web):
    shutil.copytree(web, d, dirs_exist_ok=True, ignore=(shutil.ignore_patterns('og') if LANG != 'en' else None))
    if LANG != 'en':  # the language's own manifest: lang, and shortcut names from its ui.yml
        mf = os.path.join(d, 'manifest.webmanifest'); m = json.load(open(mf, encoding='utf-8'))
        if LANG == 'hi':
            m['name'] = 'Kyun — हर चीज के नीचे एक क्यों'
            m['description'] = 'हर चीज के नीचे एक क्यों। बड़े सवालों के सीधे जवाब, जांचे गए तथ्यों और असली तस्वीरों के साथ। कोई विज्ञापन नहीं।'
        try:
            import yaml
            ui = yaml.safe_load(open(os.path.join(ROOT, 'content', 'i18n', LANG, 'ui.yml'), encoding='utf-8')) or {}
        except Exception:
            ui = {}
        m['lang'] = LANG
        for sc in m.get('shortcuts', []):
            sc['name'] = ui.get(sc['name'], sc['name'])
        json.dump(m, open(mf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# One tiny page per story at s/<id>.html. WhatsApp and other apps read its preview tags (question, surprising fact,
# subject picture), and a person who taps it lands on that story in the app.
from site_base import BASE as ROOT_BASE  # noqa: E402  (KYUN_BASE, one default)
BASE = ROOT_BASE + SUB
sd = os.path.join(d, 's')
shutil.rmtree(sd, ignore_errors=True); os.makedirs(sd)
WN = {}
_, WJ = block('WORLDS')
plainify = lambda t: re.sub(r'\*+', '', re.sub(r'\[\[@?[a-z0-9-]+\|?([^\]]*)\]\]', r'\1', str(t or '')))
for n in NODES:
    i, w = n['id'], n.get('w', '')
    title, desc = plainify(n.get('q', n.get('short', ''))), plainify(n.get('wow') or n.get('hook', ''))
    img = ROOT_BASE + 'og/' + ('news/' + i if os.path.exists(os.path.join(web, 'og', 'news', i + '.jpg')) else w if os.path.exists(os.path.join(web, 'og', w + '.jpg')) else 'kyun') + '.jpg'
    page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H.escape(title)} · Kyun</title><meta name="description" content="{H.escape(desc)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Kyun"><meta property="og:title" content="{H.escape(title)}">
<meta property="og:description" content="{H.escape(desc)}"><meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="{BASE}s/{i}.html"><link rel="canonical" href="{BASE}q/{i}/"><meta name="robots" content="noindex,follow"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="../icon-192.png">
<script>location.replace("../" + location.search + "#s={i}")</script><meta http-equiv="refresh" content="0;url=../#s={i}"></head>
<body style="font-family:system-ui,sans-serif;padding:24px"><a href="../#s={i}">{H.escape(title)}</a></body></html>'''
    open(os.path.join(sd, i + '.html'), 'w', encoding='utf-8').write(page)

# preview tags for the app itself
idx = os.path.join(d, 'index.html'); t = open(idx, encoding='utf-8').read()
if 'name="kyun-base"' not in t:
    t = t.replace('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="kyun-base" content="%s">' % H.escape(BASE), 1)
if 'og:title' not in t:
    t = t.replace('</title>', '''</title><meta name="description" content="Big things, explained simply, for anyone curious from 8 to 80: thousands of big questions answered with checked facts, real photos and quizzes. No ads."><link rel="canonical" href="''' + BASE + '''"><meta property="og:type" content="website"><meta property="og:site_name" content="Kyun"><meta property="og:title" content="Kyun: big things, explained simply">
<meta property="og:description" content="Today’s news and the world’s big ideas, for anyone curious from 8 to 80. Free, no ads."><meta property="og:image" content="''' + ROOT_BASE + '''og/kyun.jpg"><meta name="twitter:card" content="summary_large_image">''', 1)
    open(idx, 'w', encoding='utf-8').write(t)
import gzip
gz = lambda p: len(gzip.compress(open(p, 'rb').read())) / 1e6
sizes = [os.path.getsize(os.path.join(d, 'b', f)) for f in os.listdir(os.path.join(d, 'b'))]
print(f"dist-web/{SUB}index.html {len(out.encode()) / 1e6:.2f} MB (gzip {gz(os.path.join(d, 'index.html')):.2f} MB); "
      f"{len(sizes)} body files, avg {sum(sizes) / len(sizes) / 1e3:.0f} KB; search.json {os.path.getsize(os.path.join(d, 'search.json')) / 1e6:.1f} MB")

# search-engine pages (q/, topics/, sitemap.xml)
import subprocess
subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'seo_pages.py'), '--lang', LANG], check=True)
idx = os.path.join(d, 'index.html'); t = open(idx, encoding='utf-8').read()
if 'id="seo-links"' not in t:
    t = t.replace('<body>', '<body><noscript id="seo-links"><p>Kyun needs JavaScript. You can still read every story: <a href="topics/">browse all subjects</a>.</p></noscript>', 1)
    open(idx, 'w', encoding='utf-8').write(t)
