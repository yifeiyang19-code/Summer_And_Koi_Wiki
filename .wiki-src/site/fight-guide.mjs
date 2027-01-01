// Fight descriptions and search terms share one source.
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
  phase('普通形态','Normal form',
    move('抓拍','屏幕外缘出现相框，快门连响 3 次。猫剩 70% 生命时增至 4 次，剩 35% 时增至 5 次','每次快门记下玩家当时的位置，拍照本身没有伤害。猫随后按拍摄顺序向各处发射一枚猫爪导弹，爆炸半径 4 格。四角标记由黄变红时离开该处，不要折返','Snapshot','A frame lines the screen and the shutter fires three times, four with 70% life left and five with 35% left','Each shutter records where the player stands and deals no damage. One paw missile then flies to each spot in the same order and bursts in a 4-tile radius. Leave a spot as its corners turn from yellow to red, and do not double back'),
    move('我不满意！','取景框跟随玩家，约 0.8 秒后锁定并拍摄，大小为 372 × 248 像素','相片先挂在原处，变暗后再过 0.8 秒被撕碎，伤害框内的玩家。把取景框引到猫身上，它会撕到自己并眩晕。眩晕期间它受到的伤害提高 40%','Not Good Enough!','A 372 × 248 pixel frame follows the player, then locks and snaps after about 0.8 seconds','The photo hangs in place, darkens, and is ripped 0.8 seconds later, hurting anyone inside. Lead the frame onto the cat and it rips itself. While stunned it takes 40% more damage'),
    move('合照','猫扔出一台带三脚架的相机，镜头前亮起站位轮廓，相机上方有倒计时','站进轮廓，倒计时结束前不要攻击猫。成功时猫撒下回血糖果，计一层快乐。攻击了猫或不在画面内则失败，计一层愤怒，猫还会发射火箭弹。火箭弹沿直线飞行，跳起越过弹道，并离开半径 12 格的爆炸范围','Group Photo','The cat throws out a camera on a tripod. An outline lights up in front of the lens with a countdown above the camera','Stand in the outline and do not attack the cat until the countdown ends. Success drops healing candy and counts as one joy. Attacking the cat or standing outside the picture fails it. That counts as one anger and the cat fires a rocket. The rocket flies in a straight line. Jump over its path and stay out of the 12-tile blast')),
  phase('狂欢形态 · 两层快乐','Party form · two joys',
    move('派对不要停','天空和地面变成派对会场，玩具按音乐节拍排成队形，从屏幕外飞来','队形之间始终留有空隙，沿空隙移动。欢呼声响起后玩具更密','The Party Never Stops','The sky and the ground turn into a party, and toys fly in from off-screen in formation on the beat','Every formation leaves gaps. Move through them. The toys come closer together once the crowd cheers'),
    move('压轴大件','每轮结尾，一件大型玩具从上方落下，落地前约 1.6 秒出现标记','离开落点，爆炸半径约 13 格','The Big One','A huge toy drops from above at the end of each round. Its mark appears about 1.6 seconds before it lands','Leave the landing spot. The blast radius is about 13 tiles'),
    move('拍张照','猫坐到地上，弹幕全部停止，相机连拍 3 次','站进猫的镜头与它合影，会掉落回血糖果，这一张不会引来攻击。不在镜头内则记下位置，随后有玩具砸向该处','Photo Break','The cat sits on the ground, all projectiles stop and the camera snaps three times','Step into the picture with the cat for healing candy. That photo brings no attack. Outside the picture it records the position of the player, and toys are thrown there afterward')),
  phase('暴怒形态 · 两层愤怒','Rage form · two angers',
    move('激光眼','玩家背后约 7 格处出现标记，标记停住 0.2 秒后，双眼射出激光','看到标记后继续向前移动，不要转身','Laser Eyes','A mark appears about 7 tiles behind the player. Two beams follow 0.2 seconds after it stops','Keep moving forward. Turning back runs into the beams'),
    move('巨剑与巨锤','猫举起玩具大小的剑或锤，随后变大','剑挥 2 次，锤砸 3 次，一次比一次大。向侧面离开落点','Sword and Mallet','The cat holds up a toy-sized sword or mallet, which then grows','The sword swings twice and the mallet lands three times, larger each time. Step aside'),
    move('哈气嘴炮','红点先沿光柱要走的路线跑一遍','跟着红点判断方向。光柱扫过后，还有 6 道竖直光束逐个落下，每道光束在红点出现 0.6 秒后发射，横移躲开','Hiss Cannon','A red dot first runs along the path of the beam','Read the direction from the dot. After the sweep, six vertical beams follow one by one, each 0.6 seconds after its dot appears. Sidestep them'),
    move('坦克','坦克从屏幕外驶入，猫跳进舱口','主炮连开 9 炮，间隔越来越短。之后坦克跳出画面，砸向玩家，落点在 1.2 秒前锁定','Tank','A tank drives in from off-screen and the cat jumps into the hatch','Nine shells follow at shrinking intervals. The tank then leaps off-screen and comes down on the player. The landing spot locks 1.2 seconds ahead'),
    move('核弹','坦克上的尾巴相机锁定玩家，猫连按红色按钮','三枚核弹先后落在锁定时的位置，爆炸半径约 5、11、25 格。在坦克 24 格内被锁定时，核弹会炸毁坦克，猫随之眩晕','Nuke','The tail camera on the tank locks onto the player while the cat mashes a red button','Three bombs fall on the locked position, with blast radii of about 5, 11 and 25 tiles. If the lock happens within 24 tiles of the tank, the bombs destroy it and the cat is stunned'),
    move('火箭筒','炮管停住不动，随后发射','弹道是一条接近水平的直线，跳起越过。弹体停在玩家身后，约 0.6 秒后爆炸，半径 12 格','Bazooka','The launcher stops moving, then fires','The shell flies in a nearly level straight line. Jump over it. It stops behind the player and explodes about 0.6 seconds later in a 12-tile radius'))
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
    row.facts=[life(en,'6,792','9,176','13,366'),[en?'Defense':'防御','2']];
  });
  adapt('digger',(row,en)=>{ row.facts=[life(en,'36,125','48,408','58,523'),[en?'Summon':'召唤物','[[item-digger-summon]]']];
    row.sections.push(en ? ['Armor break','The head and body share life. Breaking a vent silences it for the fight. Watch for the armor to break at 50% in Classic, 60% in Expert or 70% in Master.'] : ['爆甲','钻头与各段共用生命。击破喷口可让该段停喷。普通、专家、大师难度分别在生命降到 50%、60%、70% 时进入黑雾形态。']);
  });
  adapt('swampdile',(row,en)=>{row.sections.push(en
    ? ['Reading the body','Watch the jaws, shoulders and tail for warnings. A raised shoulder and turning wrist signal a slam. Jump the ground wave. When the jaws shut and the tail coils, get above the charge. Rising bubbles and loose stones mark attacks from below. Move away from a darkening shadow before the landing.']
    : ['看懂起势','观察颚、肩和尾巴。前爪提肩翻腕后会重拍，起跳越过地面震波。闭颚压身、尾巴卷紧时，从冲撞路线上方越过。水面冒泡、碎石跳动时尽快离开，看到脚下阴影加深就横移躲落砸。']);});
  const closed = {
    'shape-of-voices': ['目前不能召唤。[[item-roarer]]、[[item-ominous-crown]]、[[item-wailer]]、[[item-cracked-echo-lens]]和[[item-echo-stalactite]]改为在铁砧或铅砧合成。',
      'It cannot be summoned for now. The [[item-roarer]], [[item-ominous-crown]], [[item-wailer]], [[item-cracked-echo-lens]] and [[item-echo-stalactite]] are crafted at an Iron or Lead Anvil instead.'],
    leviathan: ['战斗正在重做，目前不能召唤。', 'The fight is being reworked and cannot be summoned for now.'],
  };
  for (const id of Object.keys(closed)) adapt(id,(row,en)=>{
    row.status=true;
    row.group='暂停开放';
    row.description=en?'Cannot be summoned for now.':'目前不能召唤。';
    row.sections=[[en?'Availability':'开放状态',closed[id][en?1:0]+(en?' The attack list below describes the former fight.':'下方招式仅供查阅旧版战斗。')]];
    row.facts=[];
  });
  adapt('eye-of-cthulhu',(row,en)=>{
    row.title=en?'Eye of Cthulhu':'克苏鲁之眼';
    row.description=en?'Use a Suspicious Looking Eye at night. The fight takes place where it appears.':'夜间使用可疑眼球，原地迎战克苏鲁之眼。';
    row.balance=undefined;
    row.sections=[[en?'Summoning':'如何挑战',row.description+(en?' The item is consumed. The Eye and its servants keep their vanilla stats.':' 成功召唤消耗一个。巨眼与仆从沿用原版数值。')],[en?'Rewards':'奖励',en?'Defeat the Eye to unlock [[item-oculus-starwell-ring]].':'击败后解锁[[item-oculus-starwell-ring]]的合成。']];
  });
}
