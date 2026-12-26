import { readFile } from 'node:fs/promises';
import { itemId } from './item-articles.mjs';

const {items, materials} = JSON.parse(await readFile(new URL('./moonrise.json', import.meta.url), 'utf8'));
const roles = [
  ['近战', 'Melee', '贴身作战可选炭火剑格。对付高防御目标时，可以换上淬火楔。', 'Try the Cinder Guard at close range or the Tempered Wedge against armored targets.'],
  ['远程', 'Ranged', '习惯拉开距离时，晶砂望远镜在相距至少 20 格时提供额外伤害。', 'The spyglass rewards keeping at least 20 tiles between you and your target.'],
  ['魔法', 'Magic', '回魔瓶适合持续施法。需要频繁喝药时，可用沙漏或星盘利用魔力病。', 'Restore mana with magic hits, or use the hourglass or orrery to boost damage during Mana Sickness.'],
  ['召唤', 'Summoning', '用鞭子指定集火目标，或让哨兵攻击离你至少 15 格的敌人。', 'Mark targets with a whip or let sentries hit enemies at least 15 tiles away from you.'],
  ['生存', 'Survival', '留意减伤上限。经常使用治疗药水时，可选三叶瓶塞。', 'Check damage reduction caps before combining accessories. The stopper adds healing to potions.'],
  ['机动', 'Mobility', '这十件也能放进翔空羽解锁的移动饰品栏。额外栏仍受同一条路线的互斥限制。', 'All ten fit the movement slot unlocked by the Skybound Feather. The same equipment restrictions apply there.'],
  ['专精', 'Specialization', '先看攻击属于单职业还是多职业。朝暮路线还会根据目标剩余生命调整伤害。', 'Check whether your attack uses one class or several. The dawn and dusk accessories also depend on the target’s remaining life.'],
  ['通用', 'General', '根据攻击间隔、暴击率和切换职业的频率选择。', 'Choose according to the time between hits, critical strike chance and how often you switch classes.'],
];
const steps = [
  ['肉山后', 'Hardmode'], ['机械三王后', 'After all three mechanical bosses'],
  ['世纪之花后', 'After Plantera'], ['石巨人后', 'After Golem'], ['单柱后', 'After one Celestial Pillar'],
];
const stations = {
  16: ['铁砧或铅砧', 'Iron Anvil or Lead Anvil'], 114: ['工匠作坊', 'Tinkerer’s Workshop'],
  134: ['秘银砧或山铜砧', 'Mythril Anvil or Orichalcum Anvil'], 412: ['远古操纵机', 'Ancient Manipulator'],
};
const conditions = {
  '困难模式后': 'Enter Hardmode', '击败全部机械三王': 'Defeat all three mechanical bosses',
  '击败世纪之花': 'Defeat Plantera', '已击败石巨人': 'Defeat Golem',
  '已击败日耀柱': 'Defeat the Solar Pillar', '已击败星旋柱': 'Defeat the Vortex Pillar',
  '已击败星云柱': 'Defeat the Nebula Pillar', '已击败星尘柱': 'Defeat the Stardust Pillar',
};
export const guideId = 'moonrise-accessories';
const ref = key => '[[' + itemId(key) + ']]';

export function moonrise(previous, english) {
  const lang = Number(english);
  const t = (zh, en) => english ? en : zh;
  const join = t('、', ', ');
  const known = new Set([...previous.map(a => a.id), ...items.map(q => itemId(q.Name))]);
  const usedIn = new Map();
  const tables = new Map();
  const entries = [];
  const stage = q => steps[q.Rank - 1][lang];
  const ingredient = ({name, stack}) => {
    const label = known.has(itemId(name)) ? ref(name) : materials[name][lang];
    return label + ' × ' + stack;
  };
  for (const q of items) {
    for (const recipe of q.recipes) {
      for (const {name} of recipe.ingredients) {
        const id = itemId(name);
        if (!known.has(id)) continue;
        if (!usedIn.has(id)) usedIn.set(id, new Set());
        usedIn.get(id).add(ref(q.Name));
      }
    }
  }
  const groups = roles.map((role, i) => {
    const group = items.slice(i * 10, i * 10 + 10);
    for (const q of group) {
      const id = itemId(q.Name);
      const exclusive = items.filter(x => x.Line === q.Line && x !== q).map(x => ref(x.Name));
      const notes = [t('不能与', 'Cannot be worn with ') + exclusive.join(join) + t('同时装备。', '.')];
      if (q.movement) notes.push(t('可放入翔空羽解锁的移动饰品栏。', 'Fits the movement slot unlocked by the Skybound Feather.'));
      const sections = [[t('装备限制', 'Equipment restrictions'), notes.join('\n')]];
      if (usedIn.has(id)) sections.push([t('可用于合成', 'Used to craft'), [...usedIn.get(id)].join(join)]);
      entries.push({
        id, category: 'items', group: '饰品与坐骑', title: t(q.title, q.english),
        aliases: q.Name + ' ' + t(q.english, q.title), description: t(q.tip, q.enTip),
        facts: [[t('类型', 'Type'), role[lang] + t('饰品', ' accessory')], [t('进度', 'Progression'), stage(q)],
          [t('配装', 'Guide'), '[[' + guideId + ']]']], sections,
      });
      tables.set(id, [{
        id: 'recipes', title: t('合成配方', 'Crafting recipes'),
        headers: t(['材料与数量','制作站','额外世界条件'], ['Ingredients','Crafting station','Additional world conditions']),
        rows: q.recipes.map(r => [
          r.ingredients.map(ingredient).join(join),
          r.station.map(id => stations[id][lang]).join(join),
          r.conditions.map(c => english ? conditions[c] : c).join(join) || t('无', 'None'),
        ]),
      }]);
    }
    return [role[lang], role[lang + 2], group.map(q => itemId(q.Name))];
  });
  for (const a of previous) {
    if (usedIn.has(a.id)) tables.set(a.id, [{
      id: 'moonrise-crafts', title: t('月前饰品合成用途', 'Pre-Moon Lord crafting'),
      headers: t(['产物', '配装'], ['Result', 'Guide']),
      rows: [...usedIn.get(a.id)].map(link => [link, '[[' + guideId + ']]']),
    }]);
  }
  entries.push({
    id: guideId, category: 'guides', title: t('月前饰品图鉴', 'Pre-Moon Lord accessories'),
    aliases: t('月亮领主 配装 Pre-Moon Lord accessories', '月前饰品图鉴 Moon Lord loadouts'),
    description: t('按用途查找 80 件饰品和 88 条配方。35 条路线中，每条最多同时佩戴一件。单柱阶段只需对应的柱材料，无需集齐四种碎片。',
      'Browse 80 accessories and 88 recipes across 35 lines. Equip at most one item from each line. Each pillar recipe uses fragments from just one pillar.'),
    sections: groups,
  });
  return {entries, tables};
}
