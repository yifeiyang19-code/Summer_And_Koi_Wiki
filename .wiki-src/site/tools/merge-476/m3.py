import os,re,sys,difflib,json,shutil
B='/home/claude/r17'; T='/home/claude/summer_and_koi_wiki'; M='/home/claude/ws/.sites-checkout/dist'; S='/home/claude/ws/orig/dist_keep'; O='/home/claude/merge/out'
dropped_t=0
tok=re.compile(r'<[^>]*>|[^<]+')
def files(root):
    out=set()
    for d,_,fs in os.walk(root):
        if '/.git' in d: continue
        for f in fs: out.add(os.path.relpath(os.path.join(d,f),root))
    out.discard('.git'); return {f for f in out if not f.startswith('.git')}
def rd(p):
    try: return open(p,'rb').read()
    except: return None
def merge3(b,t,m,pref='m'):
    bt,tt,mt=tok.findall(b),tok.findall(t),tok.findall(m)
    ops1=[o for o in difflib.SequenceMatcher(None,bt,tt,autojunk=False).get_opcodes() if o[0]!='equal']
    ops2=[o for o in difflib.SequenceMatcher(None,bt,mt,autojunk=False).get_opcodes() if o[0]!='equal']
    ed=[(i1,i2,tt[j1:j2],'t') for _,i1,i2,j1,j2 in ops1]+[(i1,i2,mt[j1:j2],'m') for _,i1,i2,j1,j2 in ops2]
    def ov(a,b):  # overlapping or same insertion point
        return (a[0]<b[1] and b[0]<a[1]) or (a[0]==b[0]) or (a[0]==a[1] and b[0]<a[0]<b[1]) or (b[0]==b[1] and a[0]<b[0]<a[1])
    win=[e for e in ed if e[3]==pref]
    ed=[e for e in ed if e[3]==pref or not any(ov(e,x) for x in win)]
    global dropped_t
    dropped_t+=len([1 for e in ed])  # placeholder
    ed.sort(key=lambda e:(e[0],e[1]))
    res=[];pos=0
    for i1,i2,new,_ in ed:
        if i1<pos: return None
        res+=bt[pos:i1]+new; pos=i2
    res+=bt[pos:]; return ''.join(res)
def msearch(b,t,m):
    P='globalThis.wikiSearchIndex = '
    L=lambda x: json.loads(x.decode().strip()[len(P):].rstrip(';'))
    bb,tt,mm=L(b),L(t),L(m)
    bi={e['id']:e for e in bb}; mi={e['id']:e for e in mm}
    out=[]; seen=set()
    for e in tt:
        i=e['id']; seen.add(i)
        if i in mi and mi[i]!=bi.get(i):
            n=dict(e)
            for k,v in mi[i].items():
                if bi.get(i,{}).get(k)!=v: n[k]=v
            out.append(n)
        else: out.append(e)
    for e in mm:
        if e['id'] not in seen and e['id'] not in bi: out.append(e)
    return (P+json.dumps(out,ensure_ascii=False,indent=2)+';\n').encode()
fb,ft,fm,fs=files(B),files(T),files(M),files(S)
os.makedirs(O,exist_ok=True)
stats={'theirs':0,'mine':0,'same':0,'merged':0,'conflict':[],'new_mine':[],'theirs_only':0,'dropped':[]}
allf=ft|{f for f in fm if f not in fb and f not in fs}
for f in sorted(allf):
    b,t,m=rd(f'{B}/{f}'),rd(f'{T}/{f}'),rd(f'{M}/{f}')
    if t is None:  # new file from mine
        stats['new_mine'].append(f); r=m
    elif m is None:
        stats['theirs_only']+=1; r=t
    elif b is None:
        if f.endswith('.html'):
            mm=m.decode()
            dl='<a href="./download.html">'+('Download' if f.startswith('en/') else '下载')+'</a>'
            if dl not in mm: mm=mm.replace('</a></nav>','</a>'+dl+'</nav>',1)
            r=mm.encode(); stats['mine']+=1
        else: r=m; stats['mine']+=1
    elif m==b: r=t; stats['theirs']+=1
    elif t==b: r=m; stats['mine']+=1
    elif t==m: r=t; stats['same']+=1
    else:
        if f.endswith('search-index.js'):
            r=msearch(b,t,m); stats['merged']+=1
        elif f.endswith(('.html','.js','.css','.json','.txt')):
            bn=os.path.basename(f); pref='m' if bn.startswith('item-') or bn in ('items.html','weapon-catalog.html','accessory-catalog.html','moonrise-accessories.html') else 't'
            x=merge3(b.decode(),t.decode(),m.decode(),pref)
            if x is None: stats['conflict'].append(f); r=t
            else: r=x.encode(); stats['merged']+=1
        else: stats['conflict'].append(f); r=t
    p=f'{O}/{f}'; os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'wb').write(r)
# files deleted by 476 (in base, not in theirs) and mine still has them
stats['dropped']=[f for f in fb if f not in ft]
json.dump(stats,open('/home/claude/merge/stats.json','w'),ensure_ascii=False,indent=1)
print({k:(v if isinstance(v,int) else len(v)) for k,v in stats.items()}); print('conflicts',stats['conflict'][:40]); print('new',stats['new_mine'][:40]); print('dropped',stats['dropped'][:20])
