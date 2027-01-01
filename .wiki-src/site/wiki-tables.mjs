import { tidemoonArticle, tidemoonTables } from './tidemoon-core.mjs';

const watcher = 'mysterious-watcher';
const bag = 'item-watcher-treasure-bag';

function bilingual(id, category, group, zh, en) {
  const [title, description, facts, sections] = zh;
  const [englishTitle, englishDescription, englishFacts, englishSections] = en;
  return { id, category, group, title, description, facts, sections, aliases: englishTitle,
    translation: { title: englishTitle, description: englishDescription, facts: englishFacts, sections: englishSections } };
}

export const watcherArticles = [
  tidemoonArticle,
  bilingual(watcher, 'bosses', '模组首领与重制战',
    ['第 6 号使徒 · 神秘观察者', '神秘观察者是开荒首领，合照的结果决定它进入狂欢形态还是暴怒形态。',
      [['类型', '首领'], ['防御', '2']],
      [['召唤', '地表昼夜均可使用可重复使用的[[item-watcher-beacon]]。附近需要有开阔的可见空位，无前置首领要求。'],
       ['形态', '开战时为普通形态。合照成功计一层快乐，失败计一层愤怒，两种层数互不抵消。快乐先到两层，它会永久变为狂欢形态；愤怒先到两层，则永久变为暴怒形态。'],
       ['暴怒形态的伤害', '暴怒形态中所有攻击的伤害为普通形态的 3 倍。五种招式轮流使用，每完成一轮，蓄力变快。'],
       ['拍照', '拍照只记录位置，不造成伤害。米色的四角标记表示已记录，标记由黄变红表示有东西正飞向该处。猫的身体没有接触伤害，它的导弹也不会击中它自己。'],
       ['钱币与药水', '普通难度由首领结算钱币；专家和大师从宝藏袋领取钱币。小治疗药水按原版首领规则处理。']]],
    ['Envoy #6 · The Mysterious Watcher', 'The Mysterious Watcher is an early-game boss. How its group photos turn out decides whether it enters its party form or its rage form.',
      [['Type', 'Boss'], ['Defense', '2']],
      [['Summoning', 'Use the reusable [[item-watcher-beacon]] on the Surface at any time. A nearby visible open space is required. No prior boss defeat is required.'],
       ['Forms', 'The fight begins in its normal form. A successful group photo counts as one joy and a failed one as one anger. The two do not cancel each other. At two joys it changes into its party form for good. At two angers it changes into its rage form for good.'],
       ['Damage in rage form', 'All attacks deal three times as much damage in rage form. It goes through five attacks in turn and winds up faster after every full cycle.'],
       ['Photos', 'Taking a photo only records a position and deals no damage. Cream corner marks show a recorded position. Marks turning from yellow to red mean something is flying there. The cat deals no contact damage, and its missiles never hit itself.'],
       ['Coins and potions', 'The boss drops coins in Classic. In Expert and Master, coins come from the treasure bag. Lesser Healing Potions follow the vanilla boss drop rules.']]]),
  bilingual('item-watcher-beacon', 'items', '召唤与探索',
    ['观察者的相机', '在地表举起相机，召唤[[mysterious-watcher]]。', [['类型', '首领召唤物'], ['消耗品', '否']], []],
    ["Watcher's Camera", 'Hold up the camera on the Surface to summon the [[mysterious-watcher]].', [['Type', 'Boss summon'], ['Consumable', 'No']], []]),
  bilingual(bag, 'items', '宝藏袋与纪念品',
    ['神秘观察者宝藏袋', '在专家或大师击败[[mysterious-watcher]]后，合格参战者各获得一袋。', [['类型', '宝藏袋']], []],
    ['Mysterious Watcher Treasure Bag', 'Each eligible player gets a bag after defeating the [[mysterious-watcher]] in Expert or Master.', [['Type', 'Treasure bag']], []]),
  bilingual('item-rainbow-cat-mini', 'items', '武器与弹药',
    ['彩虹猫之刃 Mini', '左键挥剑并放出会反弹两次的彩虹小猫。右键哈气，凶退前方敌人。',
      [['类型', '武器'], ['基础伤害', '14'], ['职业', '近战 / 远程'], ['使用间隔', '24 tick']],
      [['获取方式', '普通难度由[[mysterious-watcher]]直接掉落。专家和大师从[[item-watcher-treasure-bag]]开出。']]],
    ['Rainbow Catblade Mini', 'Left-click to swing and launch a rainbow kitten that bounces twice. Right-click to hiss and drive back enemies in front.',
      [['Type', 'Weapon'], ['Base damage', '14'], ['Damage classes', 'Melee / Ranged'], ['Use time', '24 ticks']],
      [['Obtaining', 'Drops from the [[mysterious-watcher]] in Classic or from the [[item-watcher-treasure-bag]] in Expert and Master.']]]),
  bilingual('item-camera-d', 'items', '武器与弹药',
    ['编号为D的照相机', '拍摄会锁定取景框内 40 格内、视线可及的敌人。', [['基础伤害', '12'], ['职业', '远程']],
      [['用途', '按住左键对着敌人连拍，最多拍五张。框里看得见的敌人都会被锁定，每拍一张就朝它们发一枚猫爪导弹；之前拍过的敌人还会多吃几发“回放”。拍够两张以上会进入一小段冷却。'],
       ['获取方式', '从[[item-watcher-treasure-bag]]固定获得。']]],
    ['Camera No. D', 'Photographs lock onto visible enemies within the frame and 40 tiles of the player.', [['Base damage', '12'], ['Damage class', 'Ranged']],
      [['Usage', 'Hold left-click to snap up to five photos. Every visible enemy in the frame gets locked, and each photo sends a paw-shaped rocket at it; previously photographed enemies take extra replay rockets. After two or more photos the camera needs a short cooldown.'],
       ['Obtaining', 'Guaranteed from the [[item-watcher-treasure-bag]].']]]),
  bilingual('item-unruly-cowlick', 'items', '更多游戏物品',
    ['无羁呆毛', '用于制作瓶中云或月亮钩爪。', [['类型', '制作材料']], [['获取方式', '从[[mysterious-watcher]]或[[item-watcher-treasure-bag]]取得 3–5 件。']]],
    ['Unruly Cowlick', 'Crafting material for a Cloud in a Bottle or a Lunar Hook.', [['Type', 'Crafting material']], [['Obtaining', 'Obtain 3–5 from the [[mysterious-watcher]] or the [[item-watcher-treasure-bag]].']]]),
  bilingual('item-watcher-medal', 'items', '宝藏袋与纪念品',
    ['神秘观察者奖章', '可挂在背景墙上展示。', [], [['获取方式', '从[[item-watcher-treasure-bag]]固定获得。']]],
    ['Mysterious Watcher Medal', 'Can be displayed on a background wall.', [], [['Obtaining', 'Guaranteed from the [[item-watcher-treasure-bag]].']]]),
  bilingual('item-watcher-trophy', 'items', '宝藏袋与纪念品',
    ['神秘观察者奖杯', '可摆放在地面的神秘观察者金像。', [], [['获取方式', '大师难度击败[[mysterious-watcher]]时直接掉落。']]],
    ['Mysterious Watcher Trophy', 'A gilded figure of the Mysterious Watcher that can be placed on the ground.', [], [['Obtaining', 'Drops directly from the [[mysterious-watcher]] in Master Mode.']]]),
  bilingual('multi-class-damage', 'guides', undefined,
    ['多职业伤害', '自 1.5.213 起，武器实际参与的每个职业各计算一次通用百分比加伤。', [],
      [['伤害计算', '每个职业分别计算 1＋通用加伤＋该职业专属百分比，再将各项相乘。仅有 +15% 通用伤害时，双职业的倍率为 1.3225。相同职业通过刻印和饰品重复取得时只计算一次。'],
       ['常驻武器与提示', '持续存在的仆从、哨兵及派生攻击同样遵循这条规则。[[item-screech-cannon]]等武器部署后保留原来的刻印。伤害提示把原生主职业列在首位。']]],
    ['Multi-class damage', 'Since 1.5.213, generic percentage damage applies once for each distinct class a weapon uses.', [],
      [['Calculation', 'For each class, calculate 1 plus generic percentage damage plus its class-specific percentage bonus. Multiply the factors together. With only +15% generic damage, a two-class weapon gets a 1.3225 multiplier. A class granted by both an inscription and an accessory only counts once.'],
       ['Persistent weapons and tooltips', 'The rule also applies to ongoing minions, sentries and their attacks. Weapons such as the [[item-screech-cannon]] keep their inscription after deployment. Tooltips list the native primary class first.']]]),
];

const recipes = {
  'item-watcher-beacon': [['铁锭或铅锭 ×5', '徒手', '1 件'], ['5 Iron or Lead Bars', 'By hand', '1']],
  'item-screech-cannon': [['大炮 ×3、暗影之魂 ×20、[[item-black-mist-essence]] ×30、鸟 ×1、猫头鹰 ×1', '秘银砧或山铜砧', '1 件'], ['3 Cannons, 20 Souls of Night, 30 [[item-black-mist-essence]], 1 Bird, 1 Owl', 'Mythril or Orichalcum Anvil', '1']],
  'item-summer-eulogy-summon': [['丛林玫瑰 ×1、灵气 ×10、甲虫外壳 ×3、光明之魂 ×5', '水晶球', '1 件'], ['1 Jungle Rose, 10 Ectoplasm, 3 Beetle Husks, 5 Souls of Light', 'Crystal Ball', '1']],
  'item-endless-cannonball-box': [['[[item-cannonball]] ×600', '铁砧/铅砧', '1'], ['600 [[item-cannonball]]', 'Iron or Lead Anvil', '1']],
  'item-surge-cannonball': [['[[item-cannonball]] ×100、[[item-surge-particle]] ×1,200', '秘银砧或山铜砧', '100', '击败机械三王'], ['100 [[item-cannonball]], 1,200 [[item-surge-particle]]', 'Mythril or Orichalcum Anvil', '100', 'Defeat all three mechanical bosses']],
  'item-endless-surge-cannonball': [['[[item-surge-cannonball]] ×600、[[item-surge-particle]] ×1,200', '水晶球', '1', '击败机械三王'], ['600 [[item-surge-cannonball]], 1,200 [[item-surge-particle]]', 'Crystal Ball', '1', 'Defeat all three mechanical bosses']],
  'item-sakura-cannonball': [['[[item-cannonball]] ×100、[[item-spectral-petal]] ×3、[[item-sakura-fragment]] ×5、[[item-cherry-blossom-gem]] ×1', '铁砧或铅砧', '100'], ['100 [[item-cannonball]], 3 [[item-spectral-petal]], 5 [[item-sakura-fragment]], 1 [[item-cherry-blossom-gem]]', 'Iron or Lead Anvil', '100']],
  'item-endless-sakura-cannonball-box': [['[[item-sakura-cannonball]] ×600', '水晶球', '1'], ['600 [[item-sakura-cannonball]]', 'Crystal Ball', '1']],
  'item-surge-sakura-cannonball': [['[[item-sakura-cannonball]] ×100、[[item-surge-particle]] ×1,200', '秘银砧或山铜砧', '100', '击败机械三王'], ['100 [[item-sakura-cannonball]], 1,200 [[item-surge-particle]]', 'Mythril or Orichalcum Anvil', '100', 'Defeat all three mechanical bosses']],
  'item-endless-surge-sakura-cannonball-box': [['[[item-surge-sakura-cannonball]] ×600、[[item-surge-particle]] ×1,200', '水晶球', '1', '击败机械三王'], ['600 [[item-surge-sakura-cannonball]], 1,200 [[item-surge-particle]]', 'Crystal Ball', '1', 'Defeat all three mechanical bosses']],
};

const watcherLoot = [
  ['[[item-rainbow-cat-mini]]', '1'], ['[[item-unruly-cowlick]]', '3–5'],
  [['坠落之星', 'Fallen Star'], '1–2'], [['凝胶', 'Gel'], '10–16'],
];

export function articleTables(id, english) {
  const t = (zh, en) => english ? en : zh;
  const tables = tidemoonTables(id, english);
  const recipe = recipes[id]?.[english ? 1 : 0];
  if (recipe) tables.push({
    id: 'recipes', title: t('合成配方', 'Recipes'),
    headers: [t('材料', 'Ingredients'), t('制作站', 'Crafting station'), t('产量', 'Yield'),
      ...(recipe.length === 4 ? [t('条件', 'Condition')] : [])],
    rows: [recipe],
  });
  const classic = t('普通 · 直接掉落', 'Classic · Direct drop');
  const harder = t('专家或大师 · 每位合格参战者', 'Expert or Master · Per eligible player');
  const master = t('大师 · 直接掉落', 'Master · Direct drop');
  const loot = {
    [watcher]: [...watcherLoot.map(([name, count]) => [name, count, classic]),
      ['[[item-watcher-treasure-bag]]', '1', harder], ['[[item-watcher-trophy]]', '1', master]],
    [bag]: [...watcherLoot, ['[[item-camera-d]]', '1'], ['[[item-watcher-medal]]', '1']],
    summer: [
      ['[[item-token-of-grief]]', '1', classic], ['[[item-summer-memorial-petal]]', '10–14', classic],
      ['[[item-summer-petal-brooch]]', '1', t('普通 · 个人掉落', 'Classic · Instanced drop')],
      ['[[item-summer-treasure-bag]]', '1', harder], ['[[item-summer-trophy]]', '1', master],
    ],
    'item-summer-treasure-bag': [
      ['[[item-heartbreak]]', '1'], ['[[item-token-of-grief]]', '1'], ['[[item-summer-petal-brooch]]', '1'],
      ['[[item-self]]', '1'], ['[[item-summer-memorial-petal]]', '10–14'], ['[[item-summer-medal]]', '1'],
    ],
  }[id];
  if (loot) {
    const boss = loot[0].length === 3;
    tables.push({
      id: 'loot', title: boss ? t('掉落', 'Drops') : t('开袋内容', 'Bag contents'),
      headers: [t('物品', 'Item'), t('数量', 'Quantity'), t('几率', 'Rate'), ...(boss ? [t('获取条件', 'Condition')] : [])],
      rows: loot.map(([name, count, condition]) => [Array.isArray(name) ? t(...name) : name, count, '100%', ...(boss ? [condition] : [])]),
    });
  }
  return tables;
}

