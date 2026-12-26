import json,re,os
os.chdir('/home/claude/merge/out')
st=json.load(open('/home/claude/merge/stats.json'))
for f in st['new_mine']:
    if not f.endswith('.html'): continue
    s=open(f).read(); dl='<a href="./download.html">'+('Download' if f.startswith('en/') else '下载')+'</a>'
    if dl not in s: s=s.replace('</a></nav>','</a>'+dl+'</nav>',1); open(f,'w').write(s)
for f,n in [('mistbound-moon-lord.html','第二、第三阶段的音乐文件在构建时被排除，游戏中可能缺失。'),('en/mistbound-moon-lord.html','The phase 2 and phase 3 music files are excluded from the build and may be missing in game.')]:
    s=open(f).read(); s=s.replace('<li>'+n+'</li>',''); assert n not in s; open(f,'w').write(s)
for f,n in [('search-index.js','第二、第三阶段的音乐文件在构建时被排除，游戏中可能缺失。'),('en/search-index.js','The phase 2 and phase 3 music files are excluded from the build and may be missing in game.')]:
    s=open(f).read(); s=s.replace(n+' ','').replace(n,''); open(f,'w').write(s)
print('post ok')
import re
for f,h,lab in [('item-pressure-flamer.html','游戏内提示','机制'),('en/item-pressure-flamer.html','In-game tooltip','Mechanics')]:
    s=open(f).read()
    m=re.search(r'(<section id="section-1"><h2>'+h+r'</h2>)(.*?)(</section>)',s)
    paras=re.findall(r'<p class="section-text">.*?</p>',m.group(2))
    extra=[p for p in paras if '1.3 + 2.0' in p]
    if extra and 'id="mechanics"' not in s:
        keep=''.join(p for p in paras if p not in extra)
        s=s[:m.start()]+m.group(1)+keep+m.group(3)+'<section id="mechanics"><h2>'+lab+'</h2>'+''.join(extra)+'</section>'+s[m.end():]
        s=s.replace('<li><a href="#section-1">'+h+'</a></li>','<li><a href="#section-1">'+h+'</a></li><li><a href="#mechanics">'+lab+'</a></li>',1)
        open(f,'w').write(s); print('moved',f)
B={e['key']:e['r'] for e in json.load(open('/tmp/boss.json'))}
fix={'mist-eaten-carrier':('1,046,902','SummerAndKoi/AnomalyMistEatenCarrier'),'mistwhale':('664,700','SummerAndKoi/AnomalyMistwhale'),'purge-carrier':('747,788','SummerAndKoi/AnomalyPurgeCarrier')}
for page,(old,key) in fix.items():
    n,x,m=[f'{r[0]:,}' for r in B[key]]
    zo=f'普通 {old}（专家／大师按游戏标准放大）'; zn=f'{n} / {x} / {m}（普通 / 专家 / 大师）'
    eo=f"Normal {old} (Expert and Master use the game's standard scaling)"; en_=f'{n} / {x} / {m} (Classic / Expert / Master)'
    for f,o,nw in ((page+'.html',zo,zn),('en/'+page+'.html',eo.replace("'","&#39;") if eo.replace("'","&#39;") in open('en/'+page+'.html').read() else eo,en_),('search-index.js',zo,zn),('en/search-index.js',eo,en_)):
        s=open(f).read(); c=s.count(o); s=s.replace(o,nw); open(f,'w').write(s); print(f,c)
    print(page,'def',[r[2] for r in B[key]])
