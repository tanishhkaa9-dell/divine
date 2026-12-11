import { chromium } from '/home/claude/qa/node_modules/playwright/index.mjs';
const [src, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.goto(`file://${src}`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready); await page.waitForFunction(() => document.body.dataset.ready === '1');
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('wrote', out);
