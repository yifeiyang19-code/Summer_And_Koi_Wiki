import json,sys,re
d={i['key']:i for i in json.load(open(sys.argv[1]))}
S=lambda *ks:ks
ACC={
 # section, subsection : keys
 ('melee','melee-general'):S('IronEdgeguard','BoneEdgeguard','SolarEdgeguard'),
 ('melee','melee-true'):S('ApprenticeHilt','RoadwornHilt','DungeonBoneHilt','HoneythornHilt','BriarHilt','SunscoredHilt','HoneycellHilt','CrocsteelHilt','EclipseHilt','NorthernCourage','OathOfDeepWinter','HeartOfPermafrost','SolarAegis','Heartbreak'),
 ('melee','melee-guard'):S('PaddedRibClasp','RoadwornRibClasp','DungeonRibClasp','HellboundRibClasp','GreenheartRibClasp'),
 ('melee','melee-close'):S('GelOfTrueSight','WorldEatersIris','OmnivoreCore'),
 ('melee','melee-proj'):S('MikoDuster',),
 ('ranged','ranged-general'):S('ReclaimerCapacitor','VortexInductor'),
 ('ranged','ranged-bullet'):S('IronScattershotTip','BurstingArrowhead','ArmorbreakerCore','OmniBallisticCore','VortexBallisticsTerminal','TrifoldBallisticHinge'),
 ('ranged','ranged-flame'):S('FlameRegulator','CinderFlameRegulator','VortexFlameRegulator'),
 ('ranged','ranged-cannon'):S('RicochetCannonCollar','TideCannonCollar','HellforgedTideCannonCollar','TempleCannonCollar','LunarCannonCollar'),
 ('ranged','ranged-proj'):S('MikoShinpu',),
 ('magic','magic-mana'):S('StarwellRing','OculusStarwellRing','NebulaStarwellRing','SoulflameSachet','MikoHeart'),
 ('magic','magic-dot'):S('XiCraxisTemperance','DorothyGrace','GuardianLoyalty','AmalgamForbearance','HeavenbornMercy','GoriXitaraDivinity','NebulaReservoir'),
 ('summon','summon-minion'):S('CherrySpiritKnot','SealedMistCharm','MikoHairpin','StardustConcord'),
 ('summon','summon-sentry'):S('SentryTripod','WatchfulTripod','CerebralSentryRelay','ChitinSentryRelay','AmalgamMindRelay','AmalgamCarapaceRelay','NebulaSentryRelic','StardustSentryRelic','StardustInASphere','LivingRootHarness'),
 ('summon','summon-whip'):S('SpiritLashClasp','AmberLashClasp','StardustLashClasp'),
 ('multi','multi-dual'):S('DorothyBowblade','EclipseResonator','BlueFluorescentReagent','StarwovenBrood','SpiritseedCommunicator','DirectorInsignia','NightParadeKnot'),
 ('multi','multi-triple'):S('SigilOfWar','SigilOfStars','SigilOfSpirits','FogMotherVeil'),
 ('multi','multi-all'):S('SigilOfFourSymbols','GrandSigilOfAllLaws','XiCraxisElectricModule'),
 ('multi','multi-switch'):S('TwinLensSynchronizer','ArrayProtocol','HeterogeneousArsenal','TrinityProtocol','OverreachProtocol','OpusZero'),
 ('all','all-flat'):S('StarironBadge','OminousCrown','HundredSoulLantern','EnmusubiCharm','GazeOfTheWeak','CrackedEchoLens','SummerPetalBrooch','ParadeBell','ArsenalCapacitor','SurgeCore','DragonCodex','TwinLensGimbal','BlackMistCurse'),
 ('all','all-stack'):S('TokenOfGrief','LetterFromTheEclipse','ElegyOfEndlessDay','FourfoldKnot','ProcessionKnot','RoyalEtiquette','ContrailGyroscope'),
 ('all','all-chimera'):S('SwampdileRevenge','SwampdileTear','ChimericAscendant','TheFinalChimera','SurgingChimera'),
 ('all','all-extra'):S('RiftScaleMirror',),
 ('defense','def-armor'):S('GuardianServo','MoltenShellCarapace','BurrowerClasp','WishPlaque','VotiveBell','CovenantBell'),
 ('defense','def-save'):S('Wailer','Afflicted','ManyLives','TiandanGuardian','PrayerOfTheEightMillion','IndomitableArk','Self','SecondSelf'),
 ('defense','def-mist'):S('Roarer','GreatRoar','Tormented','PrimordialEvil','ChorusOfTenThousandWoes','RequiemOfSilence'),
 ('defense','def-proj'):S('Silencer','Hushforge','NullNoiseReactor','BlacktideDriveCore','QueenStar'),
 ('defense','def-env'):S('KilnWard','AshstepSeal'),
 ('move','move-speed'):S('ThunderingEngine','WispBottle'),
 ('move','move-air'):S('TidemoonWings','CherrywindKnot','MudwallSpurs'),
 ('move','move-skill'):S('ParallelProtocol','FogboundCarapace','BackreadScripture','MartianGravitySpool','DirectorKeycard'),
 ('utility','util'):S('LabSurveyLamp','AbyssalCartograph','QuestFishFilter','GoldenSeawaterFilter','HarvestUnderstudyMask','HuntUniversalModule'),
}
# extra tags (secondary)
TAGS={'Heartbreak':['whip','sentry','dot'],'SealedMistCharm':['melee'],'EnmusubiCharm':['defense'],'BurrowerClasp':['move'],
 'FogboundCarapace':['defense'],'PrayerOfTheEightMillion':['all','move'],'CovenantBell':['all'],'ProcessionKnot':['move'],'FourfoldKnot':['move'],
 'ParadeBell':['move'],'ChimericAscendant':['defense'],'TheFinalChimera':['defense'],'SurgingChimera':['defense'],'SwampdileTear':['defense'],
 'RequiemOfSilence':['all'],'PrimordialEvil':['all'],'OminousCrown':['defense'],'StardustInASphere':['all','defense'],'HoneycellHilt':['defense'],'CrocsteelHilt':['defense'],'EclipseHilt':['defense'],
 'Hushforge':['move'],'NullNoiseReactor':['move'],'BlacktideDriveCore':['move'],'SolarAegis':['heal'],'VortexInductor':['defense'],
 'WorldEatersIris':['all'],'OmnivoreCore':['all'],'GelOfTrueSight':['all'],'OathOfDeepWinter':['defense','move'],'HeartOfPermafrost':['defense','move'],
 'CherrywindKnot':['all'],'ContrailGyroscope':['move'],'SoulflameSachet':['mana'],'MikoHairpin':['sentry'],'XiCraxisElectricModule':['summon'],
 'TidemoonWings':[],'Self':['all'],'SecondSelf':['all'],'NebulaReservoir':['dot']}
seen=set();rows=[]
for (sec,sub),keys in ACC.items():
    for k in keys:
        assert k in d and d[k]['accessory'],k
        assert k not in seen,k; seen.add(k)
        rows.append(dict(kind='accessory',sec=sec,sub=sub,key=k,expert=d[k]['expert'],tags=TAGS.get(k,[])))
missing=[k for k,i in d.items() if i['accessory'] and k not in seen]
print('unclassified acc:',missing)
# weapons
CLS={'Melee':['melee'],'Ranged':['ranged'],'Magic':['magic'],'Summon':['summon'],'SummonMeleeSpeed':['summon'],
 'XiCraxisMasterworkDamage':['melee','ranged','magic','summon'],'ScreechDamage':['ranged','summon'],'NitroDamage':['ranged','magic'],
 'MaidenEggDamage':['summon','magic'],'ChasmDamage':['melee','ranged'],'MoonBloomDamage':['melee','magic'],'StarlockDamage':['melee','ranged'],
 'FlowingDamage':['melee','summon'],'TelomamuSpineDamage':['melee','ranged','magic'],'MagicSummonHybrid':['magic','summon'],'InfernalAlchemyDamage':['magic','summon']}
PAIR={'CarapaceCleaver':'melee ranged','FrostwoolMaul':'melee ranged','ReboundLauncher':'melee ranged','HourglassSaber':'melee magic','Wickbrand':'melee magic',
 'GlassEchoStaff':'ranged magic','RainfinScepter':'ranged magic','SurveyRepeater':'ranged magic','EchowingChime':'summon magic','SporecapStaff':'summon magic',
 'PrismRailcaster':'ranged','CloudburstMortar':'ranged','TideEyeScepter':'magic','RiftskateBarb':'melee'}
WSUB={ # weapon subtype
 'DungeonBreaker':'melee-thrust','GravelShortsword':'melee-thrust','EchoFoldBlade':'melee-swing','SlagFurrow':'melee-swing','RiftclawBlade':'melee-swing','TidemoonExpandingSword':'melee-swing','RiftskateBarb':'melee-throw',
 'IronFieldCannon':'ranged-cannon','HellstoneMortar':'ranged-cannon','CloudburstMortar':'ranged-cannon','RefractionCarbine':'ranged-gun','PrismRailcaster':'ranged-gun','CameraD':'ranged-gun','SuddenDirtBurst':'ranged-gun',
 'RiftbackBow':'ranged-bow','KilnRepeater':'ranged-bow','TidemoonBow':'ranged-bow','GelTorch':'ranged-flame','ZhenyueSiegeMortar':'ranged-cannon','ZhongmoSkyfallSalute':'ranged-cannon','HellfireTorch':'ranged-flame','PressureFlamer':'ranged-flame',
 'SurgeBottle':'ranged-throw','EndlessSurgeBottle':'ranged-throw','AcidBottle':'ranged-throw',
 'ReturningVowLantern':'summon-minion','MoonwatchLantern':'summon-minion','EchoChime':'summon-minion','TwinWardMask':'summon-minion','WindseekerStaff':'summon-minion','CherryBindingBranch':'summon-minion',
 'WishbellCord':'summon-whip','UndeadDrillBook':'summon-sentry'}
for k,i in d.items():
    if i['accessory']: continue
    if i['ammo']:
        rows.append(dict(kind='ammo',sec='ammo',sub='ammo-cannon' if 'Cannonball' in i['ammo'] else ('ammo-gel' if 'Gel' in k else 'ammo-surge'),key=k,expert=i['expert'],tags=[])); continue
    if i['equip'] and set(i['equip'])&{'Head','Body','Legs'}:
        rows.append(dict(kind='armor',sec='armor',sub='armor',key=k,expert=False,tags=i['equip'])); continue
    if k=='SantaMegaTank6767':
        rows.append(dict(kind='other',sec='armor',sub='mount',key=k,expert=False,tags=[])); continue
    if not i['damage']: continue
    cl=PAIR.get(k,'').split() or CLS.get(i['dtype'])
    if not cl: print('?? weapon',k,i['dtype']); continue
    O=['melee','ranged','magic','summon']
    cl=sorted(cl,key=O.index)
    if len(cl)==2: sec='multi'; sub='mw-'+'-'.join(cl)
    elif len(cl)>2: sec='multi'; sub='multi-'+str(len(cl))
    else: sec=cl[0]; sub=WSUB.get(k,cl[0]+'-other')
    rows.append(dict(kind='weapon',sec=sec,sub=sub,key=k,expert=i['expert'],tags=cl))
for r in rows:
    i=d[r['key']]
    r.update(zh=i['zh'] or i['en'] or r['key'],en=i['en'] or r['key'],ztip=i['ztip'] or '',etip=i['etip'] or '')
json.dump(rows,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
from collections import Counter
print(Counter((r['kind'],r['sub']) for r in rows))
