// The catalog's period is the earliest normal acquisition route. Check the base
// ammunition, crafting station and event drops as well as the recipe condition.
const byPeriod = {
  1: [
    'WolfHeadMaul', 'FrostwoolMaul', 'HourglassSaber', // Work Bench or pre-Hardmode surface drops
    'ShrineFoldingFan', 'KaguraBell', 'SakuraCannonball', // Shrine shop, chest and Cherrybound Soul
  ],
  2: [
    'MaidenEggCannon', 'WaywardStarlock', // Tar Digger materials, ordinary anvil
    'UndeadDrillBook', // Dark Mage bags drop in both tiers 1 and 3
    'TidemoonCore', // Dragon Princess after Skeletron, then Power Resonance
  ],
  3: ['EndlessSakuraCannonballBox', 'MoonwebShuttle', 'FoxfireBell'], // Crystal Ball, Hardmode night parade
  4: [
    'ReboundLauncher', 'RefractionCarbine', // Soul of Might, Containment after one mech
    'PressureFlamer', 'GreatChasmMaul', 'DragonsBreathSunset', 'SurgeChlorophyteBullet', // Chlorophyte
  ],
  5: [
    'TidemoonBow', 'TidemoonExpandingSword', // Royal Guard insignia after Plantera
    'EndlessStakeBag', 'SurgeNanoBullet', 'SurgeVenomBullet', 'SurgeVenomArrow',
  ],
  7: ['SurgeMoonlordArrow'], // The Luminite Arrow is later than the Surge Particle recipe gate.
};

const extra = {
  TidemoonCore: { kind: 'weapon', sec: 'multi', sub: 'mw-modular', variableClass: true,
    ztip: '击败巨龙公主后，在力量共鸣中拼装三把单职业武器。核心决定主职业，弹头与骨架影响第二职业。',
    etip: 'After defeating the Dragon Princess, assemble three single-class weapons in Power Resonance. The core determines the primary class. The payload and frame affect the second class.' },
  EndlessStakeBag: { kind: 'ammo', sec: 'ammo', sub: 'ammo-stake' },
};

export const extraWeaponSubs = {
  'mw-modular': ['多职业 · 武器拼装', 'Multi-class · Weapon assembly', '', ''],
  'ammo-stake': ['弹药 · 尖桩', 'Ammo · Stakes', '', ''],
};

export function applyWeaponPeriods(rows, items) {
  const byKey = new Map(rows.map(row => [row.key, row]));
  // Both items already have articles. Their runtime classifications miss the
  // modular weapon and mistake the reusable stake bag for a treasure bag.
  for (const [key, spec] of Object.entries(extra)) {
    let row = byKey.get(key);
    if (!row) {
      const { zh, en, ztip, etip } = items.find(item => item.key === key);
      row = { key, zh, en, ztip, etip, expert: false, tags: [] };
      rows.push(row);
      byKey.set(key, row);
    }
    Object.assign(row, spec);
  }
  for (const [period, keys] of Object.entries(byPeriod)) {
    for (const key of keys) {
      if (!byKey.has(key)) throw new Error('Missing weapon or ammunition in the catalog: ' + key);
      byKey.get(key).period = Number(period);
    }
  }
  // The post-Plantera bucket also contains equipment made from Golem's Beetle Husks.
  for (const key of ['ScreechCannon', 'RagingDragonKing', 'ManaAddledDragonQueen']) {
    Object.assign(byKey.get(key), { period: 5, postGolem: true });
  }
}

// Keep the same anchors and stage order on both language versions and both lists.
export function weaponDirectory({ entries, stageOf, stageNames, secOf, secNames, en, directory, typeLink }) {
  const t = (zh, english) => en ? english : zh;
  const stages = stageNames.slice(1).map((label, i) => ({
    id: 'weapons-stage-' + (i + 1), label: label[en ? 1 : 0], group: entries.filter(e => stageOf.get(e.id) === i + 1),
  }));
  const incomplete = entries.filter(e => !stageNames[stageOf.get(e.id)] || !secNames[secOf.get(e.id)]);
  if (incomplete.length) throw new Error('Missing stage or class: ' + incomplete.map(e => e.id).join(', '));
  const nav = '<nav id="weapon-stages" aria-label="' + t('按获取时期查武器与弹药', 'Weapons and ammo by stage') +
    '"><ul class="group-links">' + stages.map(({ id, label, group }) =>
      '<li><a href="#' + id + '">' + label + ' <span>' + group.length + '</span></a></li>').join('') +
    '<li><a href="' + typeLink + '">' + t('按职业与种类查阅', 'Browse by class and type') + '</a></li></ul></nav>';
  return nav + stages.map(({ id, label, group }, i) => {
    const classes = Object.keys(secNames).map(sec => {
      const list = group.filter(entry => secOf.get(entry.id) === sec);
      if (!list.length) return '';
      return '<h4 class="sec-head">' + secNames[sec][en ? 1 : 0] + ' <span>' + list.length + '</span></h4>' + directory(list);
    }).join('');
    const previous = stages.slice(0, i).reverse().find(stage => stage.group.length);
    const earlier = previous ? ' <a href="#' + previous.id + '">' + t('查看上一阶段的装备', 'See the previous stage') + '</a>' : '';
    return '<h3 class="stage-head" id="' + id + '">' + label + ' <span>' + group.length + '</span></h3>' +
      (classes || '<p>' + t('这个时期没有新解锁的武器或弹药。', 'No new weapons or ammo unlock at this stage.') + earlier + '</p>') +
      '<a class="back-link" href="#weapon-stages">' + t('↑ 返回时期目录', '↑ Back to stages') + '</a>';
  }).join('');
}
