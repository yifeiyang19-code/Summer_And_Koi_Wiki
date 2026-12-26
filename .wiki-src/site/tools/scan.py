import re,os,json,sys
sys.path.insert(0,os.path.dirname(__file__))
import hj
SRC=sys.argv[1]
classes={}
cre=re.compile(r'((?:\[[^\]]*\]\s*)*)(?:public|internal)?\s*(?:sealed\s+|abstract\s+|partial\s+)*class\s+(\w+)(?:<[^>]*>)?\s*:\s*([\w\.<>]+)')
for root,_,files in os.walk(os.path.join(SRC,'Content')):
    if any(p in root for p in ('_backup','_removed','obj','bin')): continue
    for f in files:
        if not f.endswith('.cs'): continue
        t=open(os.path.join(root,f),encoding='utf-8',errors='ignore').read()
        ms=list(cre.finditer(t))
        for j,m in enumerate(ms):
            body=t[m.end(): ms[j+1].start() if j+1<len(ms) else len(t)]
            name=m.group(2); base=m.group(3).split('<')[0].split('.')[-1]
            abstract='abstract class' in t[max(0,m.start()-0):m.end()]
            classes[name]=dict(base=base,attrs=m.group(1),body=body,abstract=abstract,file=os.path.relpath(os.path.join(root,f),SRC))
def isitem(n,seen=0):
    while n in classes and seen<20:
        n=classes[n]['base']; seen+=1
    return n=='ModItem'
def chain(n):
    out=[]
    while n in classes: out.append(classes[n]); n=classes[n]['base']
    return out
zh=hj.load(os.path.join(SRC,'Localization'),'zh-Hans'); en=hj.load(os.path.join(SRC,'Localization'),'en-US')
items=[]
for n,c in classes.items():
    if c['abstract'] or not isitem(n): continue
    ch=chain(n); txt='\n'.join(x['body'] for x in ch); attrs=' '.join(x['attrs'] for x in ch)
    def g(p):
        m=re.search(p,txt); return m.group(1) if m else None
    k='Mods.SummerAndKoi.Items.'+n
    if k+'.DisplayName' not in zh:
        cand=[x[:-12] for x in zh if x.endswith('.'+n+'.DisplayName')]
        if cand: k=sorted(cand,key=lambda x:('Items' not in x,len(x)))[0]
    it=dict(key=n,file=c['file'],
      zh=zh.get(k+'.DisplayName'),en=en.get(k+'.DisplayName'),
      ztip='\n'.join([zh[x] for x in sorted(zh) if x.startswith(k+'.Effect')]+[zh.get(k+'.Tooltip','')]).strip(),etip='\n'.join([en[x] for x in sorted(en) if x.startswith(k+'.Effect')]+[en.get(k+'.Tooltip','')]).strip(),
      accessory=bool(re.search(r'accessory\s*=\s*true|DefaultToAccessory',txt)),
      expert=bool(re.search(r'\.expert\s*=\s*true',txt)),
      master=bool(re.search(r'\.master\s*=\s*true',txt)),
      equip=re.findall(r'EquipType\.(\w+)',attrs),
      damage=g(r'Item\.damage\s*=\s*(\w+)') or ('whip' if 'DefaultToWhip' in txt else None),dtype=g(r'DamageType\s*=\s*(?:DamageClass\.)?(?:ModContent\.GetInstance<)?(?:[\w]+\.)*(\w+)') or ('SummonMeleeSpeed' if 'DefaultToWhip' in txt else None),
      ammo=g(r'Item\.ammo\s*=\s*([\w\.]+)'),shoot=bool(re.search(r'Item\.shoot\s*=',txt)),
      pick=g(r'Item\.pick\s*=\s*(\d+)'),axe=g(r'Item\.axe\s*=\s*(\d+)'),
      consumable=bool(re.search(r'consumable\s*=\s*true',txt)),tile=bool(re.search(r'createTile\s*=',txt)),
      wall=bool(re.search(r'createWall\s*=',txt)),mount=bool(re.search(r'mountType\s*=',txt)),
      defense=g(r'Item\.defense\s*=\s*(\d+)'),rare=g(r'Item\.rare\s*=\s*([\w\.<>\(\)]+)'),
      bag=bool(re.search(r'BossBag|ItemID\.Sets\.BossBag|IsABossBag',txt)),
      pet=bool(re.search(r'BuffID\.|buffType',txt)) and bool(re.search(r'Pet|LightPet',txt)),
      )
    items.append(it)
for it in items:
    if it['key']=='QuestFishFilter': it.update(zh='电鳗发电机',en='Electric Eel Generator',ztip='合成时加入一种任务鱼，得到对应型号（游戏内显示为「电鳗发电机 - X 型」），喝水后获得该任务鱼的效果',etip='Add a quest fish when crafting to get the matching model (shown in game as \"Electric Eel Generator - Type X\"), which grants that fish's effect after drinking')
json.dump(items,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
print(len(items),'items;',sum(i['accessory'] for i in items),'acc;', sum(1 for i in items if i['damage'] and not i['accessory']),'weapons')
print('no-name acc:',[i['key'] for i in items if i['accessory'] and not i['zh']])
