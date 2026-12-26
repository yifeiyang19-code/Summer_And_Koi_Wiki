import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(name, root), 'utf8'));
const runtime = await read('runtime-items.json');
const oldRows = await read('gear-catalog.json');
if (!oldRows.some(row => row.key === 'TidemoonTerrasparkBoots')) oldRows.push({
  key: 'TidemoonTerrasparkBoots', kind: 'accessory', sec: 'move', sub: 'move-speed',
  period: 5, expert: false, tags: ['defense'],
});
const retired = new Set((await read('retired-content.json')).itemKeys);
const byName = new Map(runtime.map(item => [item.key, item]));
if (byName.size !== runtime.length) throw new Error('Runtime item names must be unique. Export ModItem.Name, not CLR class names.');
const rows = [];
for (const row of oldRows) {
  if (retired.has(row.key)) continue;
  const matches = byName.has(row.key) ? [byName.get(row.key)] : runtime.filter(item => item.classKey === row.key);
  for (const item of matches) {
    rows.push({ ...row, key: item.key, zh: item.title, en: item.english,
      ztip: item.tooltip, etip: item.englishTooltip });
  }
}
const included = new Set(rows.map(row => row.key));
// New accessories must be assigned deliberately before publishing the index.
const missing = runtime.filter(item => item.accessory && !included.has(item.key));
if (missing.length) throw new Error('Unclassified accessories: ' + missing.map(item => item.key).join(', '));
if (included.size !== rows.length) throw new Error('Duplicate equipment rows');
await writeFile(new URL('gear-catalog.json', root), JSON.stringify(rows, null, 1) + '\n');
console.log(JSON.stringify({ catalogRows: rows.length, accessories: rows.filter(row => row.kind === 'accessory').length }));
