# Write the released version, date, file size and MD5 into the wiki sources.
# Usage: python release_info.py <site dir> <mod version> <SummerAndKoi.tmod>
import sys, json, re, hashlib, os, datetime
site, ver, tmod = sys.argv[1:4]
md5 = hashlib.md5()
with open(tmod, 'rb') as f:
    for chunk in iter(lambda: f.read(1 << 20), b''): md5.update(chunk)
md5 = md5.hexdigest()
size = os.path.getsize(tmod)
cv_path = os.path.join(site, 'content-version.json')
cv = json.load(open(cv_path, encoding='utf-8'))
if cv.get('itemVersion') != ver or not cv.get('date'):
    cv['date'] = datetime.date.today().isoformat()
cv['itemVersion'] = ver
json.dump(cv, open(cv_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

V = r'1\.\d+\.\d+'
from pathlib import Path
for p in Path(site, 'static').rglob('*.html'):
    s = p.read_text(encoding='utf-8')
    s = re.sub(r'(物品数据|Item data) ' + V + r' · \d{4}-\d{2}-\d{2}', lambda m: f"{m[1]} {ver} · {cv['date']}", s)
    if p.name == 'download.html':
        s = re.sub(r'\b1\.\d+\.\d+\b', ver, s)
        s = re.sub(r'\b[0-9a-f]{32}\b', md5, s)
        s = re.sub(r'(约|[Aa]bout) [\d.]+ (?:GB|MiB|MB)', lambda m: f"{m[1]} {size / 1024 ** 2:.0f} MiB", s)
    p.write_text(s, encoding='utf-8')
print(f'version {ver}, {size} bytes, md5 {md5}')
