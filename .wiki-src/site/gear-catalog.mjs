// 装备分类页：数据来自 gear-catalog.json（按当前源码的物品类、伤害类型与中英物品提示导出），
// 本文件只负责分组、摘要和链接。新增装备时重新导出 JSON，并在 classify 表里给它指定分组。
import { readFileSync } from 'node:fs';
import { itemArticles, itemId } from './item-articles.mjs';
import { cannonAmmoText } from './item-updates.mjs';
import { applyWeaponPeriods, extraWeaponSubs } from './weapon-periods.mjs';

const rows = JSON.parse(readFileSync(new URL('./gear-catalog.json', import.meta.url), 'utf8'));
const allItems = JSON.parse(readFileSync(new URL('./gear-allitems.json', import.meta.url), 'utf8'));
applyWeaponPeriods(rows, allItems);
for (const row of rows) if (['AdvancedShelter','GoldenSeawaterFilter','QuestFishFilter'].includes(row.key)) row.period = 1;
export const moonriseIds = new Set(rows.filter(row => row.moonriseRank).map(row => itemId(row.key)));
const linked = new Set(itemArticles.map(entry => entry.id));

const sections = {
  melee: ['近战', 'Melee'], ranged: ['远程', 'Ranged'], magic: ['魔法', 'Magic'], summon: ['召唤', 'Summon'],
  multi: ['多职业', 'Multi-class'], all: ['所有伤害', 'All damage'], defense: ['防御与生存', 'Defense and survival'],
  move: ['移动', 'Movement'], utility: ['功能与探索', 'Utility and exploration'],
  ammo: ['弹药', 'Ammo'], armor: ['盔甲与坐骑', 'Armor and mounts'],
};
const subs = {
  'melee-general': ['近战 · 通用', 'Melee · General', '所有近战武器都吃的伤害、攻速与穿透。', 'Damage, speed and penetration for every melee weapon.'],
  'melee-true': ['近战 · 真近战', 'Melee · True melee', '只对剑刃挥砍、贴身或原生近战攻击本体生效，飞出去的弹幕不算。', 'Only blade swings, close hits or the native melee attack itself count; projectiles do not.'],
  'melee-guard': ['近战 · 真近战防守', 'Melee · True-melee guard', '剑刃命中后获得减伤。', 'Blade hits grant damage reduction.'],
  'melee-close': ['近战 · 贴地贴身', 'Melee · Close range', '靠近地形或敌人时增伤，近战额外更高。', 'Bonus damage near terrain or enemies, with extra melee damage.'],
  'melee-proj': ['近战 · 弹幕替换', 'Melee · Projectile swap', '把近战武器射出的弹幕换成别的攻击。', 'Replaces what melee weapons shoot.'],
  'ranged-general': ['远程 · 通用', 'Ranged · General', '', ''],
  'ranged-bullet': ['远程 · 子弹与箭', 'Ranged · Bullets and arrows', '只对枪发射的子弹或弓发射的箭生效。', 'Only bullets from guns and arrows from bows.'],
  'ranged-flame': ['远程 · 喷火器', 'Ranged · Flamethrowers', '延长持续喷焰。', 'Longer continuous flames.'],
  'ranged-cannon': ['远程 · 手持大炮', 'Ranged · Hand cannons', '给大炮炮弹加跳弹。同时装备时基础增伤只取最高的一件。', 'Cannonball ricochets. Only the highest base bonus applies when stacked.'],
  'ranged-proj': ['远程 · 弹幕替换', 'Ranged · Projectile swap', '', ''],
  'magic-mana': ['魔法 · 法力与暴击', 'Magic · Mana and crits', '', ''],
  'magic-target': ['魔法 · 单体与换目标', 'Magic · Focus fire and switching targets', '', ''],
  'magic-dot': ['魔法 · 持续伤害', 'Magic · Damage over time', '围绕持续状态伤害和蚀痕。', 'Built around damage-over-time and corrosion marks.'],
  'summon-minion': ['召唤 · 仆从', 'Summon · Minions', '', ''],
  'summon-sentry': ['召唤 · 哨兵', 'Summon · Sentries', '', ''],
  'summon-whip': ['召唤 · 鞭子', 'Summon · Whips', '', ''],
  'multi-dual': ['多职业 · 双职业共享', 'Multi-class · Two classes', '两种职业的武器互相吃对方的伤害加成。', 'Two classes share each other’s damage bonuses.'],
  'multi-triple': ['多职业 · 三职业', 'Multi-class · Three classes', '', ''],
  'multi-count': ['多职业 · 按职业数增伤', 'Multi-class · Class count', '', ''],
  'multi-alternate': ['多职业 · 交替命中', 'Multi-class · Alternating hits', '', ''],
  'multi-all': ['多职业 · 四职业', 'Multi-class · All four classes', '', ''],
  'multi-switch': ['多职业 · 换职业触发（桃乐丝协议）', 'Multi-class · Class switching (Dorothy protocols)', '交替用不同职业命中才会触发。', 'Triggers when hits alternate between classes.'],
  'all-flat': ['所有伤害 · 常驻', 'All damage · Flat', '', ''],
  'all-single': ['所有伤害 · 单职业攻击', 'All damage · Single-class attacks', '', ''],
  'all-stack': ['所有伤害 · 条件与叠层', 'All damage · Conditional and stacking', '', ''],
  'all-chimera': ['所有伤害 · 击杀继承与 Boss 战蓄力', 'All damage · Kill inheritance and boss charge', '融合巨鳄与嵌合线。', 'Swampdile and chimera line.'],
  'all-extra': ['所有伤害 · 追加攻击', 'All damage · Follow-up hits', '', ''],
  'def-armor': ['防御 · 防御力与减伤', 'Defense · Defense and reduction', '', ''],
  'def-save': ['防御 · 保命与护盾', 'Defense · Lifesavers and shields', '', ''],
  'def-mist': ['防御 · 化雾（声之形线）', 'Defense · Mist form (Shape of Voices line)', '', ''],
  'def-proj': ['防御 · 弹幕控制', 'Defense · Projectile control', '', ''],
  'def-env': ['防御 · 环境免疫', 'Defense · Environment', '', ''],
  'move-speed': ['移动 · 移速', 'Movement · Speed', '', ''],
  'move-air': ['移动 · 跳跃与飞行', 'Movement · Jumps and flight', '', ''],
  'move-skill': ['移动 · 位移技能', 'Movement · Movement skills', '', ''],
  util: ['功能 · 探索与杂项', 'Utility · Exploration and misc', '', ''],
  'melee-swing': ['近战 · 挥砍', 'Melee · Swing', '', ''], 'melee-thrust': ['近战 · 突刺', 'Melee · Thrust', '', ''],
  'melee-throw': ['近战 · 投掷', 'Melee · Throw', '', ''],
  'ranged-gun': ['远程 · 枪械', 'Ranged · Guns', '', ''], 'ranged-bow': ['远程 · 弓弩', 'Ranged · Bows', '', ''],
  'ranged-cannon-w': ['', '', '', ''], 'ranged-throw': ['远程 · 投掷', 'Ranged · Thrown', '', ''],
  'magic-other': ['魔法武器', 'Magic weapons', '', ''], 'summon-other': ['召唤武器', 'Summon weapons', '', ''],
  'mw-melee-ranged': ['多职业 · 近战＋远程', 'Multi-class · Melee + Ranged', '同时吃两种职业的加成，倍率相乘。', 'Uses both class bonuses, multiplied.'],
  'mw-melee-magic': ['多职业 · 近战＋魔法', 'Multi-class · Melee + Magic', '', ''],
  'mw-melee-summon': ['多职业 · 近战＋召唤', 'Multi-class · Melee + Summon', '', ''],
  'mw-ranged-magic': ['多职业 · 远程＋魔法', 'Multi-class · Ranged + Magic', '', ''],
  'mw-ranged-summon': ['多职业 · 远程＋召唤', 'Multi-class · Ranged + Summon', '', ''],
  'mw-magic-summon': ['多职业 · 魔法＋召唤', 'Multi-class · Magic + Summon', '', ''],
  'multi-3': ['多职业 · 三职业武器', 'Multi-class · Three-class weapons', '', ''],
  'multi-4': ['多职业 · 四职业武器', 'Multi-class · Four-class weapons', '', ''],
  'ammo-cannon': ['弹药 · 炮弹', 'Ammo · Cannonballs', '', ''], 'ammo-surge': ['弹药 · 狂涌弹药', 'Ammo · Surge ammo', '', ''],
  'ammo-gel': ['弹药 · 凝胶', 'Ammo · Gel', '', ''], armor: ['盔甲', 'Armor', '', ''], mount: ['坐骑', 'Mounts', '', ''],
  ...extraWeaponSubs,
};
const tagNames = {
  melee: ['近战', 'Melee'], ranged: ['远程', 'Ranged'], magic: ['魔法', 'Magic'], summon: ['召唤', 'Summon'],
  all: ['所有伤害', 'All damage'], defense: ['防御', 'Defense'], move: ['移动', 'Movement'], whip: ['鞭子', 'Whips'],
  sentry: ['哨兵', 'Sentries'], dot: ['持续伤害', 'DoT'], heal: ['吸血', 'Lifesteal'], mana: ['法力', 'Mana'],
  Head: ['头盔', 'Head'], Body: ['胸甲', 'Body'], Legs: ['护腿', 'Legs'],
};
const periods = [null, ['开荒', 'Early game'], ['肉前 · Boss 后', 'Pre-Hardmode bosses'], ['肉后', 'Early Hardmode'],
  ['机械后', 'Post-Mechs'], ['世纪之花后', 'Post-Plantera'], ['四柱与天诞', 'Pillars and Tiandan'], ['月后', 'Post-Moon Lord']];
// Keep the existing directory buckets, but show the precise progression on individual rows.
const moonriseStages = [null, ['困难模式初期', 'Early Hardmode'], ['机械三王后', 'After all three mechanical bosses'],
  ['世纪之花后', 'Post-Plantera'], ['石巨人后', 'Post-Golem'], ['天界柱阶段', 'Celestial Pillars']];
const stageText = (row, en) => (row.postGolem ? ['石巨人后', 'Post-Golem'] : moonriseStages[row.moonriseRank] ?? periods[row.period])[en ? 1 : 0];
const subTitle = (row, en) => {
  const sub = row.kind === 'weapon' && row.sub === 'ranged-cannon' ? ['远程 · 大炮', 'Ranged · Cannons'] : subs[row.sub];
  return sub[en ? 1 : 0];
};

function summary(text, en) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line && !/\{\d\}/.test(line) &&
    !/^[「“"]/.test(line) && !/[」”"]$/.test(line) && !/—— ?A\. C\. Dorothy/.test(line));
  let out = lines.slice(0, 3).join(en ? '; ' : '；');
  if (out.length > (en ? 220 : 110)) out = out.slice(0, en ? 217 : 107) + '…';
  return out || (en ? 'See the item page.' : '见物品条目。');
}
const name = (row, en) => {
  const id = itemId(row.key);
  return linked.has(id) || generated.has(id) ? '[[' + id + ']]' : (en ? row.en : row.zh);
};
const tagsOf = (row, en) => [
  ...(seriesTag(row.key) ? [seriesTag(row.key)[en ? 1 : 0]] : []),
  ...(row.expert ? [en ? 'Expert' : '专家'] : []),
  ...row.tags.map(tag => tagNames[tag]?.[en ? 1 : 0] ?? tag),
].join(en ? ', ' : '、') || '—';

function seriesTag(key) { const sr = SERIES[key]; return sr ? ({ BlackMist: ['黑雾系列', 'Black Mist'], Dorothy: ['桃乐丝系列', 'Dorothy'] })[sr] : null; }
const SERIES = JSON.parse(readFileSync(new URL('./gear-series.json', import.meta.url), 'utf8'));

function tablesFor(kinds, en) {
  const list = rows.filter(row => kinds.includes(row.kind));
  const order = [];
  for (const row of list) if (!order.some(([s, b]) => s === row.sec && b === row.sub)) order.push([row.sec, row.sub]);
  const sectionOrder = Object.keys(sections);
  const subOrder = Object.keys(subs);
  order.sort((a, b) => sectionOrder.indexOf(a[0]) - sectionOrder.indexOf(b[0]) || subOrder.indexOf(a[1]) - subOrder.indexOf(b[1]));
  // Named anchors for the added branches preserve existing numbered bookmarks.
  let number = 0;
  return order.map(([sec, sub]) => {
    const group = list.filter(row => row.sec === sec && row.sub === sub);
    const meta = subs[sub];
    const note = (en ? meta[3] : meta[2]) || '';
    return {
      id: (Object.hasOwn(extraWeaponSubs, sub) ? 'g' : 'g' + ++number) + '-' + sub, title: subTitle(group[0], en) + ' (' + group.length + ')',
      headers: [en ? 'Item' : '物品', ...(group[0].period ? [en ? 'Stage' : '时期'] : []), en ? 'Effect (game tooltip)' : '效果（游戏提示摘要）', en ? 'Tags' : '标签'],
      rows: [...(note ? [['—', ...(group[0].period ? [''] : []), note, '']] : []),
        ...[...group].sort((a, b) => (a.period ?? 0) - (b.period ?? 0)).map(row => [name(row, en),
          ...(row.period ? [stageText(row, en)] : []), summary(en ? row.etip : row.ztip, en), tagsOf(row, en)])],
    };
  });
}

const counts = kind => rows.filter(row => row.kind === kind).length;
export const catalogArticles = [
  {
    id: 'series-black-mist', category: 'guides', title: '黑雾系列装备',
    aliases: '黑雾 黑雾系列 Black Mist 系列 声之形 焦油挖掘者 余孽聚合体 雾之母 裂岩穴兽',
    description: '提示末尾标有淡紫色「黑雾系列」的装备。',
    sections: [
      ['范围', '黑雾系列包括声之形、焦油挖掘者、余孽聚合体三条饰品线，声之形的武器，雾缚月亮领主的奖励，黑雾潮汐（雾之母）的掉落，以及裂岩穴兽的装备。属于该系列的物品在提示末尾以淡紫色显示「黑雾系列」。三律、四象、万律徽记不属于该系列。'],
      ['巨龙公主', '装备黑雾饰品时与[[dragon-princess]]对话或被其发现，会触发与[[dungeon-dragon]]的战斗。会被识别的饰品为：声之形线和焦油挖掘者线的饰品、开局大礼包中的黑雾诅咒，以及空天异象的混沌攀附；只计算功能饰品栏，武器、背包和时装栏中的物品不计。首次击败后不再触发。'],
    ],
  },
  {
    id: 'series-dorothy', category: 'guides', title: '桃乐丝系列装备',
    aliases: '桃乐丝 桃乐丝系列 Dorothy 机械 共振线圈 系列',
    description: '提示末尾标有琥珀色「桃乐丝系列」的装备。',
    sections: [
      ['范围', '桃乐丝系列包括五件桃乐丝博士饰品，机械三使徒的奖励，[[dorothy]]商店与机械线的武器（啸叫大炮、镇岳、终末天陨礼炮等），融合巨鳄、空天利维坦和天穹猎群的奖励，收容失效事件的掉落，以及桃乐丝的优雅、守护者的忠诚、苟利希塔拉的神性。属于该系列的物品在提示末尾以琥珀色显示「桃乐丝系列」。'],
      ['桃乐丝的共振线圈', '装备[[item-dorothy-amplifier]]时，同时装备的桃乐丝系列饰品效果提高 30%。只影响饰品自身的数值，不改变冷却、触发条件和武器基础属性。只计算功能饰品栏中的饰品。'],
    ],
  },
  {
    id: 'accessory-catalog', category: 'guides', title: '饰品分类',
    aliases: '饰品 分类 近战 真近战 远程 魔法 召唤 哨兵 鞭子 多职业 防御 移动 accessory',
    description: '模组全部 ' + counts('accessory') + ' 件饰品按职业和用途细分。点物品名进入条目。',
    sections: [['说明', '饰品按职业（近战、远程、魔法、召唤、多职业）和用途（所有伤害、防御与生存、移动）分组。各组内按获得时期从早到晚排列（开荒 → 肉前 Boss 后 → 肉后 → 机械后 → 世纪之花后 → 四柱与天诞 → 月后），时期指最早可获得或合成的阶段。每件饰品只列于主要分组，其他用途见「标签」列。「真近战」仅指挥砍、贴身或近战攻击本体，不含近战武器发射的弹幕。标有「专家」的物品仅在专家或大师世界获得或生效。效果栏摘自游戏内提示，完整数值看条目。']],
  },
  {
    id: 'weapon-catalog', category: 'guides', title: '武器、弹药与盔甲分类',
    aliases: '武器 分类 弹药 盔甲 多职业武器 weapon ammo armor',
    description: '按最早获取时期查找 ' + counts('weapon') + ' 把武器和 ' + counts('ammo') + ' 种弹药，或按职业与攻击方式查阅武器、弹药及盔甲。',
    sections: [['说明', '上方按最早能获得成品的时期排列，合成物也考虑材料和制作站。机械后包括只需击败一位机械首领的物品，具体条件见条目。下方按职业和攻击方式细分，多职业武器的各职业加成相乘。']],
  },
];
const moonriseIntro = [
  ['月前饰品 · 1.5.409', '本次单独补录 80 件月亮领主前可制作的饰品，分为 35 组。同组只能装备一件，点开条目可以比较各件的效果。部分高阶饰品可直接合成，配方表中每一行都是一种独立做法。天界柱阶段的每件饰品只用一种柱碎片，需在当前世界击败指定天界柱的配方会另列条件。移动类的 10 件饰品都可放入[[item-skybound-feather]]解锁的移动饰品栏。'],
  ['Pre-Moon Lord accessories · 1.5.409', 'This update covers 80 craftable accessories in 35 groups. You can wear one accessory per group. Open an item to compare its effects with the rest of the group. Some upgrades can be crafted directly. Each recipe row is a separate option. Each Celestial Pillar recipe uses one type of fragment. The Condition column shows when you must also defeat a specific pillar in this world. All 10 new movement accessories fit the slot unlocked by the [[item-skybound-feather]].'],
];
catalogArticles.find(entry => entry.id === 'accessory-catalog').sections.push(moonriseIntro[0]);
export const catalogEnglish = {
  'series-black-mist': { title: 'Black Mist Series', aliases: 'black mist series shape of voices tar digger amalgamation fog mother burrower',
    description: 'Equipment whose tooltip ends with a lavender "Black Mist Series" line.',
    sections: [['Scope', 'The Black Mist Series includes the Shape of Voices, Tar Digger and Amalgamation accessory lines, the Shape of Voices weapons, Mistbound Moon Lord rewards, Black Fog Tide (Fog Mother) drops and the Rift Burrower gear. Items in the series show "Black Mist Series" in lavender at the end of their tooltip. The Triune, Four Symbols and All-Laws sigils are not part of the series.'],
      ['Dragon Princess', 'Talking to the [[dragon-princess]] or being seen by her while wearing a black mist accessory starts the fight against [[dungeon-dragon]]. She recognizes the Shape of Voices and Tar Digger line accessories, the Black Mist Curse from the starter pack and the Sky Anomaly\'s Chaos Clinging. Only functional accessory slots count; weapons, the inventory and vanity slots do not. After the first victory she no longer starts the fight.']] },
  'series-dorothy': { title: 'Dorothy Series', aliases: 'dorothy series machine resonance coil',
    description: 'Equipment whose tooltip ends with an amber "Dorothy Series" line.',
    sections: [['Scope', 'The Dorothy Series includes the five Dr. Dorothy accessories, rewards from the three mechanical envoys, the weapons from [[dorothy]]\'s shop and machine line (Screech Cannon, Zhenyue, Zhongmo Skyfall Salute and others), rewards from the Mishmashed Swampdile, Sky Leviathan and Skyborne Hunt, Containment Breach drops, and Dorothy\'s Grace, Guardian\'s Loyalty and Gori Xitara\'s Divinity. Items in the series show "Dorothy Series" in amber at the end of their tooltip.'],
      ['Dorothy\'s Resonance Coil', 'While [[item-dorothy-amplifier]] is equipped, Dorothy Series accessories equipped with it are 30% stronger. Only the accessory\'s own values increase; cooldowns, triggers and weapon base stats are unchanged. Only functional accessory slots count.']] },
  'accessory-catalog': { title: 'Accessories by type', aliases: 'accessory class melee true melee ranged magic summon',
    description: 'All ' + counts('accessory') + ' mod accessories, grouped by class and purpose.',
    sections: [['How to read it', 'Accessories are grouped by class, with class-neutral bonuses under All damage, survival under Defense and travel under Movement. Within each group, accessories are sorted by the earliest stage at which they can be obtained. Each accessory sits in its main group; other uses are listed as tags. True melee only counts blade swings, close hits or the native melee attack itself, not projectiles. Items tagged Expert drop or work only in Expert or Master worlds. Effects are summarized from the in-game tooltip.']] },
  'weapon-catalog': { title: 'Weapons, ammo and armor by type', aliases: 'weapon ammo armor multi-class',
    description: 'Find ' + counts('weapon') + ' weapons and ' + counts('ammo') + ' ammo types by stage, or browse weapons, ammo and armor by class and attack style.',
    sections: [['How to read it', 'The first list shows the earliest stage for each item, including its ingredients and crafting station. Post-Mechs includes items available after a single mechanical boss. Check each item for the exact requirements. The tables below group equipment by class and attack style. Class bonuses multiply for multi-class weapons.']] },
};
catalogEnglish['accessory-catalog'].sections.push(moonriseIntro[1]);
function seriesTables(tag, en) {
  const kindName = { accessory: ['饰品', 'Accessories'], weapon: ['武器', 'Weapons'], ammo: ['弹药', 'Ammo'], armor: ['盔甲', 'Armor'], other: ['其他', 'Other'] };
  const list = Object.entries(SERIES).filter(([, v]) => v === tag).map(([k]) => byKey.get(k)).filter(Boolean);
  return Object.keys(kindName).map(kind => {
    const group = list.filter(r => r.kind === kind).sort((a, b) => (a.period ?? 0) - (b.period ?? 0));
    if (!group.length) return null;
    return { id: 'series-' + kind, title: kindName[kind][en ? 1 : 0] + ' (' + group.length + ')',
      headers: [en ? 'Item' : '物品', en ? 'Stage' : '时期', en ? 'Effect (game tooltip)' : '效果（游戏提示摘要）'],
      rows: group.map(r => [name(r, en), r.period ? periods[r.period][en ? 1 : 0] : '—', summary(en ? r.etip : r.ztip, en)]) };
  }).filter(Boolean);
}
export function catalogTables(id, en) {
  if (id === 'series-black-mist') return seriesTables('BlackMist', en);
  if (id === 'series-dorothy') return seriesTables('Dorothy', en);
  if (id === 'accessory-catalog') return tablesFor(['accessory'], en);
  if (id === 'weapon-catalog') return tablesFor(['weapon', 'ammo', 'armor', 'other'], en);
  return [];
}

// 装备分类页之外，装备目录页也按时期分组：物品条目 ID → 时期编号。
export const stageOf = new Map(rows.filter(row => row.period).map(row => [itemId(row.key), row.period]));
export const stageNames = periods;

// ---- 物品详情：属性 / 来源 / 合成配方 / 用于合成（数据来自 gear-itemdata.json，由 tools/gear-catalog/itemdata.py 从源码导出）----
const itemData = JSON.parse(readFileSync(new URL('./gear-itemdata.json', import.meta.url), 'utf8'));
const byKey = new Map(rows.map(row => [row.key, row]));
const keyOfId = new Map(rows.map(row => [itemId(row.key), row.key]));
const allById = new Map(allItems.map(item => [item.id, item]));
const allByKey = new Map([...allById.values()].map(item => [item.key, item]));
const classNames = { melee: ['近战', 'Melee'], ranged: ['远程', 'Ranged'], magic: ['魔法', 'Magic'], summon: ['召唤', 'Summon'] };
const link = (key, zhName, enName, en) => { const id = itemId(key); return linked.has(id) || generated.has(id) ? '[[' + id + ']]' : (en ? enName : zhName); };
function price(raw, en) {
  if (!raw) return null;
  const body = raw.split(':').slice(1).join(':');
  const parts = [...body.matchAll(/(platinum|gold|silver|copper)\s*:\s*(\d+)/g)];
  if (!parts.length) return null;
  const unit = { platinum: ['铂', 'pc'], gold: ['金', 'gc'], silver: ['银', 'sc'], copper: ['铜', 'cc'] };
  return (raw.startsWith('buy') ? (en ? 'Buy ' : '买价 ') : (en ? 'Sells for ' : '卖价 ')) + parts.map(([, u, n]) => n + (en ? ' ' : ' ') + unit[u][en ? 1 : 0]).join(' ');
}
// 同系列饰品的区别：一行一件，只列不是全系列共有的效果。系列成员在 accessory-families.json。
const families = JSON.parse(readFileSync(new URL('./accessory-families.json', import.meta.url), 'utf8'));
const tipLines = (key, en) => (allByKey.get(key)?.[en ? 'etip' : 'ztip'] ?? '').split('\n').map(x => x.trim()).filter(x => x && !/^[「“"]/.test(x));
function compareTables(key, en) {
  return families.filter(([, , keys]) => keys.includes(key)).map(([zhName, enName, keys], i) => {
    const lines = new Map(keys.map(k => [k, tipLines(k, en)]));
    const common = lines.get(key).filter(line => keys.every(k => lines.get(k).includes(line)));
    const own = k => lines.get(k).filter(line => !common.includes(line));
    const stage = k => byKey.get(k)?.period ?? 0, sep = en ? '; ' : '；', a = allByKey;
    const nameOf = k => a.get(k)[en ? 'en' : 'zh'];
    const notes = [];
    if (common.length) notes.push((en ? 'Shared by all: ' : '共同效果：') + common.join(sep));
    for (const k of keys) {
      if (k === key || stage(k) !== stage(key) || !lines.get(k).some(line => !common.includes(line) && lines.get(key).includes(line))) continue;
      const mine = lines.get(key).filter(line => !lines.get(k).includes(line)), other = lines.get(k).filter(line => !lines.get(key).includes(line));
      if (mine.length && other.length) notes.push((en ? 'Compared with ' : '与') + '[[' + itemId(k) + ']]' + (en ? ': ' : '的区别：') + nameOf(key) + (en ? ' – ' : '——') + mine.join(sep) + (en ? '. ' : '。') + nameOf(k) + (en ? ' – ' : '——') + other.join(sep) + (en ? '.' : '。'));
    }
    return { id: 'compare' + (i ? '-' + (i + 1) : ''), title: en ? 'Differences within the line: ' + enName : '同系列区别 · ' + zhName, cls: 'compare-table', notes, current: keys.indexOf(key),
      headers: [en ? 'Accessory' : '饰品', en ? 'Effect' : '效果'],
      rows: keys.map(k => ['[[' + itemId(k) + ']]', own(k).join('\n') || '—']) };
  });
}
export function itemDetailTables(id, en, hasRecipe) {
  const key = keyOfId.get(id) ?? allById.get(id)?.key;
  if (!key || !itemData[key]) return [];
  const row = byKey.get(key) ?? { kind: allById.get(id).kind, tags: [], zh: allById.get(id).zh, en: allById.get(id).en }, d = itemData[key], t = (zh, e) => en ? e : zh, out = [];
  const s = d.stats, stats = [];
  stats.push([t('类型', 'Type'), row.kind === 'accessory' ? t('饰品', 'Accessory') : row.kind === 'weapon' ? t('武器', 'Weapon') : row.kind === 'ammo' ? t('弹药', 'Ammo') : row.kind === 'armor' ? t('盔甲', 'Armor') : t('其他', 'Other')]);
  if (row.kind === 'weapon') stats.push([t('职业', 'Class'), row.variableClass ? t('由拼装的武器决定', 'Determined by the assembled weapons') : row.tags.map(c => classNames[c]?.[en ? 1 : 0] ?? c).join(en ? ' + ' : ' ＋ ')]);
  if (s.damage) stats.push([t('基础伤害', 'Base damage'), s.damage]);
  if (s.useTime) stats.push([t('使用时间', 'Use time'), s.useTime + t(' 帧', ' ticks')]);
  if (s.knockBack) stats.push([t('击退', 'Knockback'), s.knockBack]);
  if (s.crit) stats.push([t('额外暴击率', 'Bonus crit'), s.crit + '%']);
  if (s.mana) stats.push([t('魔力消耗', 'Mana cost'), s.mana]);
  if (s.defense) stats.push([t('防御', 'Defense'), s.defense]);
  if (series[key]) stats.push([t('系列', 'Series'), '[[' + seriesPage[series[key]] + ']]']);
  if (row.period) stats.push([t('获得时期', 'Stage'), stageText(row, en)]);
  if (row.expert) stats.push([t('专家物品', 'Expert item'), t('是', 'Yes')]);
  const p = price(s.price, en); if (p) stats.push([t('售价', 'Value'), p]);
  if (d.ex?.length) stats.push([t('不能同时装备', 'Cannot be equipped with'), d.ex.map(([k, zhN, enN]) => link(k, zhN, enN, en)).join(en ? ', ' : '、')]);
  out.push(...compareTables(key, en));
  out.push({ id: 'stats', title: t('属性', 'Stats'), headers: [t('项目', 'Property'), t('数值', 'Value')], rows: stats });
  if (d.src.length) out.push({ id: 'sources', title: t('来源', 'Obtained from'), headers: [t('来源', 'Source'), t('说明', 'Note')],
    rows: d.src.map(([k, zhN, enN, noteZh, noteEn, page]) => noteZh ? [page && page !== 'item' ? '[[' + page + ']]' : page ? link(k, zhN, enN, en) : en ? enN : zhN, en ? noteEn : noteZh] : [link(k, zhN, enN, en), /Bag|TreasureBag/.test(k) ? t('宝藏袋', 'Treasure bag') : /Shop|Keeper|Bellkeeper|Dorothy/.test(k) ? t('商店或 NPC', 'Shop or NPC') : t('掉落或奖励', 'Drop or reward')]) });
  const recs = d.recipes[en ? 'en' : 'zh'];
  if (recs.length && !hasRecipe) out.push({ id: 'item-recipes', title: t('合成配方', 'Recipes'), headers: [t('材料', 'Ingredients'), t('制作站', 'Crafting station'), t('条件', 'Condition'), ...(recs.some(r => r.n > 1) ? [t('产量', 'Amount')] : [])],
    rows: recs.map(r => [r.ing.map(([k, n, c]) => (k ? link(k, n, n, en) : n) + ' ×' + c).join(en ? ', ' : '、') || '—', r.tile.join(' / ') || t('徒手', 'By hand'), r.cond.join(en ? '; ' : '；') || '—', ...(recs.some(x => x.n > 1) ? [String(r.n ?? 1)] : [])]) });
  if (d.usedIn.length || d.usedOther?.length) out.push({ id: 'used-in', title: t('用于合成', 'Used to craft'), headers: [t('产物', 'Result'), t('时期', 'Stage')],
    rows: d.usedIn.map(k => { const r = byKey.get(k) ?? allById.get(itemId(k)) ?? { zh: k, en: k }; return [link(k, r.zh, r.en, en), r.period ? stageText(r, en) : '—']; }).concat((d.usedOther ?? []).map(([, zhN, enN]) => [en ? enN : zhN, '—'])) });
  return out;
}

// 源码里有、但 wiki 还没有条目的物品（不止装备）：自动生成条目，带源码贴图。
const series = JSON.parse(readFileSync(new URL('./gear-series.json', import.meta.url), 'utf8'));
const seriesPage = { BlackMist: 'series-black-mist', Dorothy: 'series-dorothy' };
const seriesName = { BlackMist: ['黑雾系列', 'Black Mist Series'], Dorothy: ['桃乐丝系列', 'Dorothy Series'] };
export const seriesOf = new Map(Object.entries(series).map(([k, v]) => [itemId(k), v]));
const generated = new Set();
export const generatedPortraits = {};
const cannonAmmo = Object.fromEntries(['ZhenyueSiegeMortar', 'ZhongmoSkyfallSalute'].map(key => [key, cannonAmmoText]));
const itemNotes = {
  RoyalTreasureBag: [['内容物', '打开获得 1 块[[item-royal-flint]]和 1 个未开启的原版史莱姆王宝藏袋。打开内袋才会获得原版奖励和[[item-king-slime-medal]]。'], ['Contents', 'Contains one [[item-royal-flint]] and one unopened vanilla King Slime Treasure Bag. Open the inner bag for the vanilla rewards and the [[item-king-slime-medal]].']],
};
export const generatedArticles = allItems.filter(item => !linked.has(item.id)).map(item => {
  generated.add(item.id);
  if (item.portrait) generatedPortraits[item.id] = item.portrait;
  const tip = text => {
    const plain = (text || '').split('\n').filter(Boolean).join('\n') || '—';
    return moonriseIds.has(item.id) ? plain.replace(/翔空羽|Skybound Feather/g, '[[item-skybound-feather]]') : plain;
  };
  return { id: item.id, category: 'items', group: item.group, title: item.zh, aliases: item.alias, noImage: !item.portrait,
    description: summary(item.ztip || '', false),
    sections: [...(item.usage ? [item.usage[0]] : [['游戏内提示', tip(item.ztip)]]), ...(itemNotes[item.key] ? [itemNotes[item.key][0]] : []), ...(cannonAmmo[item.key] ? [cannonAmmo[item.key][0]] : [])],
    translation: { title: item.en, aliases: item.zh + ' ' + item.alias, description: summary(item.etip || '', true), sections: [...(item.usage ? [item.usage[1]] : [['In-game tooltip', tip(item.etip)]]), ...(itemNotes[item.key] ? [itemNotes[item.key][1]] : []), ...(cannonAmmo[item.key] ? [cannonAmmo[item.key][1]] : [])] } };
});

// 装备目录页：每个时期内再按职业/用途分组。
export const secOf = new Map(rows.map(row => [itemId(row.key), row.sec]));
export const secNames = sections;
export const subOf = new Map(rows.filter(row => row.kind === 'accessory').map(row => [itemId(row.key), [row.sub, subs[row.sub]]]));
export const subOrder = Object.keys(subs);

// 条目开头的概述句，仿泰拉瑞亚 Wiki：“X是一件……，可从……获得。”
const stagePhrase = [null, ['开荒阶段', 'early-game'], ['肉前 Boss 后', 'pre-Hardmode'], ['困难模式', 'early Hardmode'], ['机械首领后', 'post-mechanical boss'],
  ['世纪之花后', 'post-Plantera'], ['四柱与天诞阶段', 'Celestial Pillar stage'], ['月后', 'post-Moon Lord']];
export function itemLead(id, en, title) {
  const key = keyOfId.get(id) ?? allById.get(id)?.key;
  if (!key) return '';
  const base = allById.get(id), row = byKey.get(key) ?? { kind: base?.kind, tags: [] }, d = itemData[key];
  const kindName = { accessory: ['饰品', 'accessory'], weapon: ['武器', 'weapon'], ammo: ['弹药', 'ammunition'], armor: ['盔甲', 'armor piece'] }[row.kind] ?? ['物品', 'item'];
  const cls = row.kind === 'weapon' ? row.tags.map(c => classNames[c]?.[en ? 1 : 0]).filter(Boolean) : [];
  const stage = row.moonriseRank === 4 || row.postGolem ? ['石巨人后', 'post-Golem'] : row.period ? stagePhrase[row.period] : null;
  const expert = row.expert;
  let s;
  if (en) {
    const adj = [stage?.[1], expert ? 'Expert-mode' : '', cls.join('/')].filter(Boolean).join(' ');
    s = title + ' is ' + (/^[aeiou]/i.test(adj || kindName[1]) ? 'an ' : 'a ') + (adj ? adj + ' ' : '') + kindName[1] + '.';
  } else {
    s = title + '是' + (row.kind === 'weapon' || row.kind === 'accessory' || row.kind === 'armor' ? '一件' : '一种') + (stage ? stage[0] + '的' : '') + (expert ? '专家模式' : '') + (cls.length ? cls.join('／') : '') + kindName[0] + '。';
  }
  if (d?.src?.[0]?.[0] === '—') s += en ? ' It cannot be obtained in the current version.' : '当前版本没有获取途径。';
  else if (d?.src?.length) {
    const names = d.src.slice(0, 3).map(([k, zhN, enN, , , page]) => page && page !== 'item' ? '[[' + page + ']]' : link(k, zhN, enN, en));
    s += en ? ' It is obtained from ' + names.join(', ') + '.' : '可从' + names.join('、') + '获得。';
  } else if (d?.recipes?.[en ? 'en' : 'zh']?.length) {
    const tile = d.recipes[en ? 'en' : 'zh'][0].tile.join(en ? ' or ' : '或');
    s += en ? ' It is crafted' + (tile ? ' at ' + tile : ' by hand') + '.' : (tile ? '在' + tile + '合成。' : '可徒手合成。');
  }
  if (SERIES[key]) s += en ? ' It belongs to the [[' + seriesPage[SERIES[key]] + ']].' : '属于[[' + seriesPage[SERIES[key]] + ']]。';
  return s;
}

// 目录页上名字接近、容易混淆的一对饰品，在名字下面写一句区别。
const cardNotes = {
  CerebralSentryRelay: ['对半血以下的敌人伤害更高', 'More damage to enemies below half life'], AmalgamMindRelay: ['对半血以下的敌人伤害更高', 'More damage to enemies below half life'],
  NebulaSentryRelic: ['对半血以下的敌人伤害更高', 'More damage to enemies below half life'], ChitinSentryRelay: ['10 点护甲穿透', '10 armor penetration'],
  AmalgamCarapaceRelay: ['16 点护甲穿透', '16 armor penetration'], StardustSentryRelic: ['22 点护甲穿透', '22 armor penetration'],
  IronScattershotTip: ['只强化子弹', 'Bullets only'], BurstingArrowhead: ['只强化箭', 'Arrows only'],
  HoneythornHilt: ['剑刃伤害更高', 'Higher blade damage'], HoneycellHilt: ['命中后加防御', 'Defense on hit'],
  BriarHilt: ['剑刃伤害更高', 'Higher blade damage'], CrocsteelHilt: ['命中后加防御', 'Defense on hit'],
};
export const cardNote = (id, en) => {
  const key = allById.get(id)?.key, row = byKey.get(key);
  if (row?.moonriseRank === 4 || row?.postGolem) return stageText(row, en);
  return cardNotes[key]?.[en ? 1 : 0] ?? '';
};
