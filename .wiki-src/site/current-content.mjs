import { readFileSync } from 'node:fs';
const cannon = JSON.parse(readFileSync(new URL('./gear-itemdata.json', import.meta.url), 'utf8')).ScreechCannon.stats;
const balance = JSON.parse(readFileSync(new URL('./boss-balance.json', import.meta.url), 'utf8'));
const partNames = {
  4: 'The Firstborn',
  13: 'Head', 14: 'Body segment', 15: 'Tail', 35: 'Head', 36: 'Hand',
  113: 'Wall', 114: 'Eye', 125: 'Red lens', 126: 'Green lens',
  245: 'Body', 246: 'Head', 249: 'Detached head', 247: 'Left fist', 248: 'Right fist',
  398: 'Core', 396: 'Head', 397: 'Each hand', 564: 'Tier 1', 565: 'Tier 3',
  576: 'Tier 2', 577: 'Tier 3', 491: 'Ship', 492: 'Cannon',
  392: 'Saucer', 395: 'Core', 393: 'Turret', 394: 'Cannon'
};
export function currentArticle(entry, english) {
  entry = { ...entry, sections: [...entry.sections] };
  if (entry.id === 'getting-started') {
    entry.sections.push(english ?
      ['First boss', 'Craft a [[item-watcher-beacon]] by hand with 5 Iron or Lead Bars. Use it on the Surface to challenge the [[mysterious-watcher]]. No other boss defeat is required.'] :
      ['开荒首领', '用铁锭或铅锭 ×5 徒手制作[[item-watcher-beacon]]，在地表使用即可挑战[[mysterious-watcher]]。无前置首领要求。']);
  }
  if (entry.id === 'mist-general') {
    entry.title = entry.title.replace('#6', '#7').replace('第 6 号', '第 7 号');
  }
  if (['item-voice-envoy-summon','item-leviathan-signal'].includes(entry.id)) {
    entry.status = '暂停开放';
    entry.description = english ? 'Crafting and summoning are disabled during the boss rework.' : '首领重做期间无法合成或召唤。';
    entry.sections = entry.sections.filter(([title]) => !['游戏内提示', 'In-game tooltip'].includes(title));
  }
  if (entry.id === 'item-screech-cannon') {
    entry.description = english ? 'A sentry weapon that deploys up to two mobile cannons.' : '可部署最多两台移动炮台的哨兵武器。';
    entry.facts = english ? [['Type', 'Sentry weapon'], ['Base damage', cannon.damage], ['Damage classes', 'Ranged / Summon'], ['Knockback', cannon.knockBack]] :
      [['类型', '哨兵武器'], ['基础伤害', cannon.damage], ['职业', '远程 / 召唤'], ['击退', cannon.knockBack]];
    entry.sections = entry.sections.filter(([title]) => !['游戏内提示', 'In-game tooltip'].includes(title));
  }
  if (['item-swampdile-tear', 'item-chimeric-ascendant', 'item-the-final-chimera', 'item-surging-chimera'].includes(entry.id)) {
    entry.sections.unshift(english ?
      ['Player size', 'The player’s sprite and hitbox keep their usual size throughout the charge. Newly fired eligible projectiles still gain up to 50% in size.'] :
      ['玩家体型', '蓄力期间，玩家外观与受击范围维持原尺寸。蓄满后，符合条件的新发射攻击射弹仍扩大 50%。']);
  }
  if (entry.id === 'summer') {
    entry.status = undefined;
    entry.description = english ? 'Summer and her reflection share a health bar in the Mirror Hall.' : '夏与倒影在镜厅上下交战，共用一条生命。';
    entry.facts = english ? [['Single-player life', 'Classic 85,000 / Expert 115,000 / Master 133,000'], ['Progression', 'After Golem, before the Celestial Pillars']] : [['单人生命', '普通 85,000／专家 115,000／大师 133,000'], ['建议进度', '石巨人后、四柱前']];
    entry.sections = english ? [
      ['Summoning', 'Craft the reusable [[item-summer-eulogy-summon]] at a Crystal Ball with 1 Jungle Rose, 10 Ectoplasm, 3 Beetle Husks and 5 Souls of Light. The encounter is currently enabled.'],
      ['Moving between reflections', 'Pressing X (default) swaps the player with their reflection at the same horizontal position. The cooldown is 2 seconds, and the pane beneath the player must be intact. The lower hall reverses gravity. Look at the warnings on both sides before swapping: many attacks put danger on one side and a gap on the other.'],
      ['Reading the fight', 'Major attacks alternate with shorter attacks. Below 35% life, short-attack warnings are reduced to 75% of their usual length, and some attacks double up. Cracked panes temporarily prevent swapping, so keep an intact pane within reach.'],
      ['Rewards', 'After the death sequence, eligible participants each receive one [[item-summer-treasure-bag]] in Expert or Master. It always includes [[item-heartbreak]] and [[item-token-of-grief]]. In Classic, Token of Grief drops directly.'],
      ['Entrance', 'The first completed entrance in a world takes about 71.6 seconds. Later entrances in that world take 1.5 seconds.']
    ] : [
      ['如何召唤', '在水晶球用丛林玫瑰 ×1、灵气 ×10、甲虫外壳 ×3、光明之魂 ×5，合成可重复使用的[[item-summer-eulogy-summon]]。当前镜厅遭遇已经开放。'],
      ['镜厅换位', '默认按 X 与同一横坐标的倒影交换位置，冷却 2 秒，脚下必须是完整镜片。下层重力反转。换位前先看上下两边的预警：许多招式在一侧形成危险，在另一侧留下空隙。'],
      ['战斗节奏', '主招之间穿插短招。生命低于 35% 后，短招预警缩至原来的 75%，部分短招会连续放出两次。镜片开裂期间不能在该处换位，移动时要给自己留一块完整镜片。'],
      ['胜利奖励', '死亡演出结束后，专家和大师的合格参战玩家各获得一个[[item-summer-treasure-bag]]，固定含[[item-heartbreak]]与[[item-token-of-grief]]。普通模式直接掉落悲恸信物。'],
      ['登场', '每个世界首次完整入场约 71.6 秒，此后在同一世界重战使用 1.5 秒短入场。']
    ];
  }
  if (entry.id === 'eye-of-cthulhu') {
    entry.sections.push(...(english ? [
      ['Arena', 'At night, use a Suspicious Looking Eye. After the opening, everyone within about 75 tiles of the summoner is moved to a ruined fortress in the sky. The whole fortress fits on one screen. It has towers, a keep, a courtyard with a fallen titan’s bones and a hall. Its floors, walls and bones cast shadows. You return to where you were when the fight ends.'],
      ['Moonlight', 'The moon slowly moves across the sky, so the shadows move with it. Clouds sometimes thin the moonlight. Standing in moonlight lets the Firstborn see you. Stay in it for even a short moment and it is enraged. A pale glow around a player shows that they are standing in the light.'],
      ['Calm and enraged', 'While calm, it searches the fortress with slow attacks that have long warnings. Once it sees someone it shudders, roars and becomes enraged. The moonlight turns red and it goes after the player it saw with fast attacks and almost no pauses. It calms down after every player has stayed out of the moonlight for 5 seconds (6 seconds in phase two).'],
      ['Watcher Spawn', 'Small eyes born from the Firstborn patrol the fortress, up to 6 at a time (8 in phase two). Each one only looks where it is flying. It sees farther when you stand in moonlight, and walls block its view. One that sees you tenses, screeches, then dives onto you and clings. While a spawn clings to a player, the Firstborn sees that player even in shadow. A hard enough hit knocks it off; killing it ends the effect.'],
      ['Pillars', 'Four pillars on the ground floors of the keep and the hall can be broken by its charges or by a nearby Moonfall. A broken pillar no longer casts a shadow or blocks movement.'],
      ['Moon lanterns', 'Four old lanterns stand in the fortress. Stand next to an unlit one for about 0.75 seconds to light it. If the Firstborn is close when a lantern catches, the flash blinds it. It calms down at once and takes 35% more damage that ignores its defense for about 1.7 seconds. A lantern burns for 15 seconds and can be lit again 40 seconds after it was lit. Lantern light does not count as moonlight.'],
      ['Openings', 'It takes 35% more damage that ignores its defense while it looks around after a Moon search, while it rests on the ground after a Moonfall, while blinded by a lantern, and after Moon-eating while it lies exhausted.'],
    ] : [
      ['场地', '夜间使用可疑眼球。开场演出后，召唤者周围约 75 格内的玩家会被传送到空中的一座要塞废墟。整座要塞正好一屏，有两座塔楼、主堡、倒着远古巨人骸骨的内院和东厅。楼板、墙壁和骸骨都会投下影子。战斗结束后回到原来的位置。'],
      ['月光', '月亮在天上缓慢移动，影子也随之移动。云层有时会变厚，月光随之减弱。站在月光下会被始源之子嗣看到，只要停留片刻它就会狂暴。被月光照到的玩家身上会出现一圈冷光。'],
      ['平静与狂暴', '平静时，它用预警较长的慢速招式搜寻整座要塞。一旦看到玩家，它会剧烈颤抖、吼叫并进入狂暴形态：月光变红，它追着看到的那名玩家，用几乎不停顿的快速招式进攻。所有玩家都离开月光 5 秒（二阶段为 6 秒）后，它会冷静下来。'],
      ['哨眼子嗣', '由始源之子嗣生出的小眼在要塞里巡逻，同时最多 6 只（二阶段 8 只）。每只只看向飞行的方向；你站在月光下时它看得更远，墙壁会挡住视线。看到你的哨眼会绷紧、尖叫，然后扑过来粘在你身上。被哨眼粘住的玩家即使躲在阴影里也会被始源之子嗣看到。足够重的一击可以把它打落，击杀后效果结束。'],
      ['柱子', '主堡和东厅底层共有四根柱子，会被它的冲撞或附近的坠月撞断。断掉的柱子不再投下影子，也不再阻挡移动。'],
      ['月灯', '要塞里有四盏旧月灯。站在熄灭的月灯旁约 0.75 秒即可点亮。点亮时如果始源之子嗣在附近，它会被强光晃到：立刻冷静下来，并在约 1.7 秒内受到的伤害提高 35% 且无视防御。月灯燃烧 15 秒，点亮 40 秒后才能再次点燃。月灯的光不算月光。'],
      ['破绽', '巡月凝视结束后四处张望时、坠月落地停留时、被月灯晃到时，以及吞月结束后力竭倒地时，它受到的伤害提高 35% 且无视防御。'],
    ]));
  }
  if (entry.id === 'mechdusa') entry.sections.push(english ? ['Mod scaling', 'Its mechanical parts receive the same mod life, attack and defense increases as the reworked mechanical bosses. The values elsewhere in this wiki use a normal single-player world; get fixed boi and multiplayer add their own scaling first.'] : ['模组强化', '组合战的机械部件同样获得模组生命、攻击和防御强化。百科的普通单人数值不直接代表天顶世界；特殊种子与人数缩放先结算，再应用模组倍率。']);
  if (balance[entry.id]) {
    entry.balance = balance[entry.id].map(part => ({...part, label: english ? partNames[part.id] ?? entry.title : part.zh}));
    const notes = [];
    if (entry.id === 'golem') notes.push(english ? 'The body and head are separate stages. Detached-head life repeats the head’s value and is not another health bar to add. Fists have their own life.' : '本体和头部是分别处理的战斗阶段。游离头部沿用头部生命，不能再加算一条；双拳各有独立生命。');
    if (entry.id === 'moon-lord') notes.push(english ? 'The hand row is for each hand. The exposed core becomes vulnerable only after the head and both hands are defeated.' : '双手一行是每只手的生命；打掉头部及双手后才能攻击核心。');
    if (entry.id === 'eater-of-worlds') notes.push(english ? 'These are per-segment values, not the combined life of the entire worm.' : '表内是每个体节的生命，不是整条虫的总生命。');
    const text = english ? 'Single-player, normal-world life in the current mod. Expert, Master, multiplayer and special-seed scaling are applied before the mod multiplier. Attack multipliers apply before player defense and damage reduction; the defense column is added to the boss’s phase-dependent defense. The boss and its parts also take 12% more damage from every hit. Summoning, progression and vanilla equipment remain supported.' : '表内是当前模组在普通世界、单人时的生命。游戏的难度、人数与特殊种子缩放先结算，再应用模组倍率。攻击倍率作用于玩家防御与免伤之前；额外防御叠加在首领各阶段原有防御上。首领及其部件受到的每次伤害另外提高 12%。召唤条件、进度和原版装备仍然兼容。';
    entry.sections.unshift([english ? 'Current mod stats' : '当前模组数值', [text,...notes].join('\n')]);
  }
  if (entry.id === 'item-pressure-flamer') entry.sections.push([['机制', '泄压火墙的伤害为当前武器伤害的 1.3 至 3.3 倍，随压力线性增长。合成需要三位机械首领的魂。'], ['Mechanics', 'Venting deals 1.3 to 3.3 times current weapon damage, scaling linearly with pressure. Crafting requires souls from all three mechanical bosses.']][english ? 1 : 0]);
  return entry;
}
