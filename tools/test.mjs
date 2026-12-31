import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let fail = 0;
const check = (name, ok) => { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fail++; };
const htmlPath = join(root, 'game', 'index.html');
check('game/index.html exists', existsSync(htmlPath));
const html = readFileSync(htmlPath, 'utf8');
check('no external URLs (http/https/src=/link)', !/https?:\/\/|<link|src\s*=\s*["'](?!data:)/i.test(html));
check('no fetch/XHR', !/fetch\(|XMLHttpRequest/.test(html));
for (const s of ['MELTLINE CURLING', '10 ends', '16 stones', '24 challenges', 'HAMMER', 'SCOREBOARD',
  'SWEEP', 'meltAt', 'scoreEnd', 'aiPlan', 'demo', 'HOG LINE', 'FREE GUARD ZONE', 'BUTTON',
  'CHALLENGES', 'HIJACK THE LINE', 'DOUBLE TAKEOUT', 'challengeSuccess', 'loadChallenge',
  'BENDS', 'HIJACKS', '24 CHALLENGES', '3 RINKS', 'AURORA NIGHT', 'EMBER DUSK', 'STEAL THE HIGHWAY', 'THE MASTERPIECE', 'SWEEP ONCE', 'BEND! +1', 'HIJACKED LINE'])
  check('contains: ' + s, html.includes(s));
for (const f of ['1-title-sheet.jpg', '2-meltline-bend.jpg', '3-challenge-mode.jpg', '4-ai-aim.jpg']) {
  const p = join(root, 'screenshots', f);
  check('screenshot ' + f + ' exists and <256KiB', existsSync(p) && statSync(p).size < 256 * 1024);
}
check('README.md exists', existsSync(join(root, 'README.md')));
const readme = readFileSync(join(root, 'README.md'), 'utf8');
check('README title has 24 challenges', readme.includes('24 challenges'));
check('README documents challenge mode + demo states', readme.includes('Challenge mode') && readme.includes('#demo3'));
check('LICENSE has SPDX MIT', readFileSync(join(root, 'LICENSE'), 'utf8').includes('SPDX-License-Identifier: MIT'));

// ---- logic simulation: run the inline script with DOM stubs ----
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const timers = [];
const ctxStub = new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => {}), set: () => true });
const sandbox = {
  console, performance, Math, JSON,
  setTimeout: (fn) => { timers.push(fn); return timers.length; },
  requestAnimationFrame: () => {},
  location: { hash: '' },
  document: {
    getElementById: () => ({ getContext: () => ctxStub, addEventListener: () => {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }) }),
    querySelectorAll: () => [],
  },
};
sandbox.window = { addEventListener: () => {}, AudioContext: undefined };
vm.createContext(sandbox);
vm.runInContext(script + `
;globalThis.__t = { CHALLENGES, loadChallenge, challengeSuccess, throwStone, stepPhysics,
  cleanupAndNext, addStone, resetMatch, scoreEnd,
  get s() { return { chalIdx, chalDone: [...chalDone], chalTries: [...chalTries],
    chalThrowsLeft, phase, bendsEnd: [...bendsEnd], hijacksEnd, bendsThrow, hijackThrow,
    stones: stones.map(x => ({...x})), meltLen: melt.length, msg, stoneNo, scores: [...scores] }; },
  setBendsThrow(v) { bendsThrow = v; }, setHijack(v) { hijackThrow = v; } };`, sandbox);
const T = sandbox.__t;
const flushTimers = () => { while (timers.length) timers.shift()(); };
function slideToStop() { let any = true, guard = 0; while (any && guard++ < 4000) any = T.stepPhysics(1 / 60); }

check('24 challenges defined', T.CHALLENGES.length === 24);
check('every challenge has name/goal/throws/type',
  T.CHALLENGES.every(c => c.name && c.goal && c.throws >= 1 && c.type));
check('challenge types cover draw/takeout/double/bend/hijack/freeze/count',
  ['button', 'closest', 'clearStay', 'clear', 'bendHouse', 'hijackClosest', 'freeze', 'count']
    .every(t => T.CHALLENGES.some(c => c.type === t)));

// each challenge loads a sane preset without crashing
let loadOk = true;
for (let i = 0; i < 24; i++) { T.loadChallenge(i); const s = T.s;
  if (s.chalIdx !== i || s.phase !== 'aim' || s.chalThrowsLeft !== T.CHALLENGES[i].throws) loadOk = false; }
check('all 24 challenges load (aim phase, throws set)', loadOk);

// success judgement: challenge 1, red on the button
T.loadChallenge(0); T.addStone(0, 855, 360);
check('button challenge succeeds with red on button', T.challengeSuccess() === true);
T.loadChallenge(0); T.addStone(0, 600, 360);
check('button challenge fails with red short', T.challengeSuccess() === false);
// double takeout judgement
T.loadChallenge(4);
check('double takeout not done while yellows in house', T.challengeSuccess() === false);
// hijack judgement needs the hijack flag AND closest
T.loadChallenge(6); T.addStone(0, 858, 362);
check('hijack challenge fails without riding the line', T.challengeSuccess() === false);
T.setHijack(true);
check('hijack challenge succeeds after hijack + closest', T.challengeSuccess() === true);

// full throw flow: a draw at the button in challenge 1 completes and advances
T.loadChallenge(0);
T.throwStone(0, 0, 53, 0); slideToStop(); T.cleanupAndNext();
check('draw throw completes challenge 1', T.s.chalDone[0] === true);
flushTimers();
check('auto-advances to next incomplete challenge', T.s.chalIdx === 1 && T.s.phase === 'aim');

// failed throw retries the same challenge and counts the try
T.loadChallenge(0);
T.throwStone(0, -0.25, 30, 0); slideToStop(); T.cleanupAndNext();
check('failed throw enters retry pause', T.s.phase === 'between');
flushTimers();
check('retry reloads same challenge, try counted', T.s.chalIdx === 0 && T.s.chalTries[0] === 1 && T.s.phase === 'aim');

// two-throw challenge keeps playing after first miss
T.loadChallenge(8);
T.throwStone(0, -0.25, 30, 0); slideToStop(); T.cleanupAndNext();
check('two-throw challenge: 1 throw left after miss', T.s.chalThrowsLeft === 1 && T.s.phase === 'aim');

// BEND counting: stone crossing an own-team meltline
T.loadChallenge(5); // RIDE THE LINE preset meltline
const before = T.s.bendsEnd[0];
T.throwStone(0, Math.atan2(478 - 360, 360 - 150), 60, 0); slideToStop();
check('riding a meltline counts a BEND', T.s.bendsEnd[0] > before && T.s.bendsThrow >= 1);
// HIJACK counting: stone crossing the opponent's meltline
T.loadChallenge(6); // HIJACK THE LINE preset (yellow line)
T.throwStone(0, Math.atan2(252 - 360, 350 - 150), 60, 0); slideToStop();
check('riding opponent meltline counts a HIJACK', T.s.hijacksEnd >= 1 && T.s.hijackThrow === true);

// original match still intact: reset exits challenge, throw advances stone count
T.resetMatch();
check('resetMatch exits challenge mode', T.s.chalIdx === -1 && T.s.phase === 'aim');
T.throwStone(0, 0, 53, 0); slideToStop(); T.cleanupAndNext();
check('match throw advances stone count', T.s.stoneNo === 1);

console.log(fail ? fail + ' FAILURES' : 'ALL CHECKS PASSED');
process.exit(fail ? 1 : 0);
