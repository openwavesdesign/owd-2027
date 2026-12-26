// Lists which photos are in place and which are still missing. Run: npm run photos
import { readdirSync, readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/site.ts', import.meta.url), 'utf8');
const wanted = [...source.matchAll(/'([\w-]+)': \{ alt: .*?shot: '(.*?)' \}/g)];
const have = readdirSync(new URL('../src/assets/photos/', import.meta.url)).map((f) => f.replace(/\.[^.]+$/, ''));
for (const [, name, shot] of wanted) console.log(`${have.includes(name) ? 'Ready  ' : 'Missing'}  ${name}  (${shot})`);
