import { staticIndex } from './static-index.mjs';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { articles as coreArticles, categories } from './articles.mjs';
import { encounters } from './encounters.mjs';
import { itemArticles, itemId } from './item-articles.mjs';
import { bossMoves } from './boss-moves.mjs';
import { enemies } from './enemies.mjs';
import { enemyEnglish } from './enemy-english.mjs';
import { gearGuide } from './equipment-effects.mjs';
import { englishArticle } from './english.mjs';
import { currentArticle } from './current-content.mjs';
import { watcherArticles, articleTables as baseTables } from './wiki-tables.mjs';
import { weaponDirectory } from './weapon-periods.mjs';
import { actualArt, inventoryPortrait, rarity } from './item-art.mjs';
import { guideId, moonrise } from './moonrise.mjs';
import { generatorId, fullEntry, generatorList, generatorPanel } from './eel-generator.mjs';
import { catalogArticles, catalogEnglish, catalogTables, stageOf, stageNames, secOf, secNames, subOf, subOrder, itemDetailTables, generatedArticles, generatedPortraits , itemLead , cardNote } from './gear-catalog.mjs';
const articleTables = (id, english) => {
  const base = baseTables(id, english);
  const live = itemDetailTables(id, english, false);
  const recipe = live.find(t => t.id === 'item-recipes');
  if (recipe && base.some(t => t.id === 'recipes')) recipe.id = 'recipes';
  const custom = base.filter(t => !recipe || t.id !== 'recipes');
  return [...custom, ...live.filter(row => !custom.some(t => t.id === row.id)), ...catalogTables(id, english)];
};

import { moonriseIds } from './gear-catalog.mjs';
const root = new URL('./dist/', import.meta.url);
const contentVersion = JSON.parse(readFileSync(new URL('./content-version.json', import.meta.url), 'utf8'));
const portraits = JSON.parse(await readFile(new URL('./portraits.json', import.meta.url), 'utf8'));
const { generatedPortraits: genP } = await import('./gear-catalog.mjs');
for (const [id, p] of Object.entries(genP)) if (!portraits[id]) portraits[id] = p;
Object.assign(portraits, actualArt);
const itemSnapshot = new Map(JSON.parse(await readFile(new URL('./runtime-items.json', import.meta.url), 'utf8'))
  .map(item => [itemId(item.key), item]));
const englishCategories = {
  guides: 'Guides', bosses: 'Bosses', minibosses: 'Minibosses', enemies: 'Enemies',
  items: 'Equipment and items', places: 'Locations', people: 'Characters', events: 'Events',
};
const groups = {
  bosses: ['模组首领与重制战', '特殊世界', '原版首领 · 模组奖励', '暂停开放'],
  minibosses: ['模组事件首领', '撒旦军队', '入侵事件', '南瓜月', '霜月', '地堡与实验室', '天界事件'],
  enemies: ['神社幽魂', '黑雾生物', '桃乐丝的外泄样本', '神社妖怪', '地堡与融合实验室', '战斗中的附属单位'],
  items: ['武器与弹药', '饰品与坐骑', '召唤与探索', '宝藏袋与纪念品', '装饰与音乐盒', '更多游戏物品', '暂停开放'],
};
const englishGroups = {
  '模组首领与重制战': 'Mod and reworked bosses', '特殊世界': 'Special worlds',
  '原版首领 · 模组奖励': 'Vanilla bosses with mod rewards', '暂停开放': 'Unavailable',
  '模组事件首领': 'Mod event bosses', '撒旦军队': 'Old One’s Army', '入侵事件': 'Invasions',
  '地堡与实验室': 'Bunker and Laboratory', '南瓜月': 'Pumpkin Moon', '霜月': 'Frost Moon', '天界事件': 'Lunar Events',
  '神社幽魂': 'Shrine spirits', '黑雾生物': 'Black Mist creatures',
  '桃乐丝的外泄样本': 'Escaped specimens', '神社妖怪': 'Shrine yokai',
  '地堡与融合实验室': 'Bunker and Fusion Laboratory', '战斗中的附属单位': 'Encounter units',
  '武器与弹药': 'Weapons and ammo', '饰品与坐骑': 'Accessories and mounts',
  '召唤与探索': 'Summons and exploration', '宝藏袋与纪念品': 'Treasure bags and collectibles',
  '装饰与音乐盒': 'Decorations and music boxes',
  '更多游戏物品': 'Other items',
};
groups.enemies.push('普通世界敌怪');
englishGroups['普通世界敌怪']='World enemies';
const englishHabitats = {
  '神社幽魂': 'Within the [[shrine]].',
  '黑雾生物': 'Before Hardmode on the surface at night or underground, after [[shape-of-voices]] or [[digger]]. Also appears during [[fog-tide]].',
  '桃乐丝的外泄样本': 'Underground after defeating a mechanical boss in Hardmode, or during [[containment]].',
  '神社妖怪': 'After Plantera at night. Some also join the [[night-parade]].',
  '地堡与融合实验室': 'In or near the Fusion Laboratory or the underground bunker, depending on the enemy.',
  '战斗中的附属单位': 'Spawns as part of an encounter.',
};
const articles = [...watcherArticles, ...coreArticles, ...encounters, ...enemies, ...itemArticles, gearGuide,
  ...catalogArticles.map(entry => ({ ...entry, translation: catalogEnglish[entry.id] })), ...generatedArticles.filter(g => ![...watcherArticles, ...coreArticles, ...encounters, ...enemies, ...itemArticles].some(a => a.id === g.id))];
import { applyFightGuide } from './fight-guide.mjs';
applyFightGuide(articles, bossMoves);
const guide = moonrise(articles, false).entries.at(-1);
const formerIds = new Map([['infernal-procession','kiln-thief'],['shrine-return','item-shrine-gate-charm'],['cherry-spirit-knot','item-cherry-spirit-knot'],['soulflame-sachet','item-soulflame-sachet']]);
guide.translation = moonrise(articles, true).entries.at(-1);
articles.push(guide);
for (const id of Object.keys(portraits)) if (!articles.some(a => a.id === id)) delete portraits[id];
const featured = ['kiln-thief', 'mysterious-watcher', 'digger'];
const homeTopics = {
  guides: ['series-black-mist', 'series-dorothy', 'accessory-catalog', 'weapon-catalog', guideId, 'equipment-effects', 'getting-started'],
  bosses: ['mistbound-moon-lord', 'dungeon-dragon', 'mysterious-watcher', 'sample-18', 'summer'],
  minibosses: ['fog-mother', 'containment-director', 'parade-chief'],
  enemies: ['enemy-triune-wisp'],
  items: ['item-watcher-beacon', 'item-screech-cannon', 'item-heartbreak'],
  places: ['shrine', 'archives'], people: ['bellkeeper', 'dorothy', 'artisan'],
  events: ['fog-tide', 'containment', 'night-parade'],
};

function escape(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function translated(entry) {
  if (entry.category !== 'enemies') return englishArticle(entry);
  const detail = enemyEnglish[entry.id.slice('enemy-'.length)];
  if (!detail || !englishHabitats[entry.group]) throw new Error('Missing enemy translation: ' + entry.id);
  return { ...entry, title: entry.aliases, sections: [
    ['Spawning', englishHabitats[entry.group]], ['Behavior', detail],
  ] };
}

const checks = new Set();
const ids = new Set();
for (const entry of articles) {
  if (ids.has(entry.id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) ||
      !Object.hasOwn(categories, entry.category) || Object.hasOwn(categories, entry.id) ||
      ['index', 'search'].includes(entry.id)) throw new Error('Invalid or duplicate entry: ' + entry.id);
  ids.add(entry.id);
  if (['bosses', 'minibosses'].includes(entry.category)) {
    const phases = bossMoves[entry.id];
    if (!phases?.length || phases.some(phase => !phase.moves.length)) throw new Error('Missing combat phases: ' + entry.id);
  }
  if (entry.category === 'items' && !portraits[entry.id] && !entry.image && !entry.noImage) throw new Error('Missing item image: ' + entry.id);
  if (entry.image) checks.add(entry.image[0]);
}
for (const [id, portrait] of Object.entries(portraits)) {
  if (!ids.has(id)) throw new Error('Image has no matching entry: ' + id);
  for (const form of [portrait, ...(portrait.variants ?? [])]) {
    checks.add(form.file);
    if (form.glow) checks.add(form.glow);
  }
}
for (const file of ['koi-icon.png', 'shrine-night.webp', ...checks]) await access(new URL('media/' + file, root));

async function buildLocale(isEnglish) {
  const language = isEnglish ? 'en' : 'zh-Hans';
  const pageRoot = isEnglish ? new URL('en/', root) : root;
  const shared = isEnglish ? '../' : './';
  const other = isEnglish ? '../' : './en/';
  const labels = isEnglish ? englishCategories : categories;
  const localized = articles.map(entry => fullEntry(currentArticle(isEnglish ? translated(entry) : entry, isEnglish), isEnglish));
  for (const row of localized) if (row.fightGuide) row.fightGuide(row, isEnglish);
  const byId = new Map(localized.map(entry => [entry.id, entry]));
  const manual = staticIndex(isEnglish, labels, byId, portraits);
  const wikiName = isEnglish ? 'Summer and Koi Wiki' : '桃子与锦鲤 Wiki';
  const t = (zh, en) => isEnglish ? en : zh;
  const words = {
    search: t('搜索', 'Search'), home: t('首页', 'Home'),
    unavailable: t('暂停开放', 'Unavailable'),
    attack: t('招式', 'Attacks'),
  };
  const href = id => './' + id + '.html';
  const link = id => {
    id = formerIds.get(id) ?? id;
    if (!byId.has(id)) throw new Error('Unknown article: ' + id);
    return '<a href="' + href(id) + '">' + escape(byId.get(id).title) + '</a>';
  };
  const plain = value => value.replace(/\[\[([a-z0-9-]+)\]\]/g, (_, id) => byId.get(id)?.title ?? id);
  const formatted = value => value.split(/(\[\[[a-z0-9-]+\]\])/g).map(part =>
    part.startsWith('[[') ? link(part.slice(2, -2)) : escape(part)).join('');

  function rich(text) {
    const lines = text.split('\n'), out = [];
    let list = [];
    const flush = () => { if (list.length) out.push('<ul class="section-list">' + list.map(item => '<li>' + formatted(item) + '</li>').join('') + '</ul>'); list = []; };
    for (const line of lines) {
      if (line.startsWith('· ')) list.push(line.slice(2));
      else { flush(); if (line) out.push('<p class="section-text">' + formatted(line) + '</p>'); }
    }
    flush();
    return out.join('');
  }

  function photo(file, alt, lazy = true) {
    return '<img src="' + shared + 'media/' + escape(file) + '" alt="' + escape(alt) +
      '" loading="' + (lazy ? 'lazy' : 'eager') + '">';
  }

  function portrait(entry, decorative = false) {
    const asset = portraits[entry.id];
    if (!asset) return '';
    const alt = decorative ? '' : entry.title + t('的游戏图像', ' in-game art');
    if (actualArt[entry.id]) return inventoryPortrait(entry, asset, decorative, shared+'media/', escape(alt), isEnglish);
    if (!asset.frame) return photo(asset.file, alt);
    const [x, y, w, h] = asset.frame;
    const [width, height] = asset.size;
    return '<span class="sprite-window' + (asset.animation ? ' sprite-animated' : '') + '"' + (decorative ? ' aria-hidden="true"' : ' role="img" aria-label="' + escape(alt) + '"') +
      ' style="' + (asset.animation ? '--sprite-duration:' + asset.animation.frames * asset.animation.ticksPerFrame / 60 + 's;--sprite-frames:' + asset.animation.frames + ';--sprite-end-y:' + asset.animation.frames / (asset.animation.frames - 1) * 100 + '%;' : '') + 'aspect-ratio:' + w + '/' + h + ';background-image:url(' + shared + 'media/' + escape(asset.file) +
      ');background-size:' + width / w * 100 + '% ' + height / h * 100 + '%;background-position:' +
      (width === w ? 0 : x / (width - w) * 100) + '% ' + (height === h ? 0 : y / (height - h) * 100) + '%"></span>';
  }

  function layout(id, title, main, active, description, scripts = '') {
    const navigation = Object.entries(labels).map(([key, label]) =>
      '<a href="' + href(key) + '"' + (active === key ? ' aria-current="page"' : '') + '>' + escape(label) + '</a>').join('');
    const art = main.includes('class="inventory-art"');
    const dynamic = art && /sprite-animated|surge-mark|art-lamp/.test(main);
    if (dynamic) main = main.replace('</h1>', '</h1><div class="art-control" hidden><button type="button"></button></div>');
    if (art) scripts += '<script defer src="' + shared + 'item-art.js"></script>';
    if (id === generatorId) scripts += '<script defer src="' + shared + 'eel-generator.js"></script>';
    return '<!doctype html><html lang="' + language + '"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<meta name="description" content="' + escape(description) + '"><title>' +
      escape(title ? title + ' | ' + wikiName : wikiName) + '</title>' +
      '<link rel="alternate" hreflang="' + t('en', 'zh-Hans') + '" href="' + other + id + '.html">' +
      '<link rel="icon" href="' + shared + 'media/koi-icon.png"><link rel="stylesheet" href="' + shared + 'wiki.css">' +
      (art ? '<link rel="stylesheet" href="' + shared + 'item-art.css">' : '') +
      (id === generatorId ? '<link rel="stylesheet" href="' + shared + 'eel-generator.css">' : '') + '</head><body>' +
      '<a class="skip" href="#main">' + t('跳至正文', 'Skip to content') + '</a>' +
      '<header class="masthead"><div class="frame top"><a class="brand" href="' + href('index') + '">' +
      '<img src="' + shared + 'media/koi-icon.png" alt="" width="40" height="40"><strong>' + wikiName + '</strong></a>' +
      '<div class="header-actions"><form class="search" role="search" action="' + href('search') + '">' +
      '<label for="query">' + t('搜索百科', 'Search the wiki') + '</label><div><input type="search" name="q" id="query" placeholder="' +
      t('例如：交叉封锁、融合之种', 'For example: Cross Lock, Amalgam Seed') +
      '"><button>' + words.search + '</button></div></form>' +
      '<a class="lang-switch" lang="' + t('en', 'zh-Hans') + '" href="' + other + id + '.html">' +
      t('English', '简体中文') + '</a></div></div></header>' +
      '<div class="frame shell"><nav class="site-nav" aria-label="' + t('百科分类', 'Wiki categories') + '"><a href="' + href('index') + '"' +
      (active === 'home' ? ' aria-current="page"' : '') + '>' + words.home + '</a>' + navigation + '<a href="' + href('download') + '"' + (id === 'download' ? ' aria-current="page"' : '') + '>' + t('下载', 'Download') + '</a></nav>' +
      '<main id="main">' + (id === 'index' ? '' : '<a class="back-link" data-back href="' + href('index') + '">' + t('← 返回上一页', '← Back') + '</a>') + main + '</main></div><footer class="frame footer"><span>' +
      t('物品数据 ' + contentVersion.itemVersion + (contentVersion.date ? ' · ' + contentVersion.date : ''), 'Item data ' + contentVersion.itemVersion + (contentVersion.date ? ' · ' + contentVersion.date : '')) +
      '</span><a href="https://summer-and-koi-mod.sovojr.chatgpt.site">' + t('模组专题站', 'Mod website') +
      '</a></footer>' + scripts + '<script defer src="' + shared + 'language.js"></script><script defer src="' + shared + 'back.js"></script></body></html>\n';
  }

  function card(entry) {
    const visual = portrait(entry, true) || (entry.image ? photo(entry.image[0], '', true) : '');
    return '<li><a class="card" href="' + href(entry.id) + '">' + visual + '<div><strong>' +
      escape(entry.title) + '</strong>' + (entry.status ? '<span class="status">' + words.unavailable + '</span>' : '') +
      (entry.description ? '<p>' + escape(plain(entry.description)) + '</p>' : '') + '</div></a></li>';
  }

  function home() {
    const categoryMarkup = Object.entries(labels).map(([id, label]) => {
      return '<li class="category"><h3><a href="' + href(id) + '">' + escape(label) +
        '</a></h3><ul>' + homeTopics[id].map(entry => '<li>' + link(entry) + '</li>').join('') + '</ul></li>';
    }).join('');
    return '<h1>' + wikiName + '</h1><section class="welcome"><div><h2>' +
      t('欢迎来到桃子与锦鲤百科', 'Welcome to the Summer and Koi Wiki') + '</h2><p>' +
      t('查找模组物品的配方和掉落、各阶段首领打法，以及神社与地下设施的探索路线。', 'Look up recipes and drops, boss attacks by phase, and routes through the shrine and underground facilities.') +
      '</p><p>' + link('getting-started') + '</p></div>' +
      photo('shrine-night.webp', t('梦铃神社夜景', 'Yumesuzu Shrine at night'), false) +
      '</section><section class="home-section"><h2>' + t('百科目录', 'Encyclopedia') +
      '</h2><ul class="category-grid">' + categoryMarkup + '</ul></section><section class="home-section"><h2>' +
      t('近期更新', 'Recently updated') + '</h2><ul class="cards feature">' +
      featured.map(id => card(byId.get(id))).join('') + '</ul></section>';
  }

  function combat(entry, phases) {
    if (!phases?.length) return '';
    const phaseTitle = phase => phase.title[isEnglish ? 1 : 0];
    const person = text => isEnglish
      ? text.replace(/\byour\b/g, "the player's").replace(/\bYour\b/g, "The player's").replace(/\byou\b/g, 'the player').replace(/\bYou\b/g, 'The player')
      : text.replace(/你们/g, '玩家').replace(/你/g, '玩家');
    const sentence = text => { text = text.trim(); return !text ? '' : /[。．.!?！？]$/.test(text) ? text : text + (isEnglish ? '.' : '。'); };
    const condRe = isEnglish ? /(?:Below|At|Under|After|Once|When)\b[^,.;]*?\d+%[^,.;]*/i : /[^。，；]*(?:生命|血量)[^。，；]*?\d+%[^。，；]*/;
    return '<section id="attacks" class="attack-list"><h2>' +
      (entry.status ? t('停用前的招式', 'Historical attacks') : words.attack) + '</h2>' +
      '<ul class="group-links">' + phases.map((phase, i) => '<li><a href="#phase-' + (i + 1) + '">' +
        escape(phaseTitle(phase)) + '</a></li>').join('') + '</ul>' +
      phases.map((phase, i) => '<section class="phase" id="phase-' + (i + 1) + '"><h3>' + escape(phaseTitle(phase)) + '</h3><ul class="move-list">' +
        phase.moves.map(move => {
          const [name, tell, effect, note] = isEnglish ? move.en : move.zh;
          const behavior = person(sentence(tell) + (isEnglish ? ' ' : '') + sentence(effect));
          const found = behavior.match(condRe);
          const explicit = /^(条件：|Used: )/.test(note ?? '') ? note.replace(/^(条件：|Used: )/, '') : null;
          const cond = explicit ?? (found ? found[0].trim() : phaseTitle(phase));
          return '<li class="move"><strong>' + escape(name) + '</strong>' + t('：', ': ') + formatted(behavior) +
            '<span class="move-cond">' + t('（释放条件：', ' (Used: ') + formatted(cond) + t('）', ')') + '</span></li>';
        }).join('') + '</ul></section>').join('') + '</section>';
  }

  function balanceTable(parts) {
    const headers = isEnglish ? ['Part', 'Classic life', 'Expert life', 'Master life', 'Life ×', 'Attack ×', 'Defense +'] : ['部位', '普通生命', '专家生命', '大师生命', '生命倍率', '攻击倍率', '额外防御'];
    return '<div class="table-scroll" tabindex="0" role="region" aria-label="' + t('难度数值表', 'Difficulty stats table') +
      '"><table class="stats-table"><thead><tr>' + headers.map(label => '<th scope="col">' + label + '</th>').join('') + '</tr></thead><tbody>' + parts.map(part => '<tr><th scope="row">' + escape(part.label) + '</th>' + [...part.life.map(value => value.toLocaleString('en-US')), part.lifeFactor, part.attackFactor, part.armorBonus].map(value => '<td>' + value + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }

  function dataTable({ id, title, headers, rows, prose, cls, notes, current }) {
    return '<section id="' + id + '"><h2>' + escape(title) + '</h2>' + (notes ?? []).map(note => '<p class="section-text">' + formatted(note) + '</p>').join('') + '<div class="table-scroll" tabindex="0" role="region" aria-label="' + escape(title) +
      '"><table class="data-table' + (prose ? ' prose-table' : '') + (cls ? ' ' + cls : '') + '"><thead><tr>' + headers.map(label => '<th scope="col">' + escape(label) + '</th>').join('') +
      '</tr></thead><tbody>' + rows.map(([name, ...cells], i) => '<tr' + (current === i ? ' class="current-row"' : '') + '><th scope="row">' + formatted(name) + '</th>' +
        cells.map(value => '<td>' + formatted(value) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></section>';
  }

  function dir(list) {
    return '<ul class="directory">' + list.map(entry =>
      '<li><a href="' + href(entry.id) + '">' + portrait(entry, true) +
        '<span>' + escape(entry.title) + (cardNote(entry.id, isEnglish) ? '<small class="item-note">' + escape(cardNote(entry.id, isEnglish)) + '</small>' : '') + '</span></a></li>').join('') + '</ul>';
  }

  const weapons = (entries, typeLink) => weaponDirectory({
    entries, typeLink, stageOf, stageNames, secOf, secNames, en: isEnglish, directory: dir,
  });

  function article(entry) {
    const fields = [...(entry.facts ?? [])];
    if (actualArt[entry.id]) fields.push([t('稀有度', 'Rarity'), rarity(entry.id, isEnglish)]);
    if (moonriseIds.has(entry.id)) fields.push([t('配装', 'Guide'), '[['+guideId+']]']);
    const snapshot = itemSnapshot.get(entry.id);
    if (!entry.status && snapshot && !fields.some(([label]) => label === t('类型', 'Type'))) {
      const kind = snapshot.accessory ? t('饰品', 'Accessory') : snapshot.ammo > 0 ? t('弹药', 'Ammo') :
        snapshot.damage > 0 ? t('武器', 'Weapon') : null;
      if (kind) fields.unshift([t('类型', 'Type'), kind]);
    }
    const facts = fields.map(([label, value]) => '<div><dt>' + escape(label) +
      '</dt><dd>' + formatted(value) + '</dd></div>').join('');
    const attacks = combat(entry, bossMoves[entry.id]);
    const tables = articleTables(entry.id, isEnglish);
    const tocLinks = [
      ...entry.sections.map(([title], i) => ['section-' + (i + 1), title]),
      ...tables.map(({ id, title }) => [id, title]),
      ...(attacks ? [['attacks', entry.status ? t('停用前的招式', 'Historical attacks') : words.attack]] : []),
    ];
    const toc = tocLinks.length > 1 ? '<nav class="toc" aria-label="' + t('目录', 'Contents') + '"><strong>' + t('目录', 'Contents') +
      '</strong><ol>' + tocLinks.map(([id, title]) => '<li><a href="#' + id + '">' + escape(title) + '</a></li>').join('') + '</ol></nav>' : '';
    const intro = entry.id === 'weapon-catalog'
      ? '<h2>' + t('武器与弹药 · 按获取时期', 'Weapons and ammo by stage') + '</h2>' +
        weapons(localized.filter(e => e.category === 'items' && e.group === '武器与弹药'), '#weapon-types') +
        '<h2 id="weapon-types">' + t('按职业与种类', 'By class and type') + '</h2>' +
        '<nav aria-label="' + t('职业与种类目录', 'Class and type index') + '"><ul class="group-links">' + tocLinks.map(([id, title]) =>
          '<li><a href="#' + id + '">' + escape(title) + '</a></li>').join('') + '</ul></nav>'
      : toc;
    const lead = [guideId,generatorId].includes(entry.id) ? entry.description : entry.category === 'items' ? itemLead(entry.id, isEnglish, entry.title) : '';
    const sections = (lead ? '<p class="section-text item-lead">' + formatted(lead) + '</p>' : '') + entry.sections.map(([title, text, group], i) => '<section id="section-' + (i + 1) + '"><h2>' +
      escape(title) + '</h2>' + (i === 0 && entry.balance ? balanceTable(entry.balance) : '') + rich(text) +
      (entry.id === generatorId && i===4 ? generatorList(isEnglish,shared,escape) : '') +
      (entry.id === guideId ? dir(group.map(item=>byId.get(item))) : '') + '</section>').join('');
    const art = portraits[entry.id] ? '<figure class="portrait">' + portrait(entry) +
      (entry.id === generatorId ? generatorPanel(isEnglish,shared,escape) : '') + '<figcaption>' +
        (portraits[entry.id].medal ? t('模组胜利奖章上的形象', 'Artwork from the mod’s victory medal') :
          portraits[entry.id].preview ? t('造型预览', 'Design preview') : t('游戏内贴图', 'In-game sprite')) + '</figcaption></figure>' : '';
    const scene = entry.image ? '<figure class="scene">' + photo(entry.image[0], isEnglish ? entry.image[2] ?? entry.title : entry.image[1]) + '<figcaption>' +
      escape(isEnglish ? entry.image[2] ?? 'In-game image' : entry.image[1]) + '</figcaption></figure>' : '';
    const infobox = art || facts ? '<aside class="infobox" aria-label="' + t('条目资料', 'Article data') + '"><h2>' + escape(entry.title) +
      '</h2>' + art + (facts ? '<dl class="facts">' + facts + '</dl>' : '') + '</aside>' : '';
    const reference = entry.group === '原版首领 · 模组奖励' ? '<p class="further-reading">' +
      '<a href="https://terraria.wiki.gg/wiki/Bosses">' + t('原版资料 · Terraria Wiki', 'Vanilla reference · Terraria Wiki') + '</a></p>' : '';
    return '<article><p class="breadcrumb"><a href="' + href('index') + '">' + words.home + '</a> / <a href="' + href(entry.category) + '">' +
      escape(labels[entry.category]) + '</a></p><h1>' + escape(entry.title) + '</h1>' +
      (entry.status ? '<p class="status">' + words.unavailable + '</p>' : '') +
      '<div class="article-intro">' + infobox + '<div class="summary">' +
      intro +
      '</div></div>' + scene + sections + tables.map(dataTable).join('') + attacks + reference +
      '<p class="category-footer">' + t('分类', 'Category') + ' · <a href="' + href(entry.category) + '">' +
      escape(labels[entry.category]) + '</a></p></article>';
  }

  function category(id, label, entries) {
    const heading = '<h1>' + escape(label) + '</h1>';
    if (!groups[id]) return heading + '<ul class="cards">' + entries.map(card).join('') + '</ul>';
    const defaults = { bosses: '模组首领与重制战', items: '饰品与坐骑' };
    const lists = groups[id].map((title, i) => ({
      title: isEnglish ? englishGroups[title] : title,
      anchor: 'group-' + (i + 1),
      entries: entries.filter(entry => (entry.group ?? (entry.status ? '暂停开放' : defaults[id])) === title),
    })).filter(group => group.entries.length);
    if (lists.reduce((sum, group) => sum + group.entries.length, 0) !== entries.length) throw new Error('Ungrouped article in ' + id);
    const jumper = lists.map(({ anchor, title, entries }) => '<li><a href="#' + anchor + '">' +
      escape(title) + ' <span>' + entries.length + '</span></a></li>').join('');
    const note = id === 'items' ? '<p class="lede">' + [ 'weapon-catalog', 'accessory-catalog', guideId, 'series-black-mist', 'series-dorothy', 'equipment-effects' ].map(link).join(' · ') + '</p>' : '';
    return heading + note + '<ul class="group-links">' + jumper + '</ul>' + lists.map(group => {
      let listing;
      if (id === 'items' && group.anchor === 'group-1') {
        listing = weapons(group.entries, href('weapon-catalog') + '#weapon-types');
      } else if (id === 'items' && group.entries.some(entry => stageOf.has(entry.id))) {
        const buckets = [1, 2, 3, 4, 5, 6, 7, 0].map(n => [n, group.entries.filter(entry => (stageOf.get(entry.id) ?? 0) === n)]).filter(([, list]) => list.length);
        const secOrder = Object.keys(secNames);
        const bySec = list => {
          // 饰品分到细类（近战 · 真近战 等），其余按大类。
          const keyOf = entry => subOf.has(entry.id) ? 'sub:' + subOf.get(entry.id)[0] : (secOf.get(entry.id) ?? '');
          const rank = k => !k ? 999 : k.startsWith('sub:') ? subOrder.indexOf(k.slice(4)) : 500 + secOrder.indexOf(k);
          const label = k => !k ? t('其他', 'Other') : k.startsWith('sub:') ? subOf.get(list.find(entry => keyOf(entry) === k).id)[1][isEnglish ? 1 : 0] : secNames[k][isEnglish ? 1 : 0];
          const keys = [...new Set(list.map(keyOf))].sort((a, b) => rank(a) - rank(b));
          if (keys.length < 2 && !keys[0]) return dir(list);
          return keys.map(k => { const sub = list.filter(entry => keyOf(entry) === k);
            return '<h4 class="sec-head">' + escape(label(k)) + ' <span>' + sub.length + '</span></h4>' + dir(sub); }).join('');
        };
        listing = buckets.map(([n, list]) => '<h3 class="stage-head">' + escape(n ? stageNames[n][isEnglish ? 1 : 0] : t('其他', 'Other')) +
          ' <span>' + list.length + '</span></h3>' + bySec(list)).join('');
      } else listing = ['items', 'enemies'].includes(id) ? dir(group.entries) : '<ul class="cards">' + group.entries.map(card).join('') + '</ul>';
      return '<section class="home-section" id="' + group.anchor + '"><h2>' + escape(group.title) + '</h2>' + listing + '</section>';
    }).join('');
  }

  await mkdir(pageRoot, { recursive: true });
  const pages = new Map([['index', layout('index', '', home(), 'home', wikiName)]]);
  for (const [id, label] of Object.entries(labels)) {
    pages.set(id, layout(id, label, category(id, label, [...localized,...manual.entries].filter(entry => entry.category === id && !formerIds.has(entry.id))), id, label));
  }
  for (const entry of localized) pages.set(entry.id, layout(entry.id, entry.title, article(entry), entry.category, plain(entry.description)));
  for (const [old, current] of formerIds) pages.set(old, pages.get(current));
  pages.set('search', layout('search', words.search, '<h1>' + words.search + '</h1><p id="search-status" role="status">' +
    t('输入名称、招式或关键词。', 'Enter a name, attack, or keyword.') +
    '</p><ul id="search-results" class="cards"></ul>', '', words.search,
    '<script defer src="./search-index.js"></script><script defer src="' + shared + 'search.js"></script>'));

  const index = localized.map((entry, i) => ({
    fishModels:entry.fishModels,
    id: entry.id, title: entry.title, category: labels[entry.category], description: plain(entry.description),
    aliases: isEnglish ? articles[i].title + ' ' + (entry.aliases ?? '') : (entry.aliases ?? ''),
    moves: (bossMoves[entry.id] ?? []).flatMap(phase => phase.moves.flatMap(move => [move.zh[0], move.en[0]])),
    body: plain([...entry.sections.flat(), ...(entry.facts ?? []).flat(), ...articleTables(entry.id, isEnglish).flatMap(table => [table.title, ...table.rows.flat()]), ...(entry.balance ?? []).flatMap(part => [part.label, ...part.life.map(String)]), ...(bossMoves[entry.id] ?? []).flatMap(phase =>
      phase.moves.flatMap(move => isEnglish ? move.en.slice(1) : move.zh.slice(1)))].join(' ')),
  })).filter(entry => !formerIds.has(entry.id));
  index.push(...manual.search);
  await Promise.all([
    ...Array.from(pages, ([id, html]) => writeFile(new URL(id + '.html', pageRoot), html)),
    writeFile(new URL('search-index.js', pageRoot), 'globalThis.wikiSearchIndex = ' + JSON.stringify(index, null, 2) + ';\n'),
  ]);
  console.log(language + ': ' + pages.size + ' pages, ' + localized.length + ' entries.');
}
await Promise.all([buildLocale(false), buildLocale(true)]);
// Hand-written pages (download, config, event pages, ...) live in static/ and are copied over the build.
{
  const { cp, access: exists } = await import('node:fs/promises');
  const staticRoot = new URL('static/', import.meta.url);
  await exists(staticRoot);
  await cp(staticRoot, root, { recursive: true, filter: f => !String(f).endsWith('infernal-procession.html') });
  console.log('static pages copied');
}
