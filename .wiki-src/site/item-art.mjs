import {readFileSync} from 'node:fs';

const load = name => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
export const actualArt = load('./inventory-art.json');
const records = load('./gear-allitems.json');
const properties = load('./gear-itemdata.json');
const byId = new Map(records.map(row => [row.id, row.key]));
const names = {
  Gray: ['灰色','Gray'], White: ['白色','White'], Blue: ['蓝色','Blue'], Green: ['绿色','Green'],
  Orange: ['橙色','Orange'], LightRed: ['浅红色','Light red'], Pink: ['粉色','Pink'],
  LightPurple: ['浅紫色','Light purple'], Lime: ['青柠色','Lime'], Yellow: ['黄色','Yellow'],
  Cyan: ['青色','Cyan'], Red: ['红色','Red'], Purple: ['紫色','Purple'], PaleYellow: ['淡黄色','Pale yellow'],
  Expert: ['专家 · 彩虹色','Expert · rainbow'], Master: ['大师 · 火红色','Master · fiery red'],
};
export function rarity(id, en) {
  const key = byId.get(id);
  if (!key) return null;
  if (key === 'TidemoonCore') return en ? 'Highest rarity among the three component weapons' : '取三把素材武器中最高的稀有度';
  const rare = properties[key]?.stats?.rare;
  if (!names[rare]) throw Error('Unmapped item rarity ' + key + ': ' + rare);
  return names[rare][Number(en)];
}

function icon(asset, small, prefix, alt, accessible, hidden) {
  const [x,y,w,h] = asset.frame ?? [0,0,...asset.size];
  const [width,height] = asset.size;
  const max = Math.max(w,h);
  const factor = small ? (max <= 22 ? 2 : Math.min(1,44/max)) : Math.max(1,Math.min(5,Math.floor(144/max)));
  const fit = Math.min(factor, (small ? 44 : 144)/max);
  const dw = Math.round(w*fit), dh = Math.round(h*fit);
  const style = '--art-w:'+dw+'px;--art-h:'+dh+'px';
  const decor = accessible ? 'role="img" aria-label="'+alt+'"' : 'aria-hidden="true"';
  function layer(file, anim, overlay) {
    const cls = (overlay ? 'art-light' : 'sprite-window') + (anim ? ' sprite-animated' : '');
    const count = anim?.frames ?? 1;
    const phase = anim?.phase ?? 0;
    const source = overlay && asset.glowAnimation ? [w,h*count] : [width,height];
    const ticks = anim?.ticks?.reduce((a,b)=>a+b,0) ?? count * (anim?.ticksPerFrame ?? 1);
    const settings = [
      'background-image:url('+prefix+file+')',
      'background-size:'+Math.round(dw*source[0]/w)+'px '+Math.round(dh*source[1]/h)+'px',
      '--art-x:'+(-Math.round(dw*x/w))+'px',
      '--art-y:'+(-Math.round(dh*y/h))+'px',
      '--dy:'+(-count*dh)+'px',
    ];
    if (anim) settings.push('--sprite-duration:'+ticks/60+'s','--sprite-frames:'+count,'--delay:'+(-phase*ticks/count/60)+'s');
    return '<span class="'+cls+'" style="'+settings.join(';')+'"'+
      (anim?.ticks ? ' data-ticks="'+anim.ticks.join(',')+'"' : '')+'></span>';
  }
  const glow = asset.glow ? layer(asset.glow,asset.glowAnimation ?? asset.animation,true) : '';
  const pulse = asset.glowPulse;
  const lit = pulse ? '<span class="art-pulse" style="--low:'+(pulse.base-pulse.amplitude)+';--high:'+(pulse.base+pulse.amplitude)+';--pulse:'+(Math.PI/pulse.speed)+'s">'+glow+'</span>' : glow;
  const spark = asset.surge ? '<canvas class="surge-mark" aria-hidden="true" width="'+w+'" height="'+h+
    '" data-path="'+asset.surge.motion+'" data-cycle="'+asset.surge.cycle+'" data-count="'+(asset.surge.endless?4:3)+
    '" data-color="'+(asset.surge.remnant?'violet':'green')+'"></canvas>' : '';
  const light = asset.lamp;
  const lamp = light ? '<span class="art-lamp" style="left:'+light.x/32*100+'%;top:'+light.y/32*100+
    '%;--dot:'+dw/32+'px;--rgb:'+light.rgb.join(' ')+';--pulse:'+(Math.PI/light.speed)+'s;--low:'+
    (light.base-light.amplitude)+';--high:'+(light.base+light.amplitude)+'"></span>' : '';
  const badge = asset.badge && !small ? '<img id="fish-badge" alt="" src="'+prefix+asset.badge+'">' : '';
  return '<span class="art-piece" style="'+style+'" '+decor+(hidden?' hidden':'')+'>'+
    layer(asset.file, asset.animation, false)+lit+spark+lamp+badge+'</span>';
}

export function inventoryPortrait(entry, asset, small, prefix, alt, en) {
  const variants = small ? [] : asset.variants ?? [];
  const list = [asset, ...variants];
  const name = a => en ? a.en : a.zh;
  const select = variants.length ? '<label class="art-form">'+(en?'Form':'形态')+
    '<select>'+list.map((a,i)=>'<option value="'+i+'">'+name(a)+'</option>').join('')+'</select></label>' : '';
  return '<span class="inventory-art">'+list.map((a,i)=>icon(a,small,prefix,alt,!small,i>0)).join('')+select+'</span>';
}
