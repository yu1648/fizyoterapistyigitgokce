"""dist/ çıktısından WordPress teması üretir: python3 scripts/wp-tema.py  → build-wp/fzt-yigit-gokce/"""
import re, json, html, shutil, os, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist'); SRC = os.path.join(ROOT, 'wp-theme')
OUT = os.path.join(ROOT, 'build-wp', 'fzt-yigit-gokce')
SITE = 'https://fizyoterapistyigitgokce.com'
ROOTFILES = ('favicon.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest')

def rw_path(p):
    if p.startswith('/assets/') or p.lstrip('/') in ROOTFILES or p.lstrip('/').split('?')[0] in ROOTFILES:
        return '{{THEME}}' + p
    return '{{HOME}}' + p

def rewrite(s):
    s = s.replace(SITE + '/assets/', '{{THEME}}/assets/')
    for f in ROOTFILES: s = s.replace(SITE + '/' + f, '{{THEME}}/' + f)
    s = s.replace(SITE, '{{HOME}}')
    s = s.replace('action="/api/randevu.php"', 'action="{{REST}}"')
    s = re.sub(r'(href|src)="(/(?!/)[^"]*)"', lambda m: f'{m.group(1)}="{rw_path(m.group(2))}"', s)
    s = re.sub(r'(srcset|imagesrcset)="([^"]*)"', lambda m: m.group(1) + '="' + re.sub(r'(^|, )(/[^ ,]+)', lambda k: k.group(1) + rw_path(k.group(2)), m.group(2)) + '"', s)
    return s

shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(SRC, OUT)
shutil.copytree(os.path.join(DIST, 'assets'), os.path.join(OUT, 'assets'))
for f in ROOTFILES: shutil.copy(os.path.join(DIST, f), os.path.join(OUT, f))
css = os.path.join(OUT, 'assets/css/main.css')
_c = open(css).read().replace('url("/assets/fonts/', 'url("../fonts/')
open(css, 'w').write(_c)
m = json.load(open(os.path.join(OUT, 'site.webmanifest')))
for i in m['icons']: i['src'] = i['src'].lstrip('/')
m['start_url'] = '../../../'
json.dump(m, open(os.path.join(OUT, 'site.webmanifest'), 'w'), ensure_ascii=False, indent=2)
os.makedirs(os.path.join(OUT, 'parts'))

routes = {}
files = glob.glob(os.path.join(DIST, '**/index.html'), recursive=True) + [os.path.join(DIST, '404.html')]
for f in files:
    rel = os.path.relpath(f, DIST)
    key = '404' if rel == '404.html' else (os.path.dirname(rel) or 'home')
    doc = open(f, encoding='utf-8').read()
    head = re.search(r'<head>(.*?)</head>', doc, re.S).group(1)
    body = re.search(r'<body>(.*)</body>', doc, re.S).group(1)
    title = html.unescape(re.search(r'<title>(.*?)</title>', head, re.S).group(1))
    head = re.sub(r'<meta charset="utf-8">\s*', '', head)
    head = re.sub(r'<title>.*?</title>\s*', '', head, flags=re.S)
    h1 = re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S)
    menu = {'hakkimizda': 'Hakkımızda', 'iletisim': 'İletişim', 'hizmetlerimiz': 'Hizmetlerimiz', 'kvkk': 'KVKK Aydınlatma Metni', 'evde-fizik-tedavi': 'Evde Fizik Tedavi'}.get(key)
    if not menu and h1: menu = html.unescape(re.sub('<[^>]+>', '', h1.group(1))).strip()
    routes[key] = {'title': title, 'menu': menu or key}
    fn = key.replace('/', '__')
    open(os.path.join(OUT, 'parts', fn + '.head.html'), 'w', encoding='utf-8').write(rewrite(head).strip())
    open(os.path.join(OUT, 'parts', fn + '.body.html'), 'w', encoding='utf-8').write(rewrite(body).strip())
    if key == 'kvkk':
        b = rewrite(body)
        a = b.index('<main id="icerik">'); z = b.index('</main>') + len('</main>')
        open(os.path.join(OUT, 'parts', 'kvkk.chrome-top.html'), 'w', encoding='utf-8').write(b[:a])
        open(os.path.join(OUT, 'parts', 'kvkk.chrome-bottom.html'), 'w', encoding='utf-8').write(b[z:])
json.dump(routes, open(os.path.join(OUT, 'parts', 'routes.json'), 'w'), ensure_ascii=False, indent=1)
# kalan kök yolu kontrolü
bad = []
for p in glob.glob(os.path.join(OUT, 'parts', '*.html')):
    t = open(p, encoding='utf-8').read()
    bad += [(os.path.basename(p), x) for x in re.findall(r'(?:href|src|action)="/[^/"][^"]*"', t)]
    if SITE in t: bad.append((os.path.basename(p), 'SITE'))
print('sayfalar:', sorted(routes)); print('sorunlu yol:', bad[:5])
