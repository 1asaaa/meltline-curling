import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let fail = 0;
const check = (name, ok) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fail++; };
const htmlPath = join(root, 'game', 'index.html');
check('game/index.html exists', existsSync(htmlPath));
const html = readFileSync(htmlPath, 'utf8');
check('no external URLs (http/https/src=/link)', !/https?:\/\/|<link|src\s*=\s*["'](?!data:)/i.test(html));
check('no fetch/XHR', !/fetch\(|XMLHttpRequest/.test(html));
for (const s of ['MELTLINE CURLING','10 ends','HAMMER','SCOREBOARD','SWEEP','meltAt','scoreEnd','aiPlan','demo','HOG LINE','FREE GUARD ZONE','BUTTON'])
  check('contains: ' + s, html.includes(s));
for (const f of ['1-title-sheet.jpg','2-meltline-bend.jpg','3-house-battle.jpg','4-ai-aim.jpg']) {
  const p = join(root, 'screenshots', f);
  check('screenshot ' + f + ' exists and <256KiB', existsSync(p) && statSync(p).size < 256 * 1024);
}
check('README.md exists', existsSync(join(root, 'README.md')));
check('LICENSE has SPDX MIT', readFileSync(join(root, 'LICENSE'), 'utf8').includes('SPDX-License-Identifier: MIT'));
console.log(fail ? fail + ' FAILURES' : 'ALL CHECKS PASSED');
process.exit(fail ? 1 : 0);
