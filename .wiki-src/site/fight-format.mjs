export function parseFights(source) {
  const fights = {};
  let phases, moves;
  for (const rawLine of source.trim().split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('# ')) {
      const id = line.slice(2);
      if (Object.hasOwn(fights, id)) throw new Error('Duplicate fight: ' + id);
      fights[id] = phases = [];
    } else if (line.startsWith('> ')) {
      const [zh, en] = line.slice(2).split('|');
      if (!zh || !en || !phases) throw new Error('Invalid phase: ' + line);
      phases.push({ title: [zh, en], moves: moves = [] });
    } else {
      const cells = line.split('|').map(cell => cell.trim());
      if (cells.length !== 8 || cells.some(cell => !cell) || !moves) throw new Error('Incomplete move: ' + line);
      moves.push({ zh: cells.slice(0, 4), en: cells.slice(4) });
    }
  }
  return fights;
}
