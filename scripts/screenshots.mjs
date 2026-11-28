import { chromium } from 'playwright';
const out = process.argv[2] ?? 'public/projects';
const sites = {
  'leave-management': 'https://leavedesk-ashen.vercel.app',
  'echoframe': 'https://echo-frame-rose.vercel.app',
  'liquid-ink': 'https://liquid-ink.vercel.app',
  'moodscape': 'https://mood-scape-teal.vercel.app',
  'rick-and-morty': 'https://ps4-rick-and-morty-explorer.vercel.app/characters',
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
for (const [name, url] of Object.entries(sites)) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 82 });
    console.log('ok', name);
  } catch (e) { console.log('fail', name, e.message.split('\n')[0]); }
}
await browser.close();
