import { readFileSync } from 'node:fs';
export const generatorId = 'item-quest-fish-filter';
const models = JSON.parse(readFileSync(new URL('eel-models.json', import.meta.url), 'utf8'));
const details = {
  8: ['受击反伤系数增加 0.75。', 'Adds 0.75 to the thorns multiplier.'],
  9: ['魔力再生加成增加 10 点。', 'Adds 10 to the mana regeneration bonus.'],
  12: ['起跳速度增加 1.8。', 'Adds 1.8 to jump speed.'],
  13: ['当前生命不高于一半时，全伤害提高 10%。喝水后生命超过一半，增伤会暂停。','Deal 10% more damage while at or below half life. Healing above half suspends the bonus.'],
  26: ['静止时每秒额外恢复 4 点生命。移动期间暂停，计时继续。','Regenerate 4 extra life per second while stationary. Moving pauses the healing but the timer keeps running.']
};
export function modelRows(en) {
  return models.map(m=>({
    ...m, effect:details[m.model]?.[Number(en)] ?? (en ? m.effectEn : m.effectZh),
    label:en ? m.fishEn : m.fishZh + ([11,29].includes(m.model) ? '（'+m.fishEn+'）' : ''),
    title:en ? 'Type '+m.roman : m.roman+' 型',
  }));
}
export function fullEntry(entry,en) {
  if (entry.id !== generatorId) return entry;
  const t = (zh,eng)=>en?eng:zh;
  const models = modelRows(en);
  const description = t(
    '这件饰品有 41 种型号。合成时放入的任务鱼决定右下角的鱼徽和喝水后的效果。每瓶水最多恢复 25 点生命，鱼效持续 12 秒。',
    'Each of the 41 models has a different quest fish badge and effect. Drinking Bottled Water heals up to 25 life and grants the fish effect for 12 seconds.');
  const sections = [
    [t('合成与装备','Crafting and equipment'),t(
      '在铁砧或铅砧用 [[item-golden-seawater-filter]] ×1、气球河豚鱼 ×1 和下表对应的任务鱼 ×1，制成指定型号。每种型号都是独立饰品。换鱼效要换发电机，基础过滤器和全部型号合计只能装备一件。\n基础过滤器也在铁砧或铅砧制作，需要 [[item-clockwork-prototype]] ×1、金锭或铂金锭 ×6、珊瑚 ×3。[[dorothy]] 常规商店出售奇巧原型，基础价 5 金。制作本身没有首领条件，各型号能否入手取决于对应的任务鱼和其他材料。',
      'At an Iron or Lead Anvil, combine 1 [[item-golden-seawater-filter]], 1 Balloon Pufferfish and 1 quest fish from the table. The fish fixes the model. Equip a different generator to change effects. Only one filter or generator can be worn at a time.\nCraft the base filter at the same anvil with 1 [[item-clockwork-prototype]], 6 Gold or Platinum Bars and 3 Coral. [[dorothy]] sells the prototype for a base price of 5 gold. Crafting has no boss requirement, but each model depends on access to its fish and other materials.')],
    [t('喝水与鱼滤活性','Drinking and Fish Infusion'),t(
      '缺血时手持瓶装水饮用，或在可以快捷治疗时让系统选中瓶装水。每实际喝掉一瓶，最多恢复 25 点生命并返还 1 个空瓶。背包满时，空瓶掉在脚边。满血时无法手动喝水。手动喝水不受药水疾病限制，也不会引发药水疾病。\n鱼效持续 12 秒，再喝会刷新时间。清除类效果在喝水时立即移除对应减益，随后提供 12 秒免疫。换型号、卸下、死亡或重新进入世界都会结束鱼效。',
      'Drink Bottled Water by hand while injured, or let Quick Heal select it when available. Each bottle consumed restores up to 25 life and returns an Empty Bottle, which drops at your feet if your inventory is full. At full life you cannot drink manually. Manual drinking works during Potion Sickness and does not cause it.\nEach drink refreshes the 12-second fish effect. Cleansing models remove the listed debuff immediately and grant immunity for 12 seconds. Switching models, unequipping, dying or reloading ends the effect.')],
    [t('饮水饱胀','Waterlogged'),t(
      '每瓶叠加 1 层，层数没有上限。跑速上限和跑步加速度每层乘以 0.86，连喝 5 瓶后约为原来的 47%。每次喝水重新计时，此后每 7 秒消退 1 层。\n世界中没有敌对首领时，连续 5 秒不喝水也不受伤即可清空。持续掉血会重置这 5 秒。首领在场时只能逐层消退，离场后重新计 5 秒。卸下发电机后仍会消退。护士无法解除，死亡清空，重进世界保留层数和剩余时间。',
      'Each bottle adds one stack with no cap. Every stack multiplies top running speed and acceleration by 0.86. Five stacks leave about 47% of each. Drinking restarts the timer. One stack wears off every 7 seconds.\nWith no hostile boss active in the world, go 5 seconds without drinking or taking damage to clear every stack. Damage over time restarts that countdown. During a boss fight only the 7-second recovery applies. The 5-second countdown restarts when the boss leaves. Stacks fade even after unequipping. The Nurse cannot clear them. Death clears all stacks. Reloading preserves the stacks and their timers.')],
    [t('豪华庇护所与共振线圈','Luxury Shelter and resonance'),t(
      '任意一型与 [[item-advanced-shelter]] 同时装备，庇护所就会变成豪华庇护所，无需喝水或再次合成。基础过滤器无法触发升级。正常重力下落地并停下操作，约 0.37 秒坐稳后，直接伤害减免从 75% 提高到 90%。例如原本受到 100 点直接伤害，坐稳后只受 10 点。持续掉血照常结算。移动、攻击、喝水或快捷治疗都会立即起身。\n同时佩戴 [[item-dorothy-amplifier]] 时，基础过滤器每瓶最多恢复 33 点，发电机仍为 25 点。豪华庇护所坐稳后受到的直接伤害降至原来的约 7.69%。',
      'Wear any model with the [[item-advanced-shelter]] to turn it into a Luxury Shelter immediately. No drink or extra crafting is needed. The base filter cannot trigger this upgrade. Stay still on the ground under normal gravity for about 0.37 seconds to settle. Direct damage reduction increases from 75% to 90%, so a 100-damage hit deals 10. Damage over time is unaffected. Moving, attacking, drinking or using Quick Heal makes you stand up immediately.\nWith the [[item-dorothy-amplifier]], the base filter heals up to 33 life per drink. The generator still heals up to 25. A fully seated Luxury Shelter wearer takes about 7.69% of normal direct damage.')],
    [t('全部 41 种型号与效果','All 41 models and effects'),t(
      '合成时放入表中对应的任务鱼。XI 型和 XXIX 型用的鱼在中文游戏里都叫骷髅鱼，前者提供穿甲，后者提供防御。点击型号后，可从地址栏复制这一行的链接。',
      'Use one of the listed fish in each recipe. Fishotron grants armor penetration and Bonefish grants defense. Both share a name in Chinese. Each model number links to its row.')],
  ];
  return {...entry,description,sections,aliases:[entry.aliases,...models.flatMap(m=>[m.fishZh,m.fishEn,m.title,m.roman+'型','Type '+m.roman])].join(' '),
    fishModels:models.map(m=>[m.model,m.roman,m.fishZh,m.fishEn,m.effect])};
}

export function generatorPanel(en,shared,esc) {
  const fish=modelRows(en);
  return '<label class="eel-preview" for="fish-select">'+(en?'Preview a model':'预览型号')+'</label><select id="fish-select">'+
    fish.map(m=>'<option value="'+m.model+'">'+esc(m.title+' · '+m.label)+'</option>').join('')+
    '</select><p id="fish-benefit" aria-live="polite">'+esc(fish[0].effect)+'</p>';
}
export function generatorList(en,shared,esc) {
  const t=(zh,eng)=>en?eng:zh;
  return '<div id="fish-directory"><div class="eel-search" hidden><label for="fish-query">'+
    t('查找型号、鱼名或效果','Find a model, fish or effect')+'</label><input id="fish-query" type="search" placeholder="'+
    t('例如 11、XI、骷髅鱼、穿甲','Try 11, XI, Fishotron or defense')+'"><output id="fish-count" for="fish-query" aria-live="polite">41 / 41</output>'+
    '<button type="button" id="fish-reset">'+t('全部显示','Show all')+'</button></div>'+
    '<table class="eel-table"><thead><tr><th scope="col">'+t('型号','Model')+'</th><th scope="col">'+t('任务鱼 ×1','Quest fish ×1')+
    '</th><th scope="col">'+t('饮用后 12 秒内的效果','Effect for 12 seconds')+'</th></tr></thead><tbody>'+
    modelRows(en).map(m=>'<tr id="model-'+m.model+'" data-index="'+m.model+'" data-roman="'+m.roman+'" data-names="'+esc(m.fishZh+' '+m.fishEn+' '+m.effectZh+' '+m.effectEn)+'">'+
      '<th scope="row"><a href="#model-'+m.model+'">'+m.roman+'</a><small>'+m.model+'</small></th>'+
      '<td><img src="'+shared+'media/fish/'+m.image+'" alt="" loading="lazy"><span>'+esc(m.label)+'</span></td>'+
      '<td>'+esc(m.effect)+'</td></tr>').join('')+'</tbody></table>'+
    '<p id="fish-empty" hidden>'+t('没有符合条件的型号。请换用鱼名或部分效果文字。','No matching model. Try a different fish or part of an effect.')+'</p></div>';
}
