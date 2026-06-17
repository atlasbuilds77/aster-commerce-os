import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('output');
fs.mkdirSync(outDir, { recursive: true });
const output = execFileSync('stripe', ['projects', 'catalog'], { encoding: 'utf8' });
const out = path.join(outDir, 'stripe-projects-catalog.txt');
fs.writeFileSync(out, output);
console.log(`catalog=${out}`);
