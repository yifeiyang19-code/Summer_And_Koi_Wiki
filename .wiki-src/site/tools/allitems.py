import json,os,re,glob,sys,shutil
from PIL import Image
S=sys.argv[1]; SITE=sys.argv[2]
g=json.load(open('gear.json')); cat={r['key']:r for r in json.load(open('catalog.json'))}
pngs={}
for p in open('pngs_src.txt').read().split('\n'):
    if not p: continue
    if '_backup' in p or '_removed' in p or '/bin/' in p or '/obj/' in p: continue
    pngs.setdefault(os.path.basename(p)[:-4],[]).append(p)
src={p:open(p,encoding='utf-8',errors='ignore').read() for p in glob.glob(S+'/Content/**/*.cs',recursive=True) if '_backup' not in p}
def iid(k): return 'item-'+re.sub(r'([a-z\d])([A-Z])',r'\1-\2',re.sub(r'([A-Z]+)([A-Z][a-z])',r'\1-\2',k)).lower()
out=[]
os.makedirs(SITE+'/gen-media',exist_ok=True)
for i in g:
    k=i['key']; f=os.path.join(S,i['file']); t=src.get(f,'')
    m=re.search(r'class\s+'+k+r'\b.*?(?=\n(?:public|internal)\s+(?:sealed\s+|abstract\s+)*class\s|\Z)',t,re.S); body=m.group(0) if m else ''
    tex=None
    tm=re.search(r'Texture\s*=>\s*"SummerAndKoi/([^"]+)"',body) or re.search(r'Texture\s*=>\s*\w+\.Root\s*\+\s*Name',body)
    if tm and tm.lastindex and os.path.exists(S+'/'+tm.group(1)+'.png'): tex=S+'/'+tm.group(1)+'.png'
    if not tex and k in pngs:
        c=sorted(pngs[k],key=lambda p:('Assets' not in p,len(p))); tex=c[0]
    frames=1;ticks=6
    am=re.search(r'DrawAnimationVertical\((\d+),\s*(\d+)\)',body)
    if am: ticks,frames=int(am.group(1)),int(am.group(2))
    elif 'BossSummonAnimation.Register' in body: ticks,frames=5,12
    portrait=None
    if tex:
        dst='gen-media/'+iid(k)+'.png'; shutil.copy(tex,SITE+'/'+dst)
        w,h=Image.open(tex).size
        portrait={'file':'game/'+iid(k)+'.png','size':[w,h]}
        if frames>1 and h%frames==0: portrait.update(frame=[0,0,w,h//frames],animation={'frames':frames,'ticksPerFrame':ticks})
    kind = cat[k]['kind'] if k in cat else ('accessory' if i['accessory'] else 'weapon' if i['damage'] else 'ammo' if i['ammo'] else 'other')
    if re.search(r'(Bag|Medal|Trophy|Relic)$',k): group='宝藏袋与纪念品'
    elif re.search(r'(Summon|Signal|Key|Beacon|Terminal|Coupler|IgnitionCore)$',k): group='召唤与探索'
    elif kind in ('weapon','ammo'): group='武器与弹药'
    elif kind in ('accessory','armor'): group='饰品与坐骑'
    else: group='更多游戏物品'
    alias=(i['en'] or '')+(' 电鳗发电机 黄金电鳗发电机 Electric Eel Generator 海水净化器 河豚净化器 净化器 净水器 过滤器 filter' if 'Filter' in k else '')
    out.append(dict(key=k,id=iid(k),zh=i['zh'] or i['en'] or k,en=i['en'] or k,ztip=i['ztip'],etip=i['etip'],kind=kind,group=group,portrait=portrait,alias=alias))
json.dump(out,open(SITE+'/gear-allitems.json','w'),ensure_ascii=False)
print(len(out),sum(1 for o in out if o['portrait']),'with images')
print([o['key'] for o in out if not o['portrait']][:40])
