// The 1.5.830 workshop release. Fight descriptions and search terms share one source.
const phase = (zh, en, ...moves) => ({ title: [zh, en], moves });
const move = (zn, zt, ze, en, et, ee) => ({ zh:[zn,zt,ze], en:[en,et,ee] });
const life = (english, a,b,c) => english
  ? ['Single-player life', 'Classic '+a+' / Expert '+b+' / Master '+c]
  : ['单人生命', '普通 '+a+'／专家 '+b+'／大师 '+c];

function kiln(en) {
  return en ? {
    title:'The Kiln Thief',
    description:'Race the beast up a collapsing tower and steal the Golden Pill before it can swallow it.',
    facts:[['Progression','After all three mechanical bosses'],['Location','Underworld'],['Summon','[[item-cold-furnace-bell]]'],['Defense','32']],
    sections:[
      ['Entering the tower','At a Mythril or Orichalcum Anvil, combine 15 Obsidian, 5 Hellstone Bars and 4 each of Souls of Might, Sight and Fright. Use the reusable card in the bottom 200 tiles of the world, day or night. All three mechanical bosses must have fallen in this world. Nearby players enter together.'],
      ['Climbing','The tower has three to five floors. The first cauldron plunges through the middle. Keep to one side. When the beast roars and the boards crack, take a side chain or fly through the new gap. Lava will cover the old floor. Damage drops sharply near each floor’s life threshold. On the roof, focus on the beast until it falls.'],
      ['Stealing the Golden Pill','Watch for the lid to shudder and the pill to flash gold. Get within 120 pixels before the beast pounces. There is a 1.5-second head start. The first player to claim it gains 3 seconds of immunity. Swallowing it restores 80% of missing life and grants +12% damage, +10 defense and +4 life regeneration for 45 seconds. If the thief catches it, the beast heals and grows stronger when it swallows.'],
      ['Loot','In Classic, the beast drops [[item-infernal-alchemy-furnace]], [[item-warden-hearth]], 14–20 [[item-banked-ember]] and 6–10 Souls of Night. In Expert and Master, open the [[item-hound-bag]] for the furnace, hearth, 18–26 embers, 8–14 Souls of Night, [[item-infernal-bellows]] and [[item-kiln-thief-medal]].'],
      ['Older worlds','The old Underworld engine becomes the calling card. The ember escort and the Warden encounter have retired. After Skeletron, seven former procession enemies can spawn naturally in the Underworld between boss fights. Existing completion flags carry over.']
    ]
  } : {
    title:'夺窑恶兽',
    description:'在地狱递上盗神帖，沿着塌落的楼板向上攀登，赶在恶兽扑来前抢走金丹。',
    facts:[['进度','击败机械三王后'],['地点','地狱'],['召唤物','[[item-cold-furnace-bell]]'],['防御','32']],
    sections:[
      ['进入妖楼','在秘银砧或山铜砧用黑曜石 ×15、狱石锭 ×5、力量之魂、视域之魂和恐惧之魂各 ×4 制作盗神帖。本世界击败机械三王后，在世界底部 200 格内使用，昼夜均可，递帖后物品保留。附近玩家会一起入塔。'],
      ['向上攀登','妖楼有三至五层。开场先向一侧走，避开砸穿中央楼板的鼎。恶兽长吼、脚下楼板开裂时，沿两侧铁链攀爬或飞过新缺口。岩浆会淹没旧楼层。生命降到本层分界线后，恶兽受到的伤害大幅降低，先找上楼的路。登顶后直接打空剩余生命。'],
      ['抢夺金丹','炉盖抖动后，等丹药闪出金光，靠到丹心 120 像素内即可拾取。玩家比恶兽早 1.5 秒有机会拿到丹药。抢到金丹立即免伤 3 秒，吞服时恢复已损生命的 80%，并在 45 秒内获得伤害 +12%、防御 +10、生命再生 +4。恶兽抢到金丹，会在吞下后回血并变强。'],
      ['掉落','普通模式掉落[[item-infernal-alchemy-furnace]]、[[item-warden-hearth]]、[[item-banked-ember]] ×14–20 和暗影之魂 ×6–10。专家、大师开启[[item-hound-bag]]，可获得炼丹炉、炉心、余烬 ×18–26、暗影之魂 ×8–14，另有[[item-infernal-bellows]]和[[item-kiln-thief-medal]]。'],
      ['旧世界','原有地狱引擎会变为盗神帖。护送余烬与监炉者战斗已停用，旧世界的游行通关记录保留。击败骷髅王后，原游行的七种敌怪会在没有首领战时自然出现在地狱。']
    ]
  };
}

const kilnPhases = [
  phase('护炉与拆楼','Guarding the furnace',
    move('坠鼎','恶兽抬起后爪，压向鼎的提梁','立刻向侧面跑，鼎会砸穿正中的楼板','Falling cauldron','A hind paw rises over the handle','Step aside as soon as control returns. The cauldron smashes through the center boards'),
    move('爪击与扫尾','肩膀抬起时前爪将落下，尾根绷紧时准备横扫','拉开距离躲爪，尾巴发力时跳起，等它刹住再反击','Claw and tail','A lifted shoulder signals a downward swipe. A stiff tail winds up for a sweep','Back away from the claw or jump the sweep, then strike as the beast brakes'),
    move('龙息','恶兽空口吸气，颈部向后收','火锥只伤正前方，趁它吸气绕到背后','Dragon breath','The empty jaws inhale as the neck draws back','Move behind the beast during the inhale to avoid the forward cone'),
    move('投炉','恶兽叼鼎蓄力，瞄向玩家前方','松口时折返。鼎会砸坏楼板，落脚前先看缺口','Furnace throw','The beast holds the cauldron in its mouth and leads the target','Reverse direction at release. Check for broken boards before landing')),
  phase('炉火与争丹','Flames and the Golden Pill',
    move('烟花暴怒','丹炉从岩浆中跃回楼板，炉盖接连掀动','火球到顶后仍会下落并反弹一次，穿过两条弧线之间的空隙','Fireworks','The furnace returns from the lava and its lid kicks up repeatedly','Weave between the arcs. The fireballs keep falling past the blossoms and bounce once'),
    move('争丹扑咬','恶兽压肩张嘴，随后短暂后撤','贴近闪金的丹药抢先取走，起扑后从原落点跳开','Pill snatch','The beast lowers its shoulders, opens its jaws and steps back','Claim the glowing pill early. Jump clear of the bite once the pounce begins'),
    move('吸炉爆沸','狂暴后，静止的热鼎会把玩家和飞弹往炉口吸','顶着吸力向外移动，吸力结束时远离爆点','Boilover','An enraged beast can use a stationary hot furnace to draw in players and shots','Move against the pull. Clear the furnace before the suction ends in a blast'))
];

const photoPhases = [
  phase('巡飞与抓拍','Patrol and photography',
    move('警戒航迹','猫飞过后会留下一道短暂的警戒轨迹','从外侧绕过。碰到轨迹会被抓拍，齐射又多一个目标','Warning trail','A short-lived trail follows the flying cat','Skirt the trail. Touching it adds another photograph to the volley'),
    move('抓拍与齐射','抬起尾巴相机后，第 18、50、82 刻分别拍照','齐射会逐张瞄向相片。离开原位，也可以打回相片，留意猫把相片拍回来','Snapshot salvo','The tail camera fires on ticks 18, 50 and 82','The salvo targets photos in order. Move away or knock a photo back and watch for the return swat'),
    move('三连飞弹','尾巴朝目标摆动，三枚飞弹先后射出','每次发射后变向，避开后续飞弹的提前量','Triple volley','The tail swings to aim three successive missiles','Change direction after each launch to foil the next prediction'),
    move('五连拍','相机连续闪烁，每隔 9 刻预判一处位置','五张照片会沿着跑动方向展开。适时折返，避免沿原路跑进下一轮轰炸','Burst photography','The camera predicts a new position every nine ticks','Five photos lead the runner. Double back to avoid running into the barrage')),
  phase('反制相机','Turning the camera against the cat',
    move('俯冲','猫先瞄准再收身，随后沿锁定方向突进','横向闪开。俯冲碰撞伤害翻倍。把它引过待发相片可以让相片黏在身上，警觉时它会烧掉相片','Dive','The cat lines up the dive and pulls back before lunging','Sidestep the double-damage charge. Lure the cat across a waiting photo to stick it to the cat. An alert cat burns the photo'),
    move('大定格','300 × 200 像素的相框在第 44 刻锁定，第 56 刻拍摄','带着框靠近猫，再趁它第 114 刻撕照前离开。误撕自己或被自己的火箭击中会让猫眩晕','Freeze frame','The 300 × 200 pixel frame locks on tick 44 and snaps on tick 56','Guide the frame onto the cat, then leave before the tear on tick 114. The cat can stun itself with the tear or its own rocket'))
];
const digPhases = [
  phase('回旋与钻地','Circling and burrowing',
    move('连冲','双灯跟着钻头转弯，引擎声升高','等钻头锁向后横移。每次冲锋后都可能接着再冲，别按固定趟数回头','Repeated charges','The twin lamps turn with the drill and the engine revs','Step across the path as the drill commits. Be ready for another charge after every pass'),
    move('甩罐','听见两声敲击后，焦油罐沿弧线飞来','用攻击把罐打回机身，避开没有打中的罐。第一阶段撞实一次就会脱轨，第二阶段需要两次。趁停机集中攻击钻头','Tar drum','Two knocks precede a drum arcing toward the player','Hit the drum back into the machine or dodge it. One connected return derails it in phase one, two in phase two. Focus fire on the drill during the stop'),
    move('破土','钻头下潜，地面出现向上的预警','横移离开出土点，等钻头到顶再转向躲下扑','Breach','The drill dives and an upward warning appears at ground level','Leave the breach point. Change course at the apex to dodge the downward pass'),
    move('黑雾隧道','横穿地下时，地面裂缝依次出现','裂缝会按出现顺序喷发。提前移到两道裂缝之间','Mist tunnel','Cracks appear in sequence as the drill tunnels below','Move between cracks before they erupt in the order they appeared')),
  phase('黑雾形态','Black Mist form',
    move('危险尾迹','爆甲后，部分冲刺路径会留下冷紫色亮带','钻头通过后亮带才喷发，等它熄灭再穿回去','Delayed trail','After the armor breaks, some charges leave a violet strip','The strip erupts after the drill passes. Wait for it to fade before crossing'))
];

export function applyFightGuide(articles, moves) {
  if (!articles.some(a=>a.id==='kiln-thief')) articles.push({id:'kiln-thief',category:'bosses',aliases:'The Kiln Thief 盗神帖 地狱引擎 熄炉游行 地狱炉火游行 Infernal Procession Cold-Kiln Procession',...kiln(false),translation:kiln(true)});
  moves['kiln-thief']=kilnPhases;
  moves['mysterious-watcher']=photoPhases;
  moves.digger=digPhases;
  moves['eye-of-cthulhu']=[phase('夜间','At night',
    move('仆从与冲刺','巨眼在上空盘旋，放出小眼','先清掉挡路的仆从，再垂直于冲刺路线移动','Servants and charges','The Eye hovers above and releases servants','Clear the servants blocking the way, then move across the line of the charge'),
    move('变身','巨眼高速旋转，瞳孔裂开露出牙齿','连续冲撞会缩短转向间隔，提前给下一次跳跃留出落点','Transformation','The Eye spins and opens its jaws','Rapid charges leave less time to turn. Save a landing spot for the next jump'))];
  const adapt = (id,fn) => { const entry=articles.find(row=>row.id===id); if(entry) entry.fightGuide=fn; };
  adapt('king-slime',(row,en)=>{
    row.facts=[[en?'Life in the throne room':'王座厅内单人生命', en?'Classic 11,934 / Expert 16,707 / Master 21,304':'普通 11,934／专家 16,707／大师 21,304']];
    row.title=en?'King Slime · King of the Multitude':'史莱姆王 · 万民之王';
    row.description=en?'Bounce between platforms in the throne room and stop the king from eating his guards.':'在王座厅借弹台腾跃，拦下即将被吞食的禁卫。';
    row.group='模组首领与重制战';
    row.balance=undefined;
    row.sections=en?[
      ['Entering the throne room','Use a Slime Crown or trigger King Slime during Slime Rain. When the arena forms, the players enter a throne room flooded with gel. Bounce off the springy platforms to change height. Hold Down to drop through one or hook onto its edge.'],
      ['The wall and the king','The wall changes at 70% and 45% life. At 30% the wall collapses and the king breaks free. Each guard has 40 life. A melee strike kills a guard outright. Other attacks need at least two hits. Eliminate guards before the king can draw them back to heal.'],
      ['Two treasure bags','In Expert and Master, open [[item-royal-treasure-bag]] to get [[item-royal-flint]] and an unopened King Slime Treasure Bag. The inner bag contains the regular loot, coins and victory medal. Hold the flint and left-click to place a platform at the cursor. Each player can keep three platforms. A fourth replaces the oldest.']
    ]:[
      ['进入王座厅','使用史莱姆王冠，或在史莱姆雨中触发史莱姆王。建场成功后，玩家会进入被凝胶淹没的王座厅。踩上弹台可以借力跳高，按住下键可穿过平台，也可以用抓钩钩住边缘。'],
      ['墙体与国王','生命降到 70% 和 45% 时，墙体分别变化一次。剩余 30% 时巨墙崩塌，国王脱墙作战。每只禁卫有 40 点生命，近战一击就能击杀，其他攻击至少要打中两次。国王把禁卫吞回后会回血，优先截杀被拉走的目标。'],
      ['两层宝藏袋','专家和大师难度下，打开[[item-royal-treasure-bag]]获得[[item-royal-flint]]和一个未开启的原版史莱姆王宝藏袋。再开内袋领取原版奖励、钱币与胜利奖章。手持打火石按左键可在光标处放置弹台，每人能保留三块，第四块会替换最早的一块。']
    ];
  });
  moves['king-slime']=[
    phase('凝胶巨墙','The wall of gel',
      move('涌浪','墙面先鼓起，前缘收紧','向右跑出前扑范围。墙体变薄后还会再瞄一次，等第二扑结束再靠近','Surge','The wall bulges and its leading edge tightens','Run right to clear the lunge. The thinner wall can aim again. Wait for the second lunge before closing in'),
      move('子民之臂','肩部的紫胶拉长，准备横扫或拍落','集中攻击触手的同一段。打断后能阻止这次臂击和随后的放兵','Arm of the people','Purple gel stretches out from the shoulder for a sweep or slam','Concentrate hits on one stretch of the arm to sever it, stopping both the attack and the reinforcements'),
      move('吞回','禁卫身上出现薄荷色胶滴，触须开始回拉','趁禁卫还没被吞掉时击杀它，阻止回血并让墙体短暂露出破绽','Feeding','A mint-colored droplet marks a guard as a tendril draws it in','Kill the marked guard before it is swallowed to prevent healing and briefly expose the wall'),
      move('王冠砸落','王冠抬升，整面墙向前翻倒','向外侧弹台撤离，起跳越过沿地面向右推进的浪头','Crown slam','The crown rises and the whole wall tips forward','Retreat to an outer platform and jump over the wave sweeping to the right'),
      move('黑雾凝视','喷口向目标伸出，随后锁定方向','锁定后用弹台改变高度，避开持续喷射的凝胶束','Black Mist gaze','The nozzle extends and locks onto a direction','Bounce to a different height after it locks to escape the sustained jet')),
    phase('脱墙后的国王','The freed king',
      move('贴边绕场','国王铺开身体，沿场地边缘流动','提前离开墙角，向中央平台转移，等胶流过去再找落点','Perimeter rush','The king spreads out and flows around the room’s edges','Leave the corners, move to a central platform, then land once the gel has passed'))
  ];
  adapt('getting-started',(row,en)=>row.sections.push(en
    ? ['The Watcher’s journal','Press N to open the journal. Dark photographs give hints for encounters you have yet to discover. Return after the fight to see its photograph and story.']
    : ['观察者的手记','按 N 打开手记。尚未经历的遭遇会显示暗色照片和线索。战斗结束后再翻开这一页，就能看到照片和故事。'], en
    ? ['After the mechanical bosses','Bring [[item-cold-furnace-bell]] to the Underworld to challenge [[kiln-thief]].']
    : ['机械三王后','在地狱使用[[item-cold-furnace-bell]]，进入妖楼挑战[[kiln-thief]]。']));
  adapt('mysterious-watcher',(row,en)=>{
    row.facts=[life(en,'5,419','7,225','16,401'),[en?'Defense':'防御','2']];
    row.description=en?'Turn the flying cat’s photographs against it to interrupt its attacks.':'把相片打回去，诱使飞猫被自己的火箭炸晕。';
    row.sections[1]=en
      ? ['Counterplay','The Watcher changes patterns at 60% and 30% life. Keep track of up to six photos at once. The first self-hit takes about 2.2% of its maximum life. Stunned targets take 40% more damage. Keep attacking during this opening.']
      : ['反制时机','生命降到 60% 和 30% 时换招。场上最多保留六张相片。首次误伤会扣去约 2.2% 的最大生命，眩晕期间承伤提高 40%，趁机追击。'];
  });
  adapt('digger',(row,en)=>{ row.facts=[life(en,'36,125','48,408','58,523'),[en?'Summon':'召唤物','[[item-digger-summon]]']];
    row.sections.push(en ? ['Armor break','The head and body share life. Breaking a vent silences it for the fight. Watch for the armor to break at 50% in Classic, 60% in Expert or 70% in Master.'] : ['爆甲','钻头与各段共用生命。击破喷口可让该段停喷。普通、专家、大师难度分别在生命降到 50%、60%、70% 时进入黑雾形态。']);
  });
  adapt('swampdile',(row,en)=>{row.sections.push(en
    ? ['Reading the body','Watch the jaws, shoulders and tail for warnings. A raised shoulder and turning wrist signal a slam. Jump the ground wave. When the jaws shut and the tail coils, get above the charge. Rising bubbles and loose stones mark attacks from below. Move away from a darkening shadow before the landing.']
    : ['看懂起势','观察颚、肩和尾巴。前爪提肩翻腕后会重拍，起跳越过地面震波。闭颚压身、尾巴卷紧时，从冲撞路线上方越过。水面冒泡、碎石跳动时尽快离开，看到脚下阴影加深就横移躲落砸。']);});
  for (const id of ['shape-of-voices','leviathan']) adapt(id,(row,en)=>{
    row.status=true;
    row.group='暂停开放';
    row.description=en?'Summoning is disabled in the 1.5.830 Steam release while this fight is being reworked.':'战斗正在重做，Steam 版 1.5.830 暂停召唤。';
    row.sections=[[en?'Availability':'开放状态',row.description+(en?' The attack list below describes the former fight.':' 下方招式仅供查阅旧版战斗。')]];
    row.facts=[];
  });
  adapt('eye-of-cthulhu',(row,en)=>{
    row.title=en?'Eye of Cthulhu':'克苏鲁之眼';
    row.description=en?'Use a Suspicious Looking Eye at night. The fight takes place where it appears.':'夜间使用可疑眼球，原地迎战克苏鲁之眼。';
    row.balance=undefined;
    row.sections=[[en?'Summoning':'如何挑战',row.description+(en?' The item is consumed. The Eye and its servants keep their vanilla stats.':' 成功召唤消耗一个。巨眼与仆从沿用原版数值。')],[en?'Rewards':'奖励',en?'Defeat the Eye to unlock [[item-oculus-starwell-ring]].':'击败后解锁[[item-oculus-starwell-ring]]的合成。']];
  });
}
