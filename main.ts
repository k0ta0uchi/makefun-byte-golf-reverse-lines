import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR;
const output = process.env.MAKEFUN_OUTPUT_DIR;
const [name] = readdirSync(input);
const lines = readFileSync(input + '/' + name, 'utf8').split('\n');
lines.at(-1) || lines.pop();
writeFileSync(output + '/' + name.slice(0, -2) + 'out', lines.length ? lines.map((line) => [...line].reverse().join('')).join('\n') + '\n' : '');
