import { readFileSync } from 'node:fs';
import { itemUpdates } from './item-updates.mjs';
import { equipmentEffects } from './equipment-effects.mjs';

const localization = JSON.parse(readFileSync(new URL('./item-localization.json', import.meta.url), 'utf8'));
const runtime = new Map(JSON.parse(readFileSync(new URL('./runtime-items.json', import.meta.url), 'utf8')).map(item => [item.key, item]));
const typedGuides = new Map();
// 源码里读得到配方的物品，配方交给自动生成的“合成配方”表，旧的手写配方文字不再显示，避免和现行配方不一致。
const autoRecipe = new Set(Object.entries(JSON.parse(readFileSync(new URL('./gear-itemdata.json', import.meta.url), 'utf8'))).filter(([, d]) => d.recipes.zh.length).map(([k]) => k));

function addGuides(group, guides) {
  for (const [key, source, use] of guides) {
    typedGuides.set(key, { group, source, use });
  }
}

addGuides('召唤与探索', [
  ['DiggerSummon', '在铁砧或铅砧使用铁锭或铅锭 ×6、石块 ×20、链条 ×3 合成。', '在距地表上下 30 格的范围内使用，挑战[[digger]]。'],
  ['VoiceEnvoySummon', '在铁砧或铅砧使用紫晶 ×3、坠落之星 ×1 合成。', '召唤[[shape-of-voices]]，可重复使用。'],
  ['AmalgamSeed', '在秘银砧或山铜砧使用凝胶 ×25、狱石锭 ×2、暗影之魂 ×3、铁锭或铅锭 ×3、发光蘑菇 ×10、飞翔之魂 ×3、骨头 ×10 合成。', '只能在困难模式使用。召唤[[amalgamation]]，地点影响首个形态。'],
  ['LeviathanSignal', '当前版本没有可用配方。', '[[leviathan]]重做期间暂时无法使用信标召唤。'],
  ['LabAccessKey', '可在融合实验室准备间的宝箱内找到。', '在实验室外开启入口传送门。进入实验室后，道具切换为挑战形态，使用并确认即可挑战[[swampdile]]。'],
  ['FogSignal', '在工作台使用火把 ×3、坠落之星 ×1 合成。', '击败[[shape-of-voices]]或[[digger]]后，肉山前夜间使用可启动[[fog-tide]]。'],
  ['ContainmentSignal', '在铁砧或铅砧使用电线 ×5、神圣锭 ×1 合成。', '困难模式击败任一机械首领后，用它启动[[containment]]。'],
  ['ParadeSignal', '在织布机使用丝绸 ×3、坠落之星 ×1 合成。', '困难模式前半夜使用，启动[[night-parade]]。'],
  ['HumanCannon', '专家或大师难度，从[[flying-dutchman]]宝藏袋固定开出。', '手持大炮，在全屏地图选定同一世界内的落点并发射。'],
]);

addGuides('武器与弹药', [
  ['CherryBindingBranch', '在铁砧或铅砧以散魂 ×18、幽樱瓣 ×20、任意木材 ×15 合成，也可由[[shrine]]的樱缚灵掉落。'],
  ['EchoChime', '击败[[skeletron]]后，在铁砧或铅砧以裂纹铃片 ×3、骨头 ×12、坠落之星 ×3 合成。'],
  ['WindseekerStaff', '进入困难模式后，在秘银砧或山铜砧用光明之魂 ×10、飞翔之魂 ×6、水晶碎块 ×12 合成。'],
  ['WishbellCord', '进入困难模式后，在秘银砧或山铜砧用旧愿绳 ×3、裂纹铃片 ×2、凝魂 ×8、光明之魂 ×6 合成。旧愿绳由神社结愿灵掉落。'],
  ['TwinWardMask', '击败机械三王后，在秘银砧或山铜砧用神圣锭 ×12、力量之魂 ×5、视域之魂 ×5、恐惧之魂 ×5 合成。'],
  ['ReturningVowLantern', '击败[[plantera]]后，在秘银砧或山铜砧用凝魂 ×14、旧愿绳 ×4、叶绿锭 ×14、灵气 ×6 合成。'],
  ['MoonwatchLantern', '击败[[moon-lord]]后，在远古操纵机用[[item-returning-vow-lantern]] ×1、无归祭绸 ×6、夜明锭 ×10、星尘碎片 ×10 合成。'],
  ['DungeonBreaker', '击败[[skeletron]]后在铁砧或铅砧用骨头 ×22、狱石锭 ×10 合成。'],
  ['TelomamuSpine', '合成需要[[swampdile]]和[[amalgamation]]的掉落材料，以及黑暗之魂、黑雾精华与复仇。'],
  ['FogthreadSickle', '在[[fog-tide]]击败[[fog-mother]]。'],
  ['ContainmentScattergun', '在[[containment]]击败[[containment-director]]。'],
  ['FoxfireBell', '在[[night-parade]]击败[[parade-chief]]。'],
  ['DraculaTerminator', '专家或大师难度，从[[mourning-wood]]宝藏袋以 1/3 概率开出。'],
  ['UndeadDrillBook', '专家或大师难度，从[[dark-mage]]宝藏袋固定开出。'],
  ['MoonBloom', '在远古操纵机用光明之魂 ×15、暗影之魂 ×15、黑雾精华 ×15、异相残片 ×2、真·永夜之刃 ×1、神圣锭 ×10、夜明锭 ×12 合成。'],
  ['WaywardStarlock'],
  ['RagingDragonKing', '击败[[golem]]后，在秘银砧或山铜砧使用精灵熔枪、喷火器、蘑菇矿锭 ×10、甲虫外壳 ×6 合成。'],
  ['ManaAddledDragonQueen', '击败[[golem]]后，在秘银砧或山铜砧使用激光步枪、热射线、幽灵锭 ×10、甲虫外壳 ×6 合成。'],
  ['DragonsBreathSunset'],
]);

addGuides('饰品与坐骑', [
  ['StarironBadge', '在铁砧或铅砧用铁锭或铅锭 ×6、坠落之星 ×3 合成。'],
  ['SolarAegis', '在专家或大师世界，从[[item-solar-pillar-victory-bag]]开出。'],
  ['VortexInductor', '在专家或大师世界，从[[item-vortex-pillar-victory-bag]]开出。'],
  ['NebulaReservoir', '在专家或大师世界，从[[item-nebula-pillar-victory-bag]]开出。'],
  ['StardustConcord', '在专家或大师世界，从[[item-stardust-pillar-victory-bag]]开出。'],
  ['IndomitableArk', '普通难度击退[[leviathan]]后结算。专家或大师难度从对应宝藏袋开出。'],
  ['SurgeCore', '在专家或大师难度从[[item-leviathan-treasure-bag]]开出。'],
  ['FourSeasonsShield', '从[[item-tiandan-treasure-bag]]开出。'],
  ['IronEdgeguard', '在铁砧或铅砧以铁锭或铅锭 ×5、石块 ×12、任意木材 ×10 合成。'],
  ['SpiritLashClasp', '在织布机以铁锭或铅锭 ×3、丝绸 ×3、坠落之星 ×1 合成。'],
  ['StarwellRing', '在铁砧或铅砧以铁锭或铅锭 ×4、蓝宝石 ×1、坠落之星 ×4 合成。'],
  ['FlameRegulator', '在铁砧或铅砧以铁锭或铅锭 ×6、凝胶 ×15、火把 ×10 合成。'],
  ['BoneEdgeguard', '击败[[skeletron]]后，在铁砧或铅砧以[[item-iron-edgeguard]]、骨头 ×14、狱石锭 ×5 合成。'],
  ['AmberLashClasp', '击败[[queen-bee]]后，在织布机以[[item-spirit-lash-clasp]]、蜂蜡 ×8、毒刺 ×2 合成。'],
  ['OculusStarwellRing', '击败[[eye-of-cthulhu]]后，在铁砧或铅砧以[[item-starwell-ring]]、晶状体 ×2、坠落之星 ×3 合成。'],
  ['CinderFlameRegulator', '击败[[eater-of-worlds]]或[[brain-of-cthulhu]]后，在铁砧或铅砧以[[item-flame-regulator]]、陨石锭 ×8、黑曜石 ×10 合成。'],
  ['SolarEdgeguard', '同一世界击败四柱后，在远古操纵机以[[item-bone-edgeguard]]、神圣锭 ×6、日耀碎片 ×12 合成。'],
  ['StardustLashClasp', '同一世界击败四柱后，在远古操纵机以[[item-amber-lash-clasp]]、神圣锭 ×6、星尘碎片 ×12 合成。'],
  ['NebulaStarwellRing', '同一世界击败四柱后，在远古操纵机以[[item-oculus-starwell-ring]]、神圣锭 ×6、星云碎片 ×12 合成。'],
  ['VortexFlameRegulator', '同一世界击败四柱后，在远古操纵机以[[item-cinder-flame-regulator]]、神圣锭 ×6、星旋碎片 ×12 合成。'],
  ['BackreadScripture', '专家或大师难度，从[[lunatic-cultist]]宝藏袋固定开出。', '默认 F6，从当前位置沿记录的脚印倒退，遇到路被封死会停下，冷却 12 秒。'],
  ['MudwallSpurs', '专家或大师难度，从[[ogre]]宝藏袋固定开出。', '步行时提供两次额外空中跳跃。落地可发出左右冲击波，落差越大威力越强。'],
  ['HarvestUnderstudyMask', '专家或大师难度，从[[pumpking]]宝藏袋固定开出。'],
  ['LivingRootHarness', '专家或大师难度，从[[everscream]]宝藏袋固定开出。', '默认按 F7 选中附近自己的哨兵，再按一次生成一个不占栏位的复制体。同一哨兵最多复制一次。'],
  ['TrifoldBallisticHinge', '专家或大师难度，从[[mechdusa]]宝藏袋固定开出。'],
  ['MartianGravitySpool', '专家或大师难度，从[[martian-saucer]]宝藏袋固定开出。', '下坠时按住下键储存动量，双击同一方向键转换成逆重力弹射。'],
  ['SantaMegaTank6767', '专家或大师难度，从[[santa-tank]]宝藏袋固定开出。'],
  ['SealedMistCharm', '在[[fog-tide]]击败[[fog-mother]]。'],
  ['FogMotherVeil', '专家或大师难度，从[[fog-mother]]宝藏袋固定开出。'],
  ['DirectorInsignia', '在[[containment]]击败[[containment-director]]。'],
  ['DirectorKeycard', '专家或大师难度，从[[containment-director]]宝藏袋固定开出。', '默认 P 向实体方块表面放置两道相连的传送门。两道门都就绪后可双向穿行。'],
  ['NightParadeKnot', '在[[night-parade]]击败[[parade-chief]]。'],
  ['ManyLives', '专家或大师难度，从[[parade-chief]]宝藏袋固定开出。'],
  ['TwinLensGimbal', '可由[[sample-18]]的胜利结算获得。'],
  ['TwinLensSynchronizer', '专家或大师难度，从[[sample-18]]宝藏袋固定开出。'],
  ['ArrayProtocol', '可由[[guardian-91]]的胜利结算获得。'],
  ['GuardianServo', '专家或大师难度，从[[guardian-91]]宝藏袋固定开出。'],
  ['HeterogeneousArsenal', '可由[[arsenal-99]]的胜利结算获得。'],
  ['ArsenalCapacitor', '专家或大师难度，从[[arsenal-99]]宝藏袋固定开出。'],
]);

const bags = {
  FogMotherVictoryBag: 'fog-mother', ContainmentDirectorVictoryBag: 'containment-director', ParadeChiefVictoryBag: 'parade-chief',
  DarkMageVictoryBag: 'dark-mage', OgreVictoryBag: 'ogre', FlyingDutchmanVictoryBag: 'flying-dutchman',
  MourningWoodVictoryBag: 'mourning-wood', PumpkingVictoryBag: 'pumpking', EverscreamVictoryBag: 'everscream',
  SantaNK1VictoryBag: 'santa-tank', IceQueenVictoryBag: 'ice-queen', MartianSaucerVictoryBag: 'martian-saucer',
  LunaticCultistVictoryBag: 'lunatic-cultist', MechdusaVictoryBag: 'mechdusa',
  SolarPillarVictoryBag: 'solar-pillar', VortexPillarVictoryBag: 'vortex-pillar',
  NebulaPillarVictoryBag: 'nebula-pillar', StardustPillarVictoryBag: 'stardust-pillar',
  LeviathanTreasureBag: 'leviathan', AmalgamTreasureBag: 'amalgamation', TiandanTreasureBag: 'heavenborn', TwinLensVictoryBag: 'sample-18', GuardianVictoryBag: 'guardian-91',
  ArsenalVictoryBag: 'arsenal-99', DiggerBag: 'digger', SwampdileTreasureBag: 'swampdile', SummerTreasureBag: 'summer',
};
const paused = new Set(['CommandersTally', 'MistGeneralTreasureBag', 'MistGeneralVictoryBag', 'MistGeneralMedal',
  'MistGeneralTrophy', 'TriuneSpellarm', 'Defilement', 'SwampdileAcidLog', 'SwampdileOrganLog']);
const existing = new Map([['BloomSprayer', 'item-unhallowed-blight'], ['SoulflameSachet', 'soulflame-sachet'], ['CherrySpiritKnot', 'cherry-spirit-knot'], ['ReturnCharm', 'shrine-return']]);

export function itemId(key) {
  return existing.get(key) ?? 'item-' + key.replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').replace(/([a-z\d])([A-Z])/g, '$1-$2').replace(/_/g, '-').toLowerCase();
}

const fromBag = id => 'Guaranteed from [[' + id + ']] in Expert or Master.';
const fromBoss = id => 'Obtain it by defeating [[' + id + ']].';
const fourPillarCraft = (precursor, fragment) => 'After defeating all four Celestial Pillars in the world, use [[' +
  precursor + ']], 6 Hallowed Bars, and 12 ' + fragment + ' Fragments at an Ancient Manipulator.';

const englishRecipes = {
  AmalgamSeed: 'At a Mythril or Orichalcum Anvil: 25 Gel, 2 Hellstone Bars, 3 Souls of Night, 3 Iron or Lead Bars, 10 Glowing Mushrooms, 3 Souls of Flight, and 10 Bones. Reusable in Hardmode.',
  DiggerSummon: 'At an Iron or Lead Anvil: 6 Iron or Lead Bars, 20 Stone Blocks, 3 Chains. Use within 30 tiles vertically of the local surface.',
  VoiceEnvoySummon: 'At an anvil: 3 Amethysts and 1 Fallen Star. It can be used again.',
  LeviathanSignal: 'No active recipe. The beacon is disabled while the Sky Leviathan is being reworked.',
  LabAccessKey: 'Found in a chest in the Fusion Laboratory preparation room. Use it inside the lab to request the fight.',
  FogSignal: 'At a Work Bench: 3 Torches and 1 Fallen Star.',
  ContainmentSignal: 'At an anvil: 5 Wire and 1 Hallowed Bar.',
  ParadeSignal: 'At a loom: 3 Silk and 1 Fallen Star.',
  StarironBadge: 'At an Iron or Lead Anvil: 6 Iron or Lead Bars and 3 Fallen Stars.',
  WindseekerStaff: 'In Hardmode, at a Mythril or Orichalcum Anvil: 10 Souls of Light, 6 Souls of Flight, and 12 Crystal Shards.',
  FourSeasonsShield: 'Open the [[item-tiandan-treasure-bag]].',
  SolarAegis: 'Open the [[item-solar-pillar-victory-bag]] in Expert or Master.',
  VortexInductor: 'Open the [[item-vortex-pillar-victory-bag]] in Expert or Master.',
  NebulaReservoir: 'Open the [[item-nebula-pillar-victory-bag]] in Expert or Master.',
  StardustConcord: 'Open the [[item-stardust-pillar-victory-bag]] in Expert or Master.',
  HumanCannon: fromBag('item-flying-dutchman-victory-bag'),
  CherryBindingBranch: 'At an Iron or Lead Anvil: 18 scattered souls, 20 ghost cherry petals and 15 wood. Can also drop from [[enemy-cherrybound-soul]].',
  EchoChime: 'After [[skeletron]], use 3 cracked bell fragments, 12 Bones and 3 Fallen Stars at an Iron or Lead Anvil.',
  WishbellCord: 'In Hardmode, use 3 [[item-old-wish-cord]], 2 cracked bell fragments, 8 condensed souls and 6 Souls of Light at a Mythril or Orichalcum Anvil.',
  TwinWardMask: 'After all three mechanical bosses, use 12 Hallowed Bars and 5 each of Souls of Might, Sight and Fright at a Mythril or Orichalcum Anvil.',
  ReturningVowLantern: 'After [[plantera]], use 14 condensed souls, 4 [[item-old-wish-cord]], 14 Chlorophyte Bars, and 6 Ectoplasm at a Mythril or Orichalcum Anvil.',
  MoonwatchLantern: 'After [[moon-lord]], use [[item-returning-vow-lantern]], 6 [[item-unreturning-silk]], 10 Luminite Bars and 10 Stardust Fragments at an Ancient Manipulator.',
  DungeonBreaker: 'After [[skeletron]], use 22 Bones and 10 Hellstone Bars at an Iron or Lead Anvil.',
  TelomamuSpine: 'Craft from materials dropped by [[swampdile]] and [[amalgamation]], together with Souls of Night, Black Mist Essence and Revenge.',
  FogthreadSickle: fromBoss('fog-mother'),
  ContainmentScattergun: fromBoss('containment-director'),
  FoxfireBell: fromBoss('parade-chief'),
  DraculaTerminator: 'One in three [[item-mourning-wood-victory-bag]] openings in Expert or Master.',
  UndeadDrillBook: fromBag('item-dark-mage-victory-bag'),
  MoonBloom: 'At an Ancient Manipulator: 15 Souls of Light, 15 Souls of Night, 15 Black Mist Essence, 2 Otherphase Fragments, a True Night’s Edge, 10 Hallowed Bars and 12 Luminite Bars.',
  RagingDragonKing: 'After [[golem]], use an Elf Melter, Flamethrower, 10 Shroomite Bars and 6 Beetle Husks at a Mythril or Orichalcum Anvil.',
  ManaAddledDragonQueen: 'After [[golem]], use a Laser Rifle, Heat Ray, 10 Spectre Bars and 6 Beetle Husks at a Mythril or Orichalcum Anvil.',
  IndomitableArk: 'Awarded on a Classic victory against [[leviathan]]. In Expert or Master, open its treasure bag.',
  SurgeCore: fromBag('item-leviathan-treasure-bag'),
  IronEdgeguard: 'At an Iron or Lead Anvil: 5 Iron or Lead Bars, 12 Stone Blocks and 10 wood.',
  SpiritLashClasp: 'At a loom: 3 Iron or Lead Bars, 3 Silk and 1 Fallen Star.',
  StarwellRing: 'At an Iron or Lead Anvil: 4 Iron or Lead Bars, 1 Sapphire and 4 Fallen Stars.',
  FlameRegulator: 'At an Iron or Lead Anvil: 6 Iron or Lead Bars, 15 Gel and 10 Torches.',
  BoneEdgeguard: 'After [[skeletron]], use [[item-iron-edgeguard]], 14 Bones and 5 Hellstone Bars at an Iron or Lead Anvil.',
  AmberLashClasp: 'After [[queen-bee]], use [[item-spirit-lash-clasp]], 8 Bee Wax and 2 Stingers at a loom.',
  OculusStarwellRing: 'After the [[eye-of-cthulhu]], use [[item-starwell-ring]], 2 Lenses and 3 Fallen Stars at an Iron or Lead Anvil.',
  CinderFlameRegulator: 'After the [[eater-of-worlds]] or [[brain-of-cthulhu]], use [[item-flame-regulator]], 8 Meteorite Bars and 10 Obsidian at an Iron or Lead Anvil.',
  SolarEdgeguard: fourPillarCraft('item-bone-edgeguard', 'Solar'),
  StardustLashClasp: fourPillarCraft('item-amber-lash-clasp', 'Stardust'),
  NebulaStarwellRing: fourPillarCraft('item-oculus-starwell-ring', 'Nebula'),
  VortexFlameRegulator: fourPillarCraft('item-cinder-flame-regulator', 'Vortex'),
  BackreadScripture: fromBag('item-lunatic-cultist-victory-bag'),
  MudwallSpurs: fromBag('item-ogre-victory-bag'),
  HarvestUnderstudyMask: fromBag('item-pumpking-victory-bag'),
  LivingRootHarness: fromBag('item-everscream-victory-bag'),
  TrifoldBallisticHinge: fromBag('item-mechdusa-victory-bag'),
  MartianGravitySpool: fromBag('item-martian-saucer-victory-bag'),
  SantaMegaTank6767: fromBag('item-santa-nk1-victory-bag'),
  SealedMistCharm: fromBoss('fog-mother'),
  FogMotherVeil: fromBag('item-fog-mother-victory-bag'),
  DirectorInsignia: fromBoss('containment-director'),
  DirectorKeycard: fromBag('item-containment-director-victory-bag'),
  NightParadeKnot: fromBoss('parade-chief'),
  ManyLives: fromBag('item-parade-chief-victory-bag'),
  TwinLensGimbal: fromBoss('sample-18'),
  TwinLensSynchronizer: fromBag('item-twin-lens-victory-bag'),
  ArrayProtocol: fromBoss('guardian-91'),
  GuardianServo: fromBag('item-guardian-victory-bag'),
  HeterogeneousArsenal: fromBoss('arsenal-99'),
  ArsenalCapacitor: fromBag('item-arsenal-victory-bag'),
};

const englishControls = {
  HumanCannon: 'Hold the cannon, open the fullscreen map, and choose a landing point in the same world.',
  BackreadScripture: 'F6 (default) retraces the player\'s recent path. New blocks in the route stop the movement. Cooldown: 12 seconds.',
  LivingRootHarness: 'F7 (default) selects a sentry near the cursor; pressing it again copies the sentry without using a slot.',
  MartianGravitySpool: 'Hold Down while falling to store momentum, then release it and double-tap a direction to launch.',
  DirectorKeycard: 'Press P by default to place two connected gates on solid surfaces. Use either one once both are active.',
};

const shrineNames = {
  ShrineArtWallItem: '神社绘饰墙', ShrineLatticeWallItem: '神社格栅墙', ShrineLivingWoodItem: '神社灵木',
  ShrineMossWallItem: '神社苔石墙', ShrinePlasterWallItem: '神社灰泥墙',
};

function getItemGroup(key, title, guide) {
  if (paused.has(key)) return '暂停开放';
  if (bags[key] || /宝藏袋|奖章|奖杯/.test(title)) return '宝藏袋与纪念品';
  const data = runtime.get(key);
  return itemUpdates[key]?.group ?? guide?.group ?? (data?.accessory ? '饰品与坐骑' : data?.damage > 0 || data?.ammo > 0 ? '武器与弹药' : '更多游戏物品');
}

// 已从模组源码中删除的物品不再收录。
const inSource = new Set(JSON.parse(readFileSync(new URL('./gear-allitems.json', import.meta.url), 'utf8')).map(item => item.key));
export const itemArticles = localization.filter(({ key, title }) => !existing.has(key) && title !== '归社符' && inSource.has(key))
  .map(({ key, title, english, tooltip, englishTooltip }) => {
    title = shrineNames[key] ?? title;
    const guide = typedGuides.get(key);
    const boss = bags[key];
    const pausedItem = paused.has(key);
    const group = getItemGroup(key, title, guide);
    const sections = [];
    if (pausedItem) sections.push(['当前状态', ['SummerTreasureBag', 'SummerEulogySummon', 'SummerMedal'].includes(key) ? '夏的遭遇和新掉落暂停开放。已经取得的宝藏袋仍可开启。' : '当前版本暂停加载此物品。']);
    // 配方已不再有解锁条件（进度靠材料卡），去掉旧说明里的“击败某某后”。
    if (guide?.source && !autoRecipe.has(key)) sections.push(['获取方式', guide.source.replace(/^(?:进入困难模式后|击败(?:\[\[[a-z0-9-]+\]\]|机械三王|全部机械首领|月亮领主)后)，?(?:在)?/, '在').replace(/^在在/, '在')]);
    if (boss && !pausedItem) sections.push(['获取方式', '专家或大师难度击败[[' + boss + ']]时发放。']);
    if (guide?.use) sections.push(['用途', guide.use]);
    if (equipmentEffects[key] && !pausedItem) sections.push(['注释', equipmentEffects[key]]);
    if (itemUpdates[key] && !pausedItem) sections.push(...itemUpdates[key].zh);
    if (tooltip && /[\u4e00-\u9fff]/.test(tooltip) && !pausedItem) sections.push(['游戏内提示', tooltip]);
    const description = pausedItem ? '暂停开放' : (/[\u4e00-\u9fff]/.test(tooltip ?? '') ? tooltip : '')?.split(/\r?\n/, 1)[0] || (boss ? '专家和大师胜利奖励。' : '');
    const enSections = [];
    if (pausedItem) enSections.push(['Current status', 'New drops or use are disabled for this content.']);
    if (!pausedItem && boss) enSections.push(['Obtaining', 'Awarded for defeating [[' + boss + ']] in Expert or Master.']);
    if (!pausedItem && englishRecipes[key] && !autoRecipe.has(key)) enSections.push(['Obtaining', englishRecipes[key]]);
    if (!pausedItem && englishControls[key]) enSections.push(['Use', englishControls[key]]);
    if (itemUpdates[key] && !pausedItem) enSections.push(...itemUpdates[key].en);
    if (!pausedItem && englishTooltip) enSections.push(['In-game tooltip', englishTooltip]);
    return {
      id: itemId(key), title, aliases: english ?? '', group, category: 'items', description,
      status: pausedItem ? '暂停开放' : undefined,
      facts: english && english !== title ? [['英文名', english]] : [],
      sections,
      translation: {
        title: english ?? key.replace(/([a-z])([A-Z])/g, '$1 $2'),
        description: englishTooltip?.split(/\r?\n/, 1)[0] ?? '',
        facts: [],
        sections: enSections,
      },
    };
  });

const itemKeys = new Set(localization.map(item => item.key));
for (const key of Object.keys(equipmentEffects)) {
  if (!itemKeys.has(key)) throw new Error('Equipment effect has no matching item: ' + key);
}
