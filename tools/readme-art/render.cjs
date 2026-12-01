// Renders localized README art. Usage: node render.cjs <base-dir> <out-dir> <fontsource-dir>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [base, out, fonts] = process.argv.slice(2).map(p => path.resolve(p));
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'i18n.json'), 'utf8'));
const faceCss = fam => ['500', '700', '800'].map(w => {
  const slug = fam.toLowerCase().replace(/ /g, '-');
  const f = path.join(fonts, slug, w + '.css');
  return fs.existsSync(f) ? `<link rel="stylesheet" href="file://${f}">` : '';
}).join('');
const CREAM = '#f5eee3';
const html = (w, h, img, items, fam, cjk) => `<!doctype html><meta charset="utf-8">
${cjk ? faceCss(fam) : ''}
<style>
html,body{margin:0;background:transparent}
body{width:${w}px;height:${h}px;position:relative;overflow:hidden;font-family:'${fam}','Inter',sans-serif}
img{position:absolute;left:0;top:0}
.t{position:absolute;white-space:nowrap;display:flex;align-items:center}
</style>
<img src="file://${img}" width="${w}" height="${h}">
${items.map((it, i) => `<div class="t" id="t${i}" data-max="${it.max}" style="left:${it.x}px;top:${it.y - 40}px;height:80px;font-size:${it.size}px;font-weight:${it.weight};color:${it.color};font-family:${it.mono && !cjk ? "'JetBrains Mono'" : `'${fam}','Inter'`};letter-spacing:${it.ls || 0}px">${it.text}</div>`).join('')}
<script>
document.fonts.ready.then(()=>{document.querySelectorAll('.t').forEach(e=>{let s=parseFloat(e.style.fontSize);
 while(e.scrollWidth>+e.dataset.max && s>12){s-=1;e.style.fontSize=s+'px'}});document.title='ready'});
</script>`;
(async () => {
  const browser = await chromium.launch();
  for (const [lang, c] of Object.entries(T)) {
    const cjk = /JP|KR|TC|SC/.test(c.font);
    const dir = path.join(out, lang); fs.mkdirSync(dir, { recursive: true });
    const jobs = [];
    jobs.push(['tower-catch-cover', 1320, 587, 'cover.png', [
      { text: c.cover.eyebrow, x: 146, y: 91, size: cjk ? 32 : 31, weight: cjk ? 700 : 500, color: '#ffd281', max: 600, mono: true, ls: cjk ? 3 : 1 },
      { text: c.cover.line, x: 78, y: 342, size: cjk ? 78 : 76, weight: cjk ? 800 : 700, color: '#fffeef', max: 620 },
      { text: c.cover.sub, x: 78, y: 474, size: cjk ? 38 : 40, weight: 500, color: '#e0ecf4', max: 640 }]]);
    for (const n of ['download', 'watch', 'open'])
      jobs.push([n, 520, 196, n + '.png', [
        { text: c[n][0], x: 30, y: 132, size: cjk ? 40 : 41, weight: 800, color: CREAM, max: 400 },
        { text: c[n][1], x: 31, y: 169, size: cjk ? 24 : 25, weight: 700, color: '#a9c0d6', max: 410 }]]);
    for (const n of ['final-render', 'clay-model'])
      jobs.push([n, 814, 698, n + '.png', [
        { text: c[n][0], x: 40, y: 601, size: cjk ? 54 : 58, weight: 800, color: CREAM, max: 735 },
        { text: c[n][1], x: 42, y: 665, size: cjk ? 26 : 27, weight: 700, color: '#adbbc8', max: 735 }]]);
    jobs.push(['launch-deck', 1600, 660, 'launch-deck.png', [
      { text: c['launch-deck'][0], x: 40, y: 574, size: cjk ? 54 : 58, weight: 800, color: CREAM, max: 1500 },
      { text: c['launch-deck'][1], x: 43, y: 633, size: cjk ? 28 : 29, weight: 700, color: '#adbbc8', max: 1500 }]]);
    for (const [name, w, h, baseName, items] of jobs) {
      const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      const tmp = path.join(dir, '_' + name + '.html');
      fs.writeFileSync(tmp, html(w, h, path.join(base, baseName), items, c.font, cjk));
      await page.goto('file://' + tmp);
      await page.waitForFunction(() => document.title === 'ready');
      await page.screenshot({ path: path.join(dir, name + '.png'), omitBackground: true });
      await page.close(); fs.unlinkSync(tmp);
    }
    console.log('rendered', lang);
  }
  await browser.close();
})();
