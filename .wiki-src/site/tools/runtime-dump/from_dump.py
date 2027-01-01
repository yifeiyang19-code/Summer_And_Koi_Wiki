# 用游戏实际加载后的数据（WikiDump 导出的 dump_zh/en.json）更新 wiki 的全部物品数据，并收录新物品。
# 用法：python from_dump.py <dump 目录> <wiki 源目录>；贴图随后用 sync_art.py 更新。
import json,re,sys,os
D,W=sys.argv[1:3]
L={l:json.load(open(f'{D}/dump_{l}.json',encoding='utf-8')) for l in('zh','en')}
rd=lambda f:json.load(open(f'{W}/{f}',encoding='utf-8'))
def wr(f,o,**k): open(f'{W}/{f}','w',encoding='utf-8').write(json.dumps(o,ensure_ascii=False,**k))
key0=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/keylines.json',encoding='utf-8'))
allit=rd('gear-allitems.json'); data=rd('gear-itemdata.json'); cat=rd('gear-catalog.json'); loc=rd('item-localization.json')
Z,E=L['zh'],L['en']
isacc=lambda k:k in Z['items'] and Z['items'][k]['accessory'] and not k.endswith('MusicBox') and not k.startswith('QuestFishFilter')
fish=lambda k:'QuestFishFilter' if k.startswith('QuestFishFilter') else k
HIDDEN={'CapsizedBottle'}   # 还没做完、玩家拿不到的首领召唤物
inall=lambda k:k in Z['items'] and not k.startswith('QuestFishFilter') and k not in HIDDEN
itemid=lambda k:'item-'+re.sub(r'([a-z\d])([A-Z])',r'\1-\2',re.sub(r'([A-Z]+)([A-Z][a-z])',r'\1-\2',k)).replace('_','-').lower()
# 新物品：类别与分组
have={i['key'] for i in allit}
for k in Z['items']:
    if k in have or not inall(k): continue
    t=Z['items'][k]
    if k.endswith(('MusicBox','Painting','Mural','MedalHologram','Specimen')) or k in('LeviathanClockwork','SwampdileClockwork'): kind,group='other','装饰与音乐盒'
    elif k.endswith(('Medal','Trophy','Bag')): kind,group='other','宝藏袋与纪念品'
    elif t['accessory']: kind,group='accessory','饰品与坐骑'
    elif t['ammo']>0: kind,group='ammo','武器与弹药'
    elif t['damage']>0: kind,group='weapon','武器与弹药'
    else: kind,group='other','更多游戏物品'
    allit.append(dict(key=k,id=itemid(k),zh='',en='',ztip='',etip='',kind=kind,group=group,portrait=None,alias=L['en']['items'][k]['name']))
    if kind in('weapon','accessory','ammo'):
        new=key0['catalog'].get(k) or (dict(sec='ammo',sub='ammo-surge',tags=[],period=4) if k.startswith('Surge') else None)
        if not new:
            # No catalog entry yet: put it in a default group by damage class and report it.
            dt=(t.get('dt') or '').lower()
            sec,sub=(('all','all-extra') if kind=='accessory' else ('ammo','ammo-surge') if kind=='ammo' else
                     ('melee','melee-swing') if 'melee' in dt else ('ranged','ranged-gun') if 'ranged' in dt else
                     ('magic','magic-other') if 'magic' in dt else ('summon','summon-minion') if 'summon' in dt else ('melee','melee-swing'))
            new=dict(sec=sec,sub=sub,tags=[],period=7)
            print('WARNING: no catalog entry in keylines.json, using default group:',k,sec,sub)
        cat.append(dict(kind=kind,sec=new['sec'],sub=new['sub'],key=k,expert=t['expert'],tags=new['tags'],zh='',en='',ztip='',etip='',period=new['period']))
        if 'moonriseRank' in new: cat[-1]['moonriseRank']=new['moonriseRank']
# —— 提示
SHUT={'VoiceTreasureBag':'shape-of-voices','LeviathanTreasureBag':'leviathan'}   # ReworkGate.cs 里关着的首领
SKIP={'ItemName','EquipmentSeries','ManyLivesStatus','Stored','StoredKills','BlackMistCurseCount','DialNow','LureTarget','LureUnlock','AmalgamStirs','Momentum','GuardCharge','LoadedAmmo'}
MANUAL={ # 需要快捷键的说明行：无界面服务器没有按键绑定，这里写成通用说法
 'OminousCrown':(None,None),'Roarer':(None,None)}
key=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/keylines.json',encoding='utf-8'))
def tip(k,l):
    out=[]
    for n,t in L[l]['items'][k]['lines']:
        if n in SKIP or n=='MoonriseExclusion': continue  # linked separately in the compatibility table
        if k=='Roarer' and n.startswith('Tooltip'): continue   # 旧说明与实际效果（减伤 75%）矛盾
        t=re.sub(r'\[c/[0-9A-Fa-f]{6}:([^\]]*)\]',r'\1',t)
        t=re.sub(r'（当前 ?\+?0%?）| ?\((?:currently|current:?) ?\+?0%?\)','',t).strip()
        if '0/8' in t or '0/4' in t:
            t=re.split(r'(?<=[。.])\s*',t,1)[1] if '0/4' in t else ''
        t=t.replace('[未绑定，请在控制设置中绑定]','快捷键').replace('[unbound: set it in Controls]','the hotkey').replace('（未绑定）','（快捷键）').replace('按 快捷键 ','按快捷键').replace('按 未绑定 ','按快捷键').replace('按 未绑定','按快捷键').replace('press Unbound','press the hotkey').replace('Unbound','the hotkey')
        if t: out.append(t)
    quote=[t for t in out if re.match(r'^[「“"]',t)]
    out=[t for t in out if t not in quote]+key.get(k,{}).get(l,[])+quote
    return '\n'.join(out)
for i in allit:
    k=i['key']
    if not inall(k): continue
    i['zh'],i['en']=Z['items'][k]['name'],E['items'][k]['name']; i['ztip'],i['etip']=tip(k,'zh'),tip(k,'en')
    if isacc(k): i['kind']='accessory'
    if k in ('ColdFurnaceBell', 'HoundBag'): i['alias']=i['en']
    if k=='ColdFurnaceBell': i['group']='召唤与探索'
tz={i['key']:i for i in allit}
for r in cat:
    if inall(r['key']): r.update({a:tz[r['key']][a] for a in('zh','en','ztip','etip')})
for r in loc:
    if inall(r['key']): t=tz[r['key']]; r.update(title=t['zh'],english=t['en'],tooltip=t['ztip'],englishTooltip=t['etip'])
rt=rd('runtime-items.json')
for r in rt:
    if inall(r['key']):
        t=tz[r['key']]; x=Z['items'][r['key']]; r.update(title=t['zh'],tooltip=t['ztip'],english=t['en'],englishTooltip=t['etip'],texture=x['tex'],frames=x['frames'],ticksPerFrame=x['ticks'] or r['ticksPerFrame'],damage=x['damage'],defense=x['defense'])
# —— 配方
TZ={'Anvils':('铁砧/铅砧','Iron or Lead Anvil'),'MythrilAnvil':('秘银砧/山铜砧','Mythril or Orichalcum Anvil'),'WorkBenches':('工作台','Work Bench'),'HeavyWorkBench':('重型工作台','Heavy Work Bench'),'TinkerersWorkbench':('工匠作坊',"Tinkerer's Workshop"),'LunarCraftingStation':('远古操纵机','Ancient Manipulator'),'Loom':('织布机','Loom'),'Furnaces':('熔炉','Furnace'),'Bottles':('放置的瓶子','Placed Bottle'),'CrystalBall':('水晶球','Crystal Ball'),'Solidifier':('固化机','Solidifier'),'Bookcases':('书架','Bookcase'),'CookingPots':('烹饪锅','Cooking Pot')}
GR={'IronBar':('铁锭或铅锭','Iron or Lead Bar'),'Wood':('任意木材','Any Wood'),'Gel':('任意凝胶','Any Gel'),'GoldBar':('金锭或铂金锭','Gold or Platinum Bar')}
for k in tz: data.setdefault(k,dict(stats={},recipes={'zh':[],'en':[]},usedIn=[],src=[]))
for d in data.values(): d['recipes']={'zh':[],'en':[]}; d['usedIn']=[]; d.pop('usedOther',None)
data.setdefault('QuestFishFilter',dict(stats={},recipes={'zh':[],'en':[]},usedIn=[],src=[]))
seen=set()
for rz,re_ in zip(Z['rec'],E['rec']):
    res=fish(rz['res'])
    for l,r in(('zh',rz),('en',re_)):
        n=0 if l=='zh' else 1
        ing=[[a,(GR[a][n] if g and a in GR else (tz[a][l] if a in tz else nm)),c] for a,c,nm,g in r['ing']]
        rec=dict(ing=ing,tile=[TZ[t][n] if t in TZ else (tz.get(t+'Item',tz.get(t,{})).get(l) or t) for t in r['tile']],cond=r['cond'])
        if r['n']>1: rec['n']=r['n']
        if res=='QuestFishFilter':
            if res+l in seen: continue
            seen.add(res+l); rec['ing'][1]=['',('对应的任务鱼','Matching quest fish')[n],1]
        if res in data: data[res]['recipes'][l].append(rec)
    for a,*_ in rz['ing']:
        a=fish(a)
        if a in data and res in data and res not in data[a]['usedIn']: data[a]['usedIn'].append(res)
    if res not in data:   # 产物是原版物品或 wiki 未收录的物品
        for a,*_ in rz['ing']:
            if a in data:
                e=[rz['res'],Z['names'][rz['res']],E['names'][rz['res']]]
                if e not in data[a].setdefault('usedOther',[]): data[a]['usedOther'].append(e)
# —— 来源、售价、互斥
NPC={'KilnThief':'kiln-thief','Retinazer':'sample-18','Spazmatism':'sample-18','TheDestroyer':'guardian-91','SkeletronPrime':'arsenal-99','SummerEnvoy':'summer','SwampdileBoss':'swampdile','TiandanBoss':'heavenborn','LeviathanBoss':'leviathan','DiggerHead':'digger','RockBurrowerBoss':None,'SkyborneHuntController':None,
 'WatcherBoss':'mysterious-watcher','DungeonDragonBoss':'dungeon-dragon','MistboundMoonLordBoss':'mistbound-moon-lord','FogMother':'fog-mother','ContainmentDirector':'containment-director','ParadeChief':'parade-chief','BlastDoorWarden':'blast-door-warden',
 'KingSlime':'king-slime','EyeofCthulhu':'eye-of-cthulhu','EaterofWorldsHead':'eater-of-worlds','EaterofWorldsBody':'eater-of-worlds','EaterofWorldsTail':'eater-of-worlds','BrainofCthulhu':'brain-of-cthulhu','QueenBee':'queen-bee','SkeletronHead':'skeletron','Deerclops':'deerclops','WallofFlesh':'wall-of-flesh','QueenSlimeBoss':'queen-slime','Plantera':'plantera','Golem':'golem','DukeFishron':'duke-fishron','HallowBoss':'empress-of-light','CultistBoss':'lunatic-cultist','MoonLordCore':'moon-lord',
 'DD2DarkMageT1':'dark-mage','DD2DarkMageT3':'dark-mage','DD2OgreT2':'ogre','DD2OgreT3':'ogre','DD2Betsy':'betsy','PirateShip':'flying-dutchman','MourningWood':'mourning-wood','Pumpking':'pumpking','Everscream':'everscream','SantaNK1':'santa-tank','IceQueen':'ice-queen','MartianSaucerCore':'martian-saucer','LunarTowerSolar':'solar-pillar','LunarTowerVortex':'vortex-pillar','LunarTowerNebula':'nebula-pillar','LunarTowerStardust':'stardust-pillar',
 **{k:'enemy-'+itemid(k)[5:] for k in('CherryboundSoul','EchoShrineSoul','LanternKeeperSoul','MaskedWraith','WishboundSoul','UnreturningSoul','LostShrineSoul','AcidVatEel','LabSurveyDrone','BunkerScavenger','BunkerWallTurret','CalibrationSentinel','CoupledSpecimen','CrawlerSection','SegmentCrawler','FailedSpecimen','Reclaimer','HardlightEcho','EchoMimic','MirrorGuard','Jorogumo')}}
MUSIC=[['MusicBox','音乐盒','Music Box','装备普通音乐盒，在游戏播放该曲目时录制','Recorded by having a Music Box equipped while the track plays']]
def sources(k):   # 非饰品
    G=[]; hidden={}
    rows=[(d,e) for d,e in zip(Z['drops'],E['drops']) if d['item']==k]
    for d,e in rows:
        T=[x for x in d['condT'] or []]; boss={'CollectionVictoryCondition','NotExpert','IsExpert','IsMasterMode'}
        if d['src']=='item': g=(d['key'],d['name'],e['name'],'item'); n=('宝藏袋' if 'Bag' in d['key'] else '打开后获得','Treasure bag' if 'Bag' in d['key'] else 'Found inside')
        elif 'FromSector' in T: g=('sector',)+tuple(x['cond'][0].replace('来自','').replace('From ','') for x in(d,e))+(None,); g=(g[0],g[1],g[2][0].upper()+g[2][1:],None); n=('掉落','Drop')
        elif 'FrontlineKill' in T and k in('VectorAlloy','MistNacre'): p=k=='VectorAlloy'; g=('front','空天异象的清剿单位' if p else '空天异象的黑雾单位','Sky Anomaly purge units' if p else 'Sky Anomaly mist units',None); n=('阵营交战阶段由玩家击杀时掉落','Dropped when killed by a player during the faction battle')
        else:
            g=(d['key'],hidden.get(d['key'],d['name']),e['name'],'mechdusa' if 'MechdusaKill' in T or k.startswith('Mechdusa') else NPC.get(d['key']))
            n=('大师难度掉落','Master drop') if 'IsMasterMode' in T else ('专家难度掉落','Expert drop') if 'IsExpert' in T else ('普通难度掉落','Classic drop') if boss&set(T) else ('困难模式掉落','Hardmode drop') if 'ShrineHardmodeDrop' in T else ('事件中掉落','Event drop') if set(T)&{'ProcessionDrop','StoryDrop'} else ('阵营交战阶段由玩家击杀时掉落','Dropped when killed by a player during the faction battle') if 'FrontlineKill' in T else ('掉落','Drop')
            if 'Bag' in k and 'Medal' not in k and 'IsExpert' in T: n=('专家或大师难度掉落','Expert or Master drop')
        q=(d['stackMin'],d['stackMax']); q='' if q==(1,1) else f'{q[0]}' if q[0]==q[1] else f'{q[0]}–{q[1]}'
        r=d['rate']; amt=(f'，{q} 个' if q else '',f', {q}' if q else '')
        note=(n[0]+'，'+pct(r)+amt[0],n[1]+', '+pct(r)+amt[1])
        u=g[3] if g[3] and g[3]!='item' else g[1]
        old=next((x for x in G if x[0]==u),None)
        if old: old[2].append(note) if note not in old[2] else 0
        else: G.append((u,g,[note]))
    src=[[g[0],g[1],g[2],'；'.join(n[0] for n in N),'; '.join(n[1] for n in N),g[3]] for _,g,N in G]
    for d,e in zip(Z['shops'],E['shops']):
        if d['item']!=k: continue
        c=lambda p:[(x,u) for x,u in((p//1000000,0),(p//10000%100,1),(p//100%100,2),(p%100,3)) if x]
        pz=' '.join(f"{x} {'铂金银铜'[u]}" for x,u in c(d['price'])); pe=' '.join(f"{x} {('platinum','gold','silver','copper')[u]}" for x,u in c(d['price']))
        src.append([d['npc'],d['name'],e['name'],'商店，'+pz+''.join('，'+x for x in d['cond']),'Shop, '+pe+''.join(', '+x for x in e['cond']),{'ShrineBellkeeper':'bellkeeper','DoctorDorothy':'dorothy','XiCraxisArtisan':'artisan'}[d['npc']]])
    if k.endswith('MusicBox'): src+=MUSIC
    return src+[x for x in key['src'].get(k,[])]
pct=lambda r:f'{r*100:.3g}%'
for k in tz:
    if not inall(k): continue
    src=[];  seen=set()
    for d,e in zip(Z['drops'],E['drops']):
        if d['item']!=k: continue
        if d['src']=='item': s=[d['key'],d['name'],e['name'],'专家或大师难度的宝藏袋，'+pct(d['rate']),'Expert or Master treasure bag, '+pct(d['rate']),'item']
        else:
            note=('普通难度掉落，','Classic drop, ') if d['condT'] or k=='SummerPetalBrooch' else ('掉落，','Drop, ')
            if d['condT'] and d['condT'][0] in('ProcessionDrop','StoryDrop'): note=('事件中掉落，','Event drop, ')
            if d['condT'] and d['condT'][0]=='MechanicalRewardDrop': note=('击败后掉落，','Dropped on defeat, ')
            page=NPC.get(d['key']); s=[d['key'],d['name'],e['name'],note[0]+pct(d['rate']),note[1]+pct(d['rate']),page]
        u=s[5] if s[5] and s[5]!='item' else s[0]
        if u not in seen: seen.add(u); src.append(s)
    for d,e in zip(Z['shops'],E['shops']):
        if d['item']!=k: continue
        c=d['cond'][0] if d['cond'] else ''
        src.append([d['npc'],d['name'],e['name'],f"商店，{d['price']//10000} 金"+('，困难模式' if '困难' in c else c and '，'+c),f"Shop, {d['price']//10000} gold"+(', Hardmode' if '困难' in c else e['cond'] and ', '+e['cond'][0] or ''),{'ShrineBellkeeper':'bellkeeper','DoctorDorothy':'dorothy','XiCraxisArtisan':'artisan'}[d['npc']]])
    src+=key['src'].get(k,[])
    if not isacc(k): src=[(x+[None])[:6] for x in sources(k)]
    data.setdefault(k,dict(stats={},recipes={'zh':[],'en':[]},usedIn=[],src=[]))
    if k=='MultitudeTrophy': src=[['KingSlime','万民之王','King of the Multitude','大师模式解放王座厅后在返程点获得 1 座','One at the return point after liberating the throne room in Master Mode','king-slime']]
    if k=='PeoplesCrownPainting': src=[['KingSlime','万民之王','King of the Multitude','自登场起全程在场，造成伤害并无伤存活至王座厅解放','Stay from the opening, deal damage and survive without taking a hit until the throne room is liberated','king-slime']]
    if k=='RoyalHoneyDrop': src=[['QueenBee','蜂王','Queen Bee','战斗中拾取，立即回复 12 点生命，不进入背包','Restores 12 HP on pickup during combat and never enters the inventory','queen-bee']]
    if k in ('VoiceEnvoySummon','LeviathanSignal') and not data[k]['recipes']['zh']:
        src=[['—','暂停开放','Unavailable','首领重做期间无法制作或召唤','Crafting and summoning are disabled during the rework',None]]
    # 暂停开放的首领掉不出东西：有别的来源或配方就只写那些
    open_=[s for s in src if s[0] not in SHUT and s[5] not in SHUT.values()]
    if len(open_)<len(src):
        src=open_ or ([] if data[k]['recipes']['zh'] else [['—','暂停开放','Unavailable','掉落它的首领目前不能召唤','Its boss cannot be summoned for now',None]])
    data[k]['src']=src; it=Z['items'][k]; v=it['value']//5
    p=[(u,n) for u,n in(('platinum',v//1000000),('gold',v//10000%100),('silver',v//100%100),('copper',v%100)) if n]
    st=data[k]['stats']; st['price']='sellPrice:'+','.join(f'{u}: {n}' for u,n in p); st.pop('defense',None)
    if it['defense']: st['defense']=str(it['defense'])
    for f in('damage','useTime','knockBack','crit','mana'): st.pop(f,None)
    if tz[k]['kind'] in('weapon','ammo') or it['damage']>0:
        for f in('damage','useTime','knockBack','crit','mana'):
            if it[f]>0 and not(f=='useTime' and tz[k]['kind']!='weapon'): st[f]=f'{it[f]:g}'
    if not p: st.pop('price')
    R={0:'White',1:'Blue',2:'Green',3:'Orange',4:'LightRed',5:'Pink',6:'LightPurple',7:'Lime',8:'Yellow',9:'Cyan',10:'Red',11:'Purple',-12:'Expert',-13:'Master'}
    R[-1]='Gray'
    if it.get('rarity')=='ExpansionPaleYellowRarity': st['rare']='PaleYellow'
    elif it['expert']: st['rare']='Expert'
    elif it['rare'] in R: st['rare']=R[it['rare']]
    ex=[]
    for a,b in Z['ex']:
        if k in(a,b):
            o=b if a==k else a
            if not o.startswith('QuestFish'): ex.append([o,Z['names'][o],E['names'][o]])
    data[k]['ex']=ex
wr('runtime-items.json',rt,indent=2); wr('gear-allitems.json',allit); wr('gear-itemdata.json',data); wr('gear-catalog.json',cat,indent=1); wr('item-localization.json',loc,indent=2)
A=[k for k in tz if inall(k)]
print(len(A),'items; no source/recipe:',[k for k in A if not data[k]['src'] and not data[k]['recipes']['zh']]); print('tiles?',{t for d in data.values() for r in d['recipes']['en'] for t in r['tile']})
