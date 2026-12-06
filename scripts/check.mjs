/** Headless check + dark-mode screenshots. Usage: node scripts/check.mjs <url> [outdir] */
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
const url = process.argv[2] || 'http://127.0.0.1:8766/flight-paths/';
const out = process.argv[3] || 'shots/';
const only = process.argv[4];
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--hide-scrollbars', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`); });
page.on('requestfailed', (r) => problems.push(`failed ${r.url()} ${r.failure()?.errorText}`));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready); await wait(1800);
await page.screenshot({ path: out + (only || '01-hero.png') });
if (!only) {
  const at = async (sel, name, prep, offset = 0) => {
    await page.evaluate((s, o) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - o); }, sel, offset);
    await wait(1200); if (prep) await prep(); await page.screenshot({ path: out + name });
  };
  await at('#loop', '02-loop.png', async () => { await page.click('#loop-run'); await wait(2600); }, 60);
  await at('#method-steps .step:nth-child(2)', '03-methods.png', null, 120);
  await at('#lanes', '04-lanes.png', async () => { await page.click('.deck-card[data-i="1"]'); await wait(700); }, 60);
  await at('#gate', '05-gate.png', async () => { await page.type('#gate-input', 'Kyle: yes, merge #3'); await page.click('#gate-form button[type=submit]'); await wait(600); }, 40);
  await at('#replay', '06-replay.png', async () => { await wait(9000); }, 60);
  await at('#shipped', '07-shipped.png', null, 60);
  await at('#rules', '08-rules.png', async () => { await page.hover('#comb .cell:nth-child(2) button'); await wait(900); }, 60);
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(url, { waitUntil: 'networkidle0' }); await wait(1800);
  await page.screenshot({ path: out + '09-mobile-hero.png' });
  await page.evaluate(() => window.scrollTo(0, document.querySelector('#methods').offsetTop + 300)); await wait(1200);
  await page.screenshot({ path: out + '10-mobile-methods.png' });
}
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'zero console errors, zero 4xx/failed requests');
await browser.close(); process.exit(problems.length ? 1 : 0);
