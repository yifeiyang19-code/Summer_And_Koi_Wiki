import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const overrides=JSON.parse(await readFile('item-art-overrides.json','utf8'));
const portraits=JSON.parse(await readFile('portraits.json','utf8'));
let checked=0;
for(const [id,entry] of Object.entries(overrides)){
  if(!portraits[id])continue;
  const bytes=await readFile(entry.file),display=await readFile('dist/media/'+portraits[id].file);
  const hash=b=>createHash('sha256').update(b).digest('hex').toUpperCase();
  assert.equal(hash(bytes),entry.sha256,`${id}: canonical art hash`);
  assert.equal(hash(display),entry.sha256,`${id}: output reverted to old art`);
  assert.equal(bytes.readUInt32BE(16),portraits[id].size[0],`${id}: width`);
  assert.equal(bytes.readUInt32BE(20),portraits[id].size[1],`${id}: height`);
  checked+=4;
}
console.log(`PASS: ${checked} canonical game-art override checks`);
