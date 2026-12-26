import os,re,json,base64,glob,math
D='/home/claude/wiki/dist'; O='/home/claude/wiki/spa'
def route(rel):  # rel path like 'x.html' or 'en/x.html' -> route id
    rel=rel.replace('.html','')
    if rel.startswith('en/'): r='en-'+rel[3:]
    else: r=rel
    return 'home' if r=='index' else ('en-home' if r=='en-index' else r)
pages={'zh':{},'en':{}}
for f in glob.glob(D+'/**/*.html',recursive=True):
    rel=os.path.relpath(f,D); lang='en' if rel.startswith('en/') else 'zh'
    s=open(f,encoding='utf-8').read()
    title=re.search(r'<title>(.*?)</title>',s,re.S).group(1)
    body=re.search(r'<body>(.*)</body>',s,re.S).group(1)
    body=re.sub(r'<script[^>]*>.*?</script>','',body,flags=re.S)
    base=os.path.dirname(rel)
    def fix(m):
        attr,url=m.group(1),m.group(2)
        if url.startswith(('http:','https:','mailto:')): return m.group(0)
        if url.startswith('#'): return 'data-anchor="%s" href="#"'%url[1:]
        path,_,frag=url.partition('#')
        p=os.path.normpath(os.path.join(base,path)).replace('\\','/')
        if p.startswith('media/'): return '%s="" data-m="%s"'%(attr,p[6:])
        if p.endswith('.html'): return '%s="#%s"'%(attr,route(p))
        return m.group(0)
    body=re.sub(r'(href|src)="([^"]*)"',fix,body)
    body=re.sub(r'url\((\.\.?/)+media/([^)]+)\)',lambda m:'url(MEDIA:'+m.group(2)+')',body)
    body=body.replace('action="./search.html"','').replace('action="../search.html"','')
    pages[lang][route(rel)]={'t':title,'b':body}
for lang in pages:
    json.dump(pages[lang],open(f'{O}/pages-{lang}.json','w'),ensure_ascii=False,separators=(',',':'))
for lang,p in (('zh','search-index.js'),('en','en/search-index.js')):
    s=open(D+'/'+p,encoding='utf-8').read(); s=s[s.index('['):s.rindex(']')+1]
    idx=json.loads(s)
    for e in idx: e['id']=('en-' if lang=='en' else '')+e['id']
    json.dump(idx,open(f'{O}/search-{lang}.json','w'),ensure_ascii=False,separators=(',',':'))
media=sorted(os.path.relpath(f,D+'/media') for f in glob.glob(D+'/media/**/*',recursive=True) if os.path.isfile(f))
n=8; per=math.ceil(len(media)/n)
for i in range(n):
    ch={}
    for m in media[i*per:(i+1)*per]:
        ext=m.rsplit('.',1)[1]; mt={'png':'image/png','webp':'image/webp','jpg':'image/jpeg','gif':'image/gif'}[ext]
        ch[m]='data:%s;base64,'%mt+base64.b64encode(open(D+'/media/'+m,'rb').read()).decode()
    json.dump(ch,open(f'{O}/media-{i}.json','w'),separators=(',',':'))
print(len(pages['zh']),len(pages['en']),len(media))
