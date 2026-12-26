# Write the released version, date, file size and MD5 into the wiki sources.
# Usage: python release_info.py <site dir> <mod version> <SummerAndKoi.tmod>
import sys, json, re, hashlib, os, datetime
site, ver, tmod = sys.argv[1:4]
md5 = hashlib.md5()
with open(tmod, 'rb') as f:
    for chunk in iter(lambda: f.read(1 << 20), b''): md5.update(chunk)
md5 = md5.hexdigest()
size = os.path.getsize(tmod)
gb = size / 1024 ** 3
sizes = {'zh': f'约 {gb:.1f} GB' if gb >= 1 else f'约 {size / 1024 ** 2:.0f} MB',
         'en': f'about {gb:.1f} GB' if gb >= 1 else f'about {size / 1024 ** 2:.0f} MB'}

cv_path = os.path.join(site, 'content-version.json')
cv = json.load(open(cv_path, encoding='utf-8'))
cv['itemVersion'] = ver
cv['date'] = datetime.date.today().isoformat()
json.dump(cv, open(cv_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

V = r'1\.\d+\.\d+'
for lang, page in (('zh', 'static/download.html'), ('en', 'static/en/download.html')):
    p = os.path.join(site, page)
    if not os.path.exists(p): continue
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'当前版本为 ' + V, '当前版本为 ' + ver, s)
    s = re.sub(r'version of Summer and Koi is ' + V, 'version of Summer and Koi is ' + ver, s)
    s = re.sub(r'(SummerAndKoi\.tmod[（(])' + V, r'\g<1>' + ver, s)
    s = re.sub(r'(<th scope="row">(?:版本|Version)</th><td>)' + V, r'\g<1>' + ver, s)
    s = re.sub(r'(<dt>(?:版本|Version)</dt><dd>)' + V, r'\g<1>' + ver, s)
    s = re.sub(r'\b[0-9a-f]{32}\b', md5, s)
    s = re.sub(r'约 [\d.]+ (?:GB|MB)' if lang == 'zh' else r'about [\d.]+ (?:GB|MB)', sizes[lang], s)
    open(p, 'w', encoding='utf-8').write(s)
print(f'version {ver}, {size} bytes, md5 {md5}')
