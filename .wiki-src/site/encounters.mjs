function encounter(id, title, aliases, group, entry, rewards, extra = []) {
  return {
    id, title, aliases, group, category: 'minibosses', description: entry,
    sections: [['出现条件', entry], ...extra, ['模组奖励', rewards]],
  };
}

const storyBosses = [
  encounter('fog-mother', '雾之母', '万影的宿主 Fog Mother', '模组事件首领',
    '在[[fog-tide]]封印三处雾源后，从最后一处封印点上方登场。',
    '各难度掉落暗影鳞片 ×18、金币 ×4、[[item-fogthread-sickle]]与[[item-sealed-mist-charm]]。专家和大师可从[[item-fog-mother-victory-bag]]开出[[item-fog-mother-veil]]和奖章。',
    [['战斗', '一侧爪边收拢紫白短光后会朝玩家发射扇形雾弹。双爪向胸前收拢则准备召出雾影。']]),
  encounter('containment-director', '收容主管', '最后一道收容锁 Containment Director', '模组事件首领',
    '在[[containment]]累计击杀或活捉 24 只样本，或警报持续至 180 秒时出现。',
    '掉落神圣锭 ×12，每次活捉额外增加 1 枚，最多额外 16 枚。击败双子魔眼后才会掉视域之魂，基础 10 个，活捉最多额外 12 个。另掉落[[item-containment-scattergun]]与[[item-director-insignia]]。专家和大师可从[[item-containment-director-victory-bag]]开出[[item-director-keycard]]和奖章。',
    [['战斗', '主管会连续发射硬光碎片，在玩家脚下部署收容锁，再尝试补充失败样本。半血后留意会在途中分裂的红色碎片。']]),
  encounter('parade-chief', '百鬼之首', '引百鬼渡夜的九尾 Parade Chief', '模组事件首领',
    '攻击[[night-parade]]的神轿或队伍成员后，首领从神轿登场。和平通行或献星可避开战斗。',
    '各难度掉落灵气 ×15、金币 ×12、[[item-foxfire-bell]]与[[item-night-parade-knot]]。专家和大师可从[[item-parade-chief-victory-bag]]开出[[item-many-lives]]和奖章。'),
];

const vanillaMinibosses = [
  ['dark-mage', '黑暗魔法师', 'Dark Mage', '撒旦军队', '撒旦军队第一阶和第三阶中出现。', 'dark-mage', '固定开出[[item-undead-drill-book]]和奖章。'],
  ['ogre', '食人魔', 'Ogre', '撒旦军队', '撒旦军队第二阶和第三阶中出现。', 'ogre', '固定开出[[item-mudwall-spurs]]和奖章。'],
  ['betsy', '双足翼龙', 'Betsy', '撒旦军队', '撒旦军队第三阶的首领。', null, '专家和大师的原版宝藏袋增加一枚双足翼龙奖章。'],
  ['flying-dutchman', '荷兰飞盗船', '荷兰飞人号 Flying Dutchman', '入侵事件', '海盗入侵中的飞船。', 'flying-dutchman', '固定开出[[item-human-cannon]]和奖章。'],
  ['martian-saucer', '火星飞碟', 'Martian Saucer', '入侵事件', '火星暴乱中的飞碟。核心结算时发放宝藏袋。', 'martian-saucer', '固定开出[[item-martian-gravity-spool]]和奖章。'],
  ['mourning-wood', '哀木', 'Mourning Wood', '南瓜月', '南瓜月中出现。', 'mourning-wood', '固定有奖章，另有 1/3 概率开出[[item-dracula-terminator]]。'],
  ['pumpking', '南瓜王', 'Pumpking', '南瓜月', '南瓜月中出现。', 'pumpking', '固定开出[[item-harvest-understudy-mask]]和奖章。'],
  ['everscream', '常绿尖叫怪', 'Everscream', '霜月', '霜月中出现。', 'everscream', '固定开出[[item-living-root-harness]]和奖章。'],
  ['santa-tank', '圣诞坦克', 'Santa-NK1 Santa Tank', '霜月', '霜月中出现。', 'santa-nk1', '固定开出[[item-santa-mega-tank6767]]和奖章。'],
  ['ice-queen', '冰雪女王', 'Ice Queen', '霜月', '霜月中出现。', 'ice-queen', '含对应胜利奖章。'],
].map(([id, title, aliases, group, entry, bag, rewards]) =>
  encounter(id, title, aliases, group, entry, bag ? '专家和大师的[[item-' + bag + '-victory-bag]]' + rewards : rewards));

const baseBosses = [
  ['king-slime', '史莱姆王', 'King Slime', '可用史莱姆王冠召唤。'],
  ['eye-of-cthulhu', '始源之子嗣', '克苏鲁之眼 Eye of Cthulhu The Firstborn 寻月之眼', '夜间使用可疑眼球。击败后可合成[[item-oculus-starwell-ring]]。'],
  ['eater-of-worlds', '世界吞噬怪', '世界吞噬者 Eater of Worlds', '在腐化之地使用蠕虫诱饵，或打破第三颗暗影珠。胜利后可合成[[item-cinder-flame-regulator]]。'],
  ['brain-of-cthulhu', '克苏鲁之脑', 'Brain of Cthulhu', '在猩红之地使用血腥脊椎，或打破第三颗猩红之心。胜利后可合成[[item-cinder-flame-regulator]]。'],
  ['queen-bee', '蜂王', 'Queen Bee', '在地下丛林打破幼虫，或在丛林使用憎恶之蜂。胜利后可合成[[item-amber-lash-clasp]]。'],
  ['skeletron', '骷髅王', 'Skeletron', '夜间找地牢入口的老人触发挑战。胜利后可合成[[item-bone-edgeguard]]、[[item-dungeon-breaker]]与[[item-echo-chime]]。'],
  ['deerclops', '独眼巨鹿', 'Deerclops', '可在雪原使用鹿华召唤。'],
  ['wall-of-flesh', '血肉墙', '肉山 Wall of Flesh', '向导存活时，在地狱将向导巫毒娃娃投入熔岩。首胜开启困难模式。'],
  ['queen-slime', '史莱姆皇后', 'Queen Slime', '在神圣之地使用明胶水晶。'],
  ['plantera', '世纪之花', 'Plantera', '机械三王全部击败后，在地下丛林寻找并打破世纪之花花苞。胜利后可合成[[item-returning-vow-lantern]]。'],
  ['golem', '石巨人', 'Golem', '击败世纪之花后，到丛林神庙用丛林蜥蜴电池激活祭坛。'],
  ['duke-fishron', '猪龙鱼公爵', 'Duke Fishron', '用松露虫作饵在海洋钓鱼。本模组保留召唤时使用的松露虫。'],
  ['empress-of-light', '光之女皇', 'Empress of Light', '世纪之花后，在神圣之地找到并击杀七彩草蛉。'],
  ['moon-lord', '月亮领主', 'Moon Lord', '摧毁四座天界柱后出现。胜利后可以制作[[item-moonwatch-lantern]]。'],
].map(([id, title, aliases, entry]) => ({
  id, title, aliases, category: 'bosses', group: '原版首领 · 模组奖励',
  description: '原版首领，对应宝藏袋包含模组胜利奖章。',
  sections: [['如何挑战', entry], ['模组奖励', '专家和大师的原版宝藏袋额外开出一枚对应胜利奖章。']],
}));

const pillars = [
  ['solar', '日耀柱', 'Solar Pillar'], ['vortex', '星旋柱', 'Vortex Pillar'],
  ['nebula', '星云柱', 'Nebula Pillar'], ['stardust', '星尘柱', 'Stardust Pillar'],
].map(([id, title, aliases]) => ({
  id: id + '-pillar', title, aliases, category: 'minibosses', group: '天界事件',
  description: '四座天界柱之一。当前模组为每座柱加入专属材料与难度奖励。',
  sections: [
    ['出现条件', '击败[[lunatic-cultist]]后开启天界事件。击杀对应区域的敌怪，解除护盾后可攻击柱体。'],
    ['模组奖励', '各难度掉落 4–6 个该柱的专属材料，可在远古操纵机按 1:3 换成对应天界碎片。专家和大师还可开启[[item-' + id + '-pillar-victory-bag]]。四柱在同一世界均被击败后会开放四条职业饰品的终阶配方。'],
  ],
}));

export const encounters = [
  ...storyBosses, ...vanillaMinibosses, ...pillars,
  encounter('stitched-colossus', '缝合巨像', 'Stitched Colossus 融合实验室', '地堡与实验室',
    '在融合实验室周边稀有生成。', '在融合实验室怪物线上收集组织样本等材料。',
    [['战斗', '可以先拆掉外露的部件，封住巨像相应的招式。拆下的部件会变成可独立追击的小怪。']]),
  encounter('blast-door-warden', '防爆门卫兵', 'Blast Door Warden 末日地堡', '地堡与实验室',
    '末日地堡首层接通防卫供电后，可在主井附近遇到；三个机械首领都击败后也会出现在指挥中心。',
    '地堡生成的卫兵必掉 3–5 件该区域对应的材料。指挥中心的卫兵掉落[[item-bunker-hardlight-core]]。'),
  {
    id: 'lunatic-cultist', title: '拜月教邪教徒', aliases: 'Lunatic Cultist', category: 'bosses', group: '原版首领 · 模组奖励',
    description: '在地牢入口挑战，胜利解锁天界事件和神社天诞祭坛。',
    sections: [['如何挑战', '击败石巨人后，到地牢入口击败邪教徒信众。'], ['模组奖励', '专家和大师可从[[item-lunatic-cultist-victory-bag]]固定开出[[item-backread-scripture]]和奖章。随后可前往[[shrine]]挑战[[heavenborn]]。']],
  },
  {
    id: 'mechdusa', title: '机械美杜莎', aliases: 'Mechdusa 奥库瑞姆剃刀', category: 'bosses', group: '特殊世界',
    description: '特殊种子的三台机械首领组合战。',
    sections: [['如何挑战', '在「get fixed boi」天顶世界使用奥库瑞姆剃刀。组合战沿用原版行为。'], ['模组奖励', '专家和大师可从[[item-mechdusa-victory-bag]]固定开出[[item-trifold-ballistic-hinge]]和奖章。']],
  },
  ...baseBosses,
];
