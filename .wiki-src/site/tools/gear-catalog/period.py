import json
P={}
def s(n,*ks):
    for k in ks: P[k]=n
s(1,'IronEdgeguard','ApprenticeHilt','RoadwornHilt','NorthernCourage','PaddedRibClasp','RoadwornRibClasp','IronScattershotTip','BurstingArrowhead','FlameRegulator','RicochetCannonCollar','TideCannonCollar','StarwellRing','XiCraxisTemperance','SentryTripod','SpiritLashClasp','StarironBadge','QuestFishFilter')
s(1,'BlackMistCurse')
s(2,'BoneEdgeguard','DungeonBoneHilt','HoneythornHilt','HoneycellHilt','DungeonRibClasp','CinderFlameRegulator','HellforgedTideCannonCollar','OculusStarwellRing','SoulflameSachet','CherrySpiritKnot','SealedMistCharm','WatchfulTripod','CerebralSentryRelay','ChitinSentryRelay','AmberLashClasp','FogMotherVeil','OminousCrown','EnmusubiCharm','CrackedEchoLens','KilnWard','MoltenShellCarapace','AshstepSeal','BurrowerClasp','FogboundCarapace','Wailer','Afflicted','Roarer','GreatRoar','Tormented','Silencer','ThunderingEngine','WispBottle','CherrywindKnot','LabSurveyLamp','AbyssalCartograph')
s(3,'HellboundRibClasp','GelOfTrueSight','MikoDuster','MikoShinpu','MikoHairpin','MikoHeart','ArmorbreakerCore','DorothyGrace','AmalgamMindRelay','AmalgamCarapaceRelay','DorothyBowblade','EclipseResonator','BlueFluorescentReagent','StarwovenBrood','SpiritseedCommunicator','GazeOfTheWeak','WishPlaque','ChorusOfTenThousandWoes','Hushforge')
s(4,'OmniBallisticCore','ReclaimerCapacitor','GuardianLoyalty','DirectorInsignia','SigilOfWar','SigilOfStars','SigilOfSpirits','TwinLensSynchronizer','ArrayProtocol','HeterogeneousArsenal','TrinityProtocol','TrifoldBallisticHinge','ArsenalCapacitor','TwinLensGimbal','DragonCodex','RoyalEtiquette','RiftScaleMirror','LetterFromTheEclipse','GuardianServo','PrimordialEvil','MudwallSpurs','DirectorKeycard','GoldenSeawaterFilter')
s(5,'BriarHilt','CrocsteelHilt','EclipseHilt','GreenheartRibClasp','OathOfDeepWinter','Heartbreak','WorldEatersIris','TempleCannonCollar','AmalgamForbearance','LivingRootHarness','NightParadeKnot','SigilOfFourSymbols','OverreachProtocol','HundredSoulLantern','SummerPetalBrooch','ParadeBell','TokenOfGrief','SwampdileRevenge','SwampdileTear','ChimericAscendant','ManyLives','Self','SecondSelf','NullNoiseReactor','QueenStar','TidemoonWings','MartianGravitySpool','HarvestUnderstudyMask')
s(6,'SolarEdgeguard','SunscoredHilt','SolarAegis','VortexInductor','VortexFlameRegulator','NebulaStarwellRing','HeavenbornMercy','GoriXitaraDivinity','NebulaReservoir','StardustConcord','NebulaSentryRelic','StardustSentryRelic','StardustInASphere','StardustLashClasp','FourfoldKnot','ProcessionKnot','VotiveBell','CovenantBell','TiandanGuardian','BackreadScripture')
s(7,'HeartOfPermafrost','OmnivoreCore','VortexBallisticsTerminal','LunarCannonCollar','GrandSigilOfAllLaws','XiCraxisElectricModule','OpusZero','SurgeCore','ElegyOfEndlessDay','ContrailGyroscope','TheFinalChimera','SurgingChimera','PrayerOfTheEightMillion','IndomitableArk','RequiemOfSilence','BlacktideDriveCore','ParallelProtocol','HuntUniversalModule')
r=json.load(open('catalog.json'))
miss=[x['key'] for x in r if x['kind']=='accessory' and x['key'] not in P]
print('missing',miss)
for x in r:
    if x['kind']=='accessory': x['period']=P[x['key']]
json.dump(r,open('catalog.json','w'),ensure_ascii=False,indent=1)
W={}
def w(n,*ks):
    for k in ks: W[k]=n
w(2,'BlackMistCurse_W')
w(4,'ZhenyueSiegeMortar','OmnidirectionalBulletPouch','OmnidirectionalArrowQuiver','SurgeSilverBullet','SurgeTungstenBullet','SurgeMeteorShot','SurgeCrystalBullet','SurgeCursedBullet','SurgeIchorBullet','SurgeHighVelocityBullet','SurgeVenomBullet','SurgeNanoBullet','SurgeExplodingBullet','SurgeGoldenBullet','SurgePartyBullet')
w(5,'SurgeChlorophyteBullet')
w(7,'VassePrimordialTide','ZhongmoSkyfallSalute','SurgeMoonlordBullet')
w(1,'EndlessGelPump','EndlessCannonballBox','GravelShortsword','IronFieldCannon','CameraD','RainbowCatMini','GelTorch','CarapaceCleaver','SurveyRepeater','Wickbrand','SporecapStaff','SoulGuideLantern','EchoBell','CherryBindingBranch')
w(2,'DungeonBreaker','HellstoneMortar','HellfireTorch','KilnRepeater','SlagFurrow','InfernalAlchemyFurnace','RiftclawBlade','RiftbackBow','FogshardStaff','FlowingGauntlet','WolfHeadMaul','NitroFire','SuddenDirtBurst','FogthreadSickle','EchoChime','EchoFoldBlade','RefractionCarbine','MoonwebShuttle')
w(3,'PressureFlamer','SoulFerryLantern','ShrineFoldingFan','KaguraBell','WindseekerStaff','WishbellCord','MaidenEggCannon','WaywardStarlock','FrostwoolMaul','HourglassSaber','GlassEchoStaff','ReboundLauncher','RainfinScepter','EchowingChime','MaskVeil','RemnantGel','EndlessRemnantGel')
w(4,'TwinWardMask','ScreechCannon','ContainmentScattergun','TidemoonExpandingSword','TidemoonBow','XiCraxisMasterwork','XiCraxisOldGodEye','XiCraxisImmortalSkeleton','RapidBones','SakuraCannonball','EndlessSakuraCannonballBox','SurgeSakuraCannonball','EndlessSurgeSakuraCannonballBox','SurgeCannonball','EndlessSurgeCannonball','SurgeBullet','EndlessSurgeBullet','SurgeArrow','EndlessSurgeArrow','SurgeStake','EndlessSurgeStake','SurgeGel','EndlessSurgeGel','SurgeRemnantGel','EndlessSurgeRemnantGel','SurgeBottle','EndlessSurgeBottle')
w(5,'ReturningVowLantern','DragonsBreathSunset','RagingDragonKing','ManaAddledDragonQueen','GreatChasmMaul','TelomamuSpine','AcidBottle','DraculaTerminator','FoxfireBell','Defilement','FourfoldRiteMask','FourfoldRiteMantle','FourfoldRiteGreaves','SantaMegaTank6767')
w(6,'UndeadDrillBook')
w(7,'MoonwatchLantern','MoonBloom','TrueQiankun','TriuneSpellarm','PrismRailcaster','CloudburstMortar','TideEyeScepter','RiftskateBarb')
r=json.load(open('catalog.json'))
miss=[x['key'] for x in r if x['kind']!='accessory' and x['key'] not in W]; print('wmissing',miss)
for x in r:
    if x['kind']!='accessory': x['period']=W[x['key']]
json.dump(r,open('catalog.json','w'),ensure_ascii=False,indent=1)
