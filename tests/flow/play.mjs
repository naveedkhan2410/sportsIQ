// Plays the built web version in hidden Edge or Chrome at phone size.
// Run it with: npm run test:flow
import assert from 'node:assert/strict';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { footballQuestions } from '../../src/data/questions/football.ts';
import { iplTeamQuestions } from '../../src/data/questions/iplTeams.ts';

const ROOT = fileURLToPath(new URL('../../dist', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png' };
const browserPath = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
assert.ok(browserPath, 'No Edge or Chrome found. Set BROWSER_PATH to its program file.');

const server = createServer((req, res) => {
  let file = normalize(join(ROOT, decodeURIComponent(req.url.split('?')[0])));
  if (!file.startsWith(ROOT + sep) || !existsSync(file) || statSync(file).isDirectory()) file = join(ROOT, 'index.html');
  res.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(res);
});
await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
const url = `http://127.0.0.1:${server.address().port}`;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function play(browser, { sport, path, level, questions, each, timeout, shortcut }) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  const text = () => page.evaluate(() => document.body.innerText);
  const see = (words, ms = 8000) => page.waitForFunction((w) => document.body.innerText.includes(w), { timeout: ms }, words);
  const tap = async (label) => {
    const el = await page.waitForSelector(`[aria-label^=${JSON.stringify(label)}]`, { timeout: 8000 });
    await el.evaluate((e) => e.click());
  };

  await page.goto(url);
  await tap(sport);
  for (const label of path) await tap(label);
  await tap(level);
  await (await page.waitForSelector('input')).type('Sam');
  await tap('Start quiz');

  // The second answer is wrong. A timeout game stops after two answers.
  for (let i = 0; i < (timeout ? 2 : 5); i++) {
    await pause(300);
    const now = await text();
    const q = questions.find(([question]) => now.includes(question));
    assert.ok(q, 'a known question is on screen');
    await tap(i === 1 ? q[2] : q[1]);
    await pause(1200);
  }
  const right = timeout ? 1 : 4;
  await see(`${right} of 5 correct`, 36_000);
  assert.equal((await text()).includes("Time's up"), !!timeout);

  await tap('Play again');
  await see('30');
  assert.equal(await page.$('input'), null, 'the name is not asked again');
  await page.reload();
  await see('Pick your sport, Sam');
  assert.ok(await page.$(`[aria-label="${right * each} stars"]`), 'stars survive a restart');
  assert.equal(!!(await page.$('[aria-label^="Play "]')), !!shortcut, 'the team shortcut appears only after a team quiz');
  if (shortcut) assert.ok(await page.$(`[aria-label="${shortcut}"]`));
  assert.deepEqual(errors, []);
  console.log(`passed: ${sport}, ${path.join(', ')}, ${level}${timeout ? ', clock runs out' : ''}`);
}

const browser = await puppeteer.launch({ executablePath: browserPath, headless: true });
try {
  const results = await Promise.allSettled([
    play(browser, { sport: 'Cricket', path: ['Leagues', 'IPL', 'Mumbai Indians'], level: 'High', each: 3, questions: iplTeamQuestions['ipl-mi'].high, shortcut: 'Play Mumbai Indians' }),
    play(browser, { sport: 'Football', path: ['Leagues', 'EPL', 'All EPL'], level: 'Medium', each: 2, questions: footballQuestions.epl.medium, timeout: true }),
  ]);
  for (const r of results) if (r.status === 'rejected') { console.error('FAILED:', r.reason); process.exitCode = 1; }
} finally {
  await browser.close();
  server.close();
}
