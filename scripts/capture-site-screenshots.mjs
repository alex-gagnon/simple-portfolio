// Captures full-page screenshots of the client sites shown in the
// "Client Web Design & Development" section, for the scrolling hover preview.
//
// Usage:  npm run screenshots
// Output: public/screenshots/<slug>.jpg  (commit these)
//
// Keep SITES in sync with src/data/webDesign.ts (slug must match the `image` path there).

import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const SITES = [
    { slug: 'portside', url: 'https://portsidebehaviorconsulting.com/' },
    { slug: 'glitter-crypt', url: 'https://glitter-crypt.com/' },
];

const VIEWPORT = { width: 1280, height: 800 };
const MAX_HEIGHT = 3600; // cap very long pages so the image stays small
const OUT_DIR = 'public/screenshots';

await mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();

for (const { slug, url } of SITES) {
    const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });

    // Scroll through the page so lazy-loaded images render, then return to the top.
    await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 200));
        }
        window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1500);

    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const path = `${OUT_DIR}/${slug}.jpg`;
    await page.screenshot({
        path,
        type: 'jpeg',
        quality: 72,
        fullPage: true,
        clip: { x: 0, y: 0, width: VIEWPORT.width, height: Math.min(height, MAX_HEIGHT) },
    });
    console.log(`Saved ${path} (${Math.min(height, MAX_HEIGHT)}px tall)`);
    await page.close();
}

await browser.close();
