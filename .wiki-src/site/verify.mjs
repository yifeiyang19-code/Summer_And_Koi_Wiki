import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { actualArt, rarity } from './item-art.mjs';
const portraits = JSON.parse(await readFile('portraits.json', 'utf8'));
Object.assign(portraits, actualArt);
const names = JSON.parse(await readFile('item-localization.json', 'utf8'));
for (const key of ['ScreechCannon', 'SummerTreasureBag', 'AmalgamTreasureBag', 'SummerEulogySummon', 'SurgeCannonball']) assert(/[\u4e00-\u9fff]/.test(names.find(item=>item.key===key).title), 'Chinese name fell back to English: ' + key);
const items = JSON.parse(await readFile('gear-allitems.json', 'utf8'));
const guide = JSON.parse(await readFile('moonrise.json', 'utf8'));
const fixed = new Set(guide.items.map(entry => entry.Name));
assert.equal(fixed.size, 80);
assert.equal(Object.keys(actualArt).length, items.length);
for (const {key,id} of items) {
  assert(actualArt[id], 'Missing icon: ' + id);
  if (fixed.has(key)) {
    assert.deepEqual(actualArt[id].size, [30,30]);
    assert(!actualArt[id].animation && !actualArt[id].surge && !actualArt[id].glow);
  }
}
for (const [id, asset] of Object.entries(portraits)) {
  const path = 'dist/media/' + asset.file;
  await access(path);
  const bytes = await readFile(path);
  assert.equal(bytes.readUInt32BE(16), asset.size[0]);
  assert.equal(bytes.readUInt32BE(20), asset.size[1]);
  if (asset.animation) {
    assert.equal(asset.size[1], asset.frame[3] * asset.animation.frames, id);
    assert(asset.animation.ticksPerFrame > 0, id);
  }
}
let pages = 0, images = 0, links = 0;
for (const locale of ['dist', 'dist/en']) {
  const directory = await readFile(locale+'/items.html','utf8');
  const index = JSON.parse((await readFile(locale+'/search-index.js','utf8')).replace(/^globalThis\.wikiSearchIndex\s*=\s*/, '').trim().replace(/;$/, '') ?? 'null');
  const lang = locale.endsWith('/en');
  const itemIds = index.filter(x=>x.category===(lang?'Equipment and items':'装备与道具')).map(x=>x.id);
  assert.deepEqual(itemIds.sort(),Object.keys(actualArt).sort());
  const weapons = await readFile(locale+'/weapon-catalog.html','utf8');
  for (const page of [directory, weapons]) {
    for (let n=1;n<=7;n++) assert(page.includes('id="weapons-stage-'+n+'"') && page.includes('href="#weapons-stage-'+n+'"'));
    assert(page.includes('class="art-control"'));
  }
  for (const file of (await readdir(locale)).filter(name => name.endsWith('.html'))) {
    const html = await readFile(`${locale}/${file}`, 'utf8'); pages++;
    const id=file.slice(0,-5);
    if(actualArt[id]) {
      assert(directory.includes('href="./'+file+'"'), id);
      assert(html.includes(actualArt[id].file) && html.includes(rarity(id,lang)), id);
      if (actualArt[id].animation) assert(html.includes('--sprite-frames:'+actualArt[id].animation.frames), id);
    }
    const anchors = new Set(Array.from(html.matchAll(/ id="([^"]+)"/g), match => match[1]));
    for (const [, anchor] of html.matchAll(/ href="#([^"]+)"/g)) assert(anchors.has(anchor), `${file}: missing #${anchor}`);
    for (const match of html.matchAll(/(?:src|href)="([^"#]+)"|background-image:url\(([^)]+)\)/g)) {
      const ref = (match[1] ?? match[2]).split('#')[0];
      if (/^(?:https?:|data:|mailto:)/.test(ref)) continue;
      const target = new URL(ref, new URL(`${locale}/${file}`, `file://${process.cwd().replaceAll('\\', '/')}/`));
      await access(target); links++;
      if (ref.includes('media/')) images++;
    }
  }
  const cannon = await readFile(`${locale}/item-screech-cannon.html`, 'utf8');
  assert(cannon.includes('<dd>160</dd>'));
  assert(cannon.includes('class="infobox"')); assert(cannon.includes('id="recipes"'));
  const heart = await readFile(`${locale}/item-heartbreak.html`, 'utf8');
  assert(heart.includes('sprite-animated')); assert(heart.includes('--sprite-frames:48'));
  const plantera = await readFile(`${locale}/plantera.html`, 'utf8');
  assert(plantera.includes('85,345'));
  const summer = await readFile(`${locale}/summer.html`, 'utf8');
  assert(!summer.includes('<p class="status">'));
  const watcher = await readFile(`${locale}/mysterious-watcher.html`, 'utf8');
  assert(watcher.includes('13,366') && watcher.includes('372 × 248'));
  const kiln = await readFile(`${locale}/kiln-thief.html`, 'utf8');
  assert(kiln.includes('item-cold-furnace-bell.html') && kiln.includes('item-hound-bag.html'));
  assert.equal(await readFile(`${locale}/infernal-procession.html`, 'utf8'), kiln);
  assert(index.some(row => row.id === 'kiln-thief' && row.moves.length >= 8));
  assert(!index.some(row => row.id === 'infernal-procession'));
  for (const id of ['shape-of-voices','leviathan']) assert((await readFile(`${locale}/${id}.html`, 'utf8')).includes('<p class="status">'));
  assert(watcher.includes('id="loot"'));
  assert(watcher.includes('href="./item-watcher-treasure-bag.html"'));
  const camera = await readFile(`${locale}/item-watcher-beacon.html`, 'utf8');
  assert(camera.includes('--sprite-frames:12')); assert(camera.includes('id="recipes"'));
}
const report = { itemPagesPerLanguage: items.length, animatedItemSheets: Object.values(actualArt).filter(x=>x.animation).length, movingItems: Object.values(actualArt).filter(x=>x.animation || x.glowAnimation || x.surge).length, pages, localReferencesChecked: links, imageReferencesChecked: images };
await import('node:fs/promises').then(fs=>fs.writeFile('verification.json', JSON.stringify(report,null,2)+'\n'));
console.log(JSON.stringify(report));
