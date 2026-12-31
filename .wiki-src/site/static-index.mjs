// Include the hand-written guides in the same directories and bilingual search as generated articles.
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('./static/', import.meta.url);
const plain = html => html.replace(/<[^>]*>/g, ' ').replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (_, entity) => {
  const named = { amp:'&', quot:'"', apos:"'", lt:'<', gt:'>', nbsp:' ' };
  return named[entity] ?? String.fromCodePoint(entity[1]==='x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1)));
}).replace(/\s+/g,' ').trim();

function page(file, english) {
  const html = readFileSync(new URL((english ? 'en/' : '') + file, root), 'utf8');
  const title = plain(html.match(/<h1>(.*?)<\/h1>/s)?.[1] ?? '');
  const nav = html.match(/<a href="\.\/([\w-]+)\.html" aria-current="page"/)?.[1];
  const description = plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const body = plain(html.match(/<h1>.*?<\/h1>(.*?)<\/main>/s)?.[1] ?? '');
  const img = html.match(/<figure class="portrait"><img src="(?:\.\.?\/)?media\/([^"]+)"/)?.[1];
  if (!title || !nav || !body) throw new Error('Incomplete static article ' + file);
  // These are overviews and installation instructions. Item search counts only inventory entries.
  const category = ['items','download'].includes(nav) ? 'guides' : nav;
  const id = file.slice(0, -5);
  let group;
  if (category==='minibosses') group='模组事件首领';
  if (category==='enemies') group = /^enemy-(tidemoon-|stitched-colossus)/.test(id) ? '战斗中的附属单位' : '普通世界敌怪';
  return {id, title, category, group, description:description===title?'':description, body, img};
}

const files = english => readdirSync(english ? new URL('en/', root) : root)
  .filter(file=>file.endsWith('.html') && file!=='infernal-procession.html').sort();
const names = files(false);
if (JSON.stringify(names)!==JSON.stringify(files(true))) throw new Error('Static locale files differ');
const pairs = names.map(file => {
  const pair = [page(file,false), page(file,true)];
  if (pair[0].category!==pair[1].category) throw new Error('Static locale categories differ for '+file);
  return pair;
});

export function staticIndex(english, labels, byId, portraits) {
  const entries = [], search = [];
  for (const pair of pairs) {
    const row = pair[Number(english)];
    const {id, title, category, description, body, img} = row;
    if (byId.has(id)) continue;
    if (!labels[category]) throw new Error('Unknown static section '+category);
    if (img && !portraits[id]) portraits[id]={file:img};
    entries.push(row);
    search.push({id,title,category:labels[category],description,body,moves:[],aliases:pair[Number(!english)].title});
  }
  return { entries, search };
}
