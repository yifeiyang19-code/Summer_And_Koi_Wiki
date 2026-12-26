import { readFileSync } from 'node:fs';
import { parseFights } from './fight-format.mjs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
export const bossMoves = { ...parseFights(read('mod-fights.txt')), ...parseFights(read('vanilla-fights.txt')) };
