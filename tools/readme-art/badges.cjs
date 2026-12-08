// Renders the README badge row as local PNGs, so the home page no longer depends on img.shields.io
// (GitHub's image proxy dropped most of those badges). Same look: shields.io "for-the-badge" SVGs, rasterized at 2x.
// Usage: node badges.cjs   (writes docs/assets/readme/badges/*.png)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '../../docs/assets/readme/badges');
const BADGES = {
  'cc-by-4.0': 'CC_BY_4.0-e8a54b?style=for-the-badge',
  'gltf-2.0': 'glTF_2.0-4a8fd8?style=for-the-badge',
  'size-35.9mb': '35.9_MB-2b3a4a?style=for-the-badge',
  'blender': 'Blender-e87d0d?style=for-the-badge&logo=blender&logoColor=white',
  'hi3d': 'Hi3D-7e5cc0?style=for-the-badge',
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  for (const [name, q] of Object.entries(BADGES)) {
    let res;
    for (let i = 0; i < 4; i++) {  // shields.io sometimes answers 520; retry
      res = await fetch('https://img.shields.io/badge/' + q);
      if (res.ok) break;
      await new Promise(r => setTimeout(r, 1500 * (i + 1)));
    }
    if (!res.ok) throw new Error(name + ': HTTP ' + res.status);
    const svg = await res.text();
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    const el = await page.$('svg');
    await el.screenshot({ path: path.join(OUT, name + '.png'), omitBackground: true });
    const box = await el.boundingBox();
    console.log(name, Math.ceil(box.width) + 'x' + box.height);
  }
  await browser.close();
})();
