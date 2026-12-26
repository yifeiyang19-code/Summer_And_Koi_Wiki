const index = globalThis.wikiSearchIndex;
const isEnglish = document.documentElement.lang === 'en';

const query = new URLSearchParams(location.search).get('q')?.trim() ?? '';
document.querySelector('#query').value = query;
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
}

if (query) {
  const normalizedQuery = normalize(query);
  const words = query.toLowerCase().split(/\s+/).map(normalize);
  const matches = index.map(entry => {
    const title = normalize(entry.title);
    const alias = normalize(entry.aliases);
    const detail = normalize(entry.category + ' ' + entry.description + ' ' + entry.body + ' ' + (entry.fishModels?.flat().join(' ') ?? ''));
    const moves = (entry.moves ?? []).map(normalize);
    const exact = title === normalizedQuery || alias === normalizedQuery ? 100 : moves.includes(normalizedQuery) ? 60 : 0;
    const ranks = words.map(word => title.includes(word) ? 4 : alias.includes(word) ? 3 :
      moves.some(move => move.includes(word)) ? 2 : detail.includes(word) ? 1 : 0);
    return { entry, score: ranks.every(Boolean) ? exact + ranks.reduce((sum, rank) => sum + rank, 0) : 0 };
  }).filter(match => match.score).sort((a, b) => b.score - a.score);

  if (isEnglish) {
    status.textContent = matches.length
      ? matches.length + (matches.length === 1 ? ' result' : ' results')
      : 'No results for “' + query + '”. Try a shorter keyword.';
  } else {
    status.textContent = matches.length
      ? '找到 ' + matches.length + ' 个条目'
      : '没有找到「' + query + '」相关的条目。试试更短的关键词。';
  }
  for (const { entry } of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.className = 'card result';
    link.href = './' + entry.id + '.html';
    const title = document.createElement('strong');
    title.textContent = entry.title;
    const description = document.createElement('p');
    description.textContent = entry.description ? entry.category + ' · ' + entry.description : entry.category;
    link.append(title, description);
    if (entry.fishModels) {
      const matched = entry.fishModels.filter(([n,roman,zh,en,effect])=>{
        const code=normalizedQuery.replace(/^type|^第|型号$|型$/g,'');
        if (/^[ivxl]+$/.test(code)) return normalize(roman)===code;
        if (/^\d+$/.test(code)) return String(n)===code;
        return normalize(zh+en+effect).includes(normalizedQuery);
      });
      if (matched.length===1) link.href += '#model-'+matched[0][0];
      if (matched.length>0 && matched.length<=4)
        description.textContent=matched.map(([n,roman,zh,en,effect])=>roman+' · '+(isEnglish?en:zh+' ('+en+')')+' · '+effect).join(' / ');
    }
    item.append(link);
    results.append(item);
  }
}
