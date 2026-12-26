import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const ids = ['item-sample18-optic-key', 'item-guardian91-track-coupler', 'item-arsenal99-ignition-core', 'item-carrier-recognition-terminal'];
const portraits = JSON.parse(await readFile('portraits.json', 'utf8'));
let checks = 0;
for (const locale of ['dist', 'dist/en']) {
  const html = await readFile(`${locale}/items.html`, 'utf8');
  for (const id of ids) {
    const row = html.match(new RegExp('<a href="\\./' + id + '\\.html">([\\s\\S]*?)</a>'));
    assert(row?.[1].includes('sprite-window sprite-animated'), `${locale}: missing cropped sprite ${id}`);
    assert(!row[1].includes('<img'), `${locale}: full atlas used as icon ${id}`);
    assert(row[1].includes('--sprite-frames:12'), `${locale}: wrong animation length ${id}`);
    const asset = portraits[id];
    assert.equal(asset.size[1], asset.frame[3] * 12, id);
    assert(asset.frame[2] / asset.frame[3] > .9, `${id}: icon collapsed to vertical strip`);
    const detail = await readFile(`${locale}/${id}.html`, 'utf8');
    assert(detail.includes('--sprite-frames:12'), `${locale}: detail has no frame crop ${id}`);
    checks += 6;
  }
}
const css = await readFile('dist/wiki.css', 'utf8');
assert(css.includes('prefers-reduced-motion') && css.includes('.sprite-animated { animation: none; }'));
console.log(`PASS: ${checks + 1} summon icon checks; four 12-frame icons cropped correctly in both languages.`);
