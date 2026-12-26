import re,os,json,sys,glob
sys.path.insert(0,os.path.dirname(__file__)); import hj
SRC=sys.argv[1]; OUT=sys.argv[2]
zh=hj.load(SRC+'/Localization','zh-Hans'); en=hj.load(SRC+'/Localization','en-US')
files={p:open(p,encoding='utf-8',errors='ignore').read() for p in glob.glob(SRC+'/Content/**/*.cs',recursive=True) if '_backup' not in p and '_removed' not in p}
cre=re.compile(r'(?:public|internal)?\s*(?:sealed\s+|abstract\s+|partial\s+)*class\s+(\w+)(?:<[^>]*>)?\s*:\s*([\w\.<>, ]+?)\s*(?:where[^{]*)?\{')
classes={}
for p,t in files.items():
    ms=list(cre.finditer(t))
    for j,m in enumerate(ms):
        classes[m.group(1)]=dict(base=m.group(2).split('<')[0].split('.')[-1].strip(),body=t[m.end():ms[j+1].start() if j+1<len(ms) else len(t)],file=p)
def name(key,lang):
    L=zh if lang=='zh' else en
    for k in ('Mods.SummerAndKoi.Items.%s.DisplayName','Mods.SummerAndKoi.NPCs.%s.DisplayName','Mods.SummerAndKoi.Tiles.%s.MapEntry'):
        if k%key in L: return L[k%key]
    c=[v for x,v in L.items() if x.endswith('.'+key+'.DisplayName')]
    return c[0] if c else None
def split(s): return re.sub(r'(?<=[a-z0-9])(?=[A-Z])',' ',s)
VZ={'IronBar':'铁锭/铅锭','Wood':'任意木材','Anvils':'铁砧/铅砧','MythrilAnvil':'秘银砧/山铜砧','WorkBenches':'工作台','TinkerersWorkbench':'工匠作坊','LunarCraftingStation':'远古操纵机','Loom':'织布机','Furnaces':'熔炉','Hellforge':'地狱熔炉','AdamantiteForge':'精金熔炉/钛金熔炉','Bottles':'放置的瓶子','DemonAltar':'恶魔祭坛','HellstoneBar':'狱石锭','HallowedBar':'神圣锭','ChlorophyteBar':'叶绿锭','LunarBar':'夜明锭','SoulofLight':'光明之魂','SoulofNight':'暗影之魂','SoulofFlight':'飞翔之魂','SoulofMight':'力量之魂','SoulofSight':'视域之魂','SoulofFright':'恐惧之魂','FragmentSolar':'日耀碎片','FragmentVortex':'星旋碎片','FragmentNebula':'星云碎片','FragmentStardust':'星尘碎片','Ectoplasm':'灵气','BeetleHusk':'甲虫外壳','FallenStar':'坠落之星','Bone':'骨头','Silk':'丝绸','Gel':'凝胶','Torch':'火把','Obsidian':'黑曜石','Lens':'晶状体','Stinger':'毒刺','BeeWax':'蜂蜡','MeteoriteBar':'陨石锭','CrystalShard':'水晶碎块','Cobweb':'蛛网','StoneBlock':'石块','IceBlock':'冰块','SnowBlock':'雪块','Chain':'链条','Sapphire':'蓝玉','Amethyst':'紫晶','LifeFruit':'生命果','FrostCore':'冰霜核','ShroomiteBar':'蘑菇矿锭','GoldBar':'金锭','PlatinumBar':'铂金锭','Coral':'珊瑚','Seashell':'贝壳','SharkFin':'鲨鱼鳍','Bottle':'玻璃瓶','ManaPotion':'魔力药水','RangerEmblem':'游侠徽章','WarriorEmblem':'战士徽章','SorcererEmblem':'巫师徽章','SummonerEmblem':'召唤师徽章','DestroyerEmblem':'毁灭者徽章','AvengerEmblem':'复仇者徽章','MagicQuiver':'魔法箭袋','AmmoBox':'弹药箱','AnkhShield':'十字章护盾','Megaphone':'扩音器','Blindfold':'蒙眼布','LavaSkull':'熔岩骷髅头','TargetDummy':'傀儡','RodofDiscord':'混沌传送杖','Radar':'雷达','MetalDetector':'金属探测器','BalloonPufferfish':'气球河豚','FishronWings':'猪龙鱼之翼','JungleSpores':'丛林孢子','HoneyBlock':'蜂蜜块','LunarTabletFragment':'日耀石板碎片','BrokenHeroSword':'断裂英雄剑','MusketBall':'火枪子弹','FlamingArrow':'烈焰箭','LunarOre':'夜明矿','Cannonball':'炮弹','CrystalBall':'水晶球','Solidifier':'固化机','Bird':'鸟','Cannon':'大炮','ElfMelter':'精灵熔枪','FeralClaws':'猛爪手套','Flamethrower':'火焰喷射器','HeatRay':'高温射线枪','LaserRifle':'激光步枪','Owl':'猫头鹰','PinkGel':'粉凝胶','Pwnhammer':'神锤','SlimeGun':'史莱姆枪','SpectreBar':'幽灵锭','TrueNightsEdge':'真永夜刃'}
VE={'TrueNightsEdge':"True Night's Edge"}
JUNK={'FuelRecipes','SummerAndKoi','metal'}
SRCN={'AnomalyBoss':('空天异象首领','Sky Anomaly boss'),'AnomalyLoot':('空天异象战利品','Sky Anomaly loot'),'ArsenalController':('第99号造物','Lifeform No. 99'),'CelestialPillarBagLoot':('四柱胜利袋','Celestial Pillar victory bags'),'DraculaTerminatorLoot':('哀木宝藏袋','Mourning Wood treasure bag'),'EventSpoilDrops':('事件敌怪掉落','Event enemy drops'),'ShrineSoul':('神社游魂','Shrine spirits'),'StoryEncounterWorld':('事件首领奖励','Event boss rewards'),'SummerTreasureBag':('夏的宝藏袋','Treasure Bag (Summer, the Eulogizer)'),'WailerLoot':('声之形掉落','Shape of Voices drop')}
def ing_name(raw,lang):
    raw=raw.strip()
    if raw in VZ: return VZ[raw] if lang=='zh' else VE.get(raw,split(raw))
    n=name(raw,lang)
    return n or split(raw)
COND={'DownedSkeletron':('击败骷髅王后','After Skeletron'),'DownedQueenBee':('击败蜂王后','After Queen Bee'),'DownedPlantera':('击败世纪之花后','After Plantera'),'DownedGolem':('击败石巨人后','After Golem'),'DownedMoonLord':('击败月亮领主后','After Moon Lord'),'DownedMechBossAll':('击败全部机械 Boss 后','After all mechanical bosses'),'DownedMechBossAny':('击败任一机械 Boss 后','After any mechanical boss'),'Hardmode':('困难模式','Hardmode'),'DownedEyeOfCthulhu':('击败克苏鲁之眼后','After Eye of Cthulhu'),'DownedMartians':('击败火星人入侵后','After Martian Madness'),'DownedEaterOfWorlds':('击败世界吞噬怪后','After Eater of Worlds')}
def parse_recipe(seg,lang):
    ings=[]
    for m in re.finditer(r'AddIngredient(?:<([\w\.]+)>)?\(\s*(?:(?:ItemID\.|ModContent\.ItemType<([\w\.]+)>\(\))?(\w+)?)?\s*(?:,\s*(\d+))?\s*\)',seg):
        k=(m.group(1) or m.group(2) or m.group(3) or '').split('.')[-1]
        if not k or re.fullmatch(r'\d+',k) or k.startswith('T') and len(k)<12 and k[1:2].isupper(): 
            if not k or not (k in classes or k in VZ): continue
        cnt=m.group(4) or (m.group(3) if m.group(1) and m.group(3) and m.group(3).isdigit() else None) or '1'
        if m.group(1) and m.group(3) and m.group(3).isdigit(): cnt=m.group(3)
        if k in JUNK: continue
        ings.append([k,ing_name(k,lang),int(cnt)])
    for m in re.finditer(r'AddRecipeGroup\(\s*(?:RecipeGroupID\.)?"?(\w+)"?\s*(?:,\s*(\d+))?',seg):
        if m.group(1) in JUNK: continue
        ings.append([m.group(1),ing_name(m.group(1),lang),int(m.group(2) or 1)])
    for m in re.finditer(r'Upgrade<(\w+)>\(\)',seg): ings.insert(0,[m.group(1),ing_name(m.group(1),lang),1])
    tiles=[ing_name(re.sub(r'.*[\.<]','',x).rstrip('>()'),lang) for x in re.findall(r'AddTile(?:<(\w+)>)?\(\s*(?:TileID\.|ModContent\.TileType<)?([\w\.]*)',seg) for x in [x[0] or x[1]] if x]
    conds=[]
    for m in re.finditer(r'AddCondition\(\s*(?:Condition\.)?(\w+)',seg):
        c=m.group(1); conds.append(COND.get(c,(split(c),split(c)))[0 if lang=='zh' else 1] if c!='new' else ('特殊条件' if lang=='zh' else 'Special condition'))
    return dict(ing=ings,tile=tiles,cond=conds)
def chain(n):
    out=[]
    while n in classes and len(out)<10: out.append(classes[n]); n=classes[n]['base']
    return out
cat=json.load(open(os.path.join(os.path.dirname(__file__),'catalog.json')))
allitems=json.load(open(os.path.join(os.path.dirname(__file__),'gear.json')))
keys=[i['key'] for i in allitems]
data={}
for k in keys:
    ch=chain(k); body='\n'.join(c['body'] for c in ch)
    own=ch[0]['body'] if ch else ''
    def g(p,src=body):
        m=re.search(p,src); return m.group(1) if m else None
    st={}
    for lab,p in (('damage',r'Item\.damage\s*=\s*(\d+)'),('useTime',r'Item\.useTime\s*=\s*(\d+)'),('knockBack',r'Item\.knockBack\s*=\s*([\d\.]+)'),('crit',r'Item\.crit\s*=\s*(\d+)'),('mana',r'Item\.mana\s*=\s*(\d+)'),('defense',r'Item\.defense\s*=\s*(\d+)')):
        v=g(p)
        if v: st[lab]=v
    m=re.search(r'SetWeapon\((\d+),\s*(\d+)',body)
    if m: st.setdefault('damage',m.group(1)); st.setdefault('useTime',m.group(2))
    r=g(r'Item\.rare\s*=\s*(?:ItemRarityID\.)?(\w+)')
    if r: st['rare']=r
    v=re.search(r'Item\.(?:value|sellPrice)\s*=\s*Item\.(sellPrice|buyPrice)\(([^)]*)\)',body)
    if v: st['price']=v.group(1)+':'+v.group(2)
    recs={'zh':[],'en':[]}
    for seg in re.findall(r'(CreateRecipe\(.*?Register\(\))',own,re.S):
        for L in recs: recs[L].append(parse_recipe(seg,L))
    data[k]=dict(stats=st,recipes=recs)
# used in
for k in keys:
    data[k]['usedIn']=[]
for k in keys:
    for rec in data[k]['recipes']['zh']:
        for ing in rec['ing']:
            if ing[0] in data and k not in data[ing[0]]['usedIn']: data[ing[0]]['usedIn'].append(k)
# sources: drop/shop references outside own class & recipe
LOOTP=re.compile(r'(Give\(|npcLoot|itemLoot|ItemDropRule|ModifyItemLoot|ModifyNPCLoot|shop|Shop|DropEquipment|Relic|Add<|loot\.Add|QuickSpawn|NewItem)')
for k in keys:
    src=set()
    for p,t in files.items():
        for m in re.finditer(r'ItemType<(?:[\w\.]+\.)?'+k+r'>\(\)|\b(?:Add|DropEquipment)<[^>]*\b'+k+r'\b',t):
            ctx=t[max(0,m.start()-300):m.end()+50]
            if 'CreateRecipe' in ctx or 'AddIngredient' in ctx[-120:] : continue
            if not LOOTP.search(ctx): continue
            # enclosing class
            cls=None
            for cm in cre.finditer(t[:m.start()]): cls=cm.group(1)
            if cls and cls!=k: src.add(cls)
    data[k]['src']=[[c,SRCN[c][0] if c in SRCN else (name(c,'zh') or split(c)),SRCN[c][1] if c in SRCN else (name(c,'en') or split(c))] for c in sorted(src)]
json.dump(data,open(OUT,'w'),ensure_ascii=False,indent=0)
import collections
print(sum(1 for d in data.values() if d['recipes']['zh']),'with recipes;',sum(1 for d in data.values() if d['src']),'with sources;',sum(1 for d in data.values() if d['usedIn']),'usedIn')
for k in ['ChimericAscendant','BoneEdgeguard','TrinityProtocol','Silencer','DungeonBreaker']: print(k,json.dumps(data[k],ensure_ascii=False)[:400])
