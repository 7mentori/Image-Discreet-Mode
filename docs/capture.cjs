// Screenshot test for the two published builds. Install playwright-core and its
// Chromium browser, then set IDM_RC to a checkout of v1.3.1-rc.1 and run
// node docs/capture.cjs [language ...] from the v1.3.0 source directory.
const { chromium } = require(process.env.IDM_PW || 'playwright-core');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const out = path.join(__dirname, 'screenshots');
const copy = {
  en: ['Field notes', 'Two views of Japan', 'Mount Fuji', 'The Seto Inland Sea'],
  'zh-TW': ['旅行手記', '日本的山與海', '富士山', '瀨戶內海'],
  'zh-CN': ['旅行手记', '日本的山与海', '富士山', '濑户内海'],
  ja: ['旅の記録', '日本の山と海', '富士山', '瀬戸内海'],
  ko: ['여행 기록', '일본의 산과 바다', '후지산', '세토 내해'],
  fr: ['Carnet de voyage', 'Deux paysages du Japon', 'Le mont Fuji', 'La mer intérieure de Seto'],
  es: ['Cuaderno de viaje', 'Dos paisajes de Japón', 'Monte Fuji', 'Mar interior de Seto']
};

// Original vector illustrations for the local example article.
function landscape(sea) {
  const pines = Array.from({ length: 45 }, (_, i) => {
    const h = 15 + 32 * Math.sin(i * 17) ** 2;
    const x = i * 10;
    return `<path transform="translate(${x} ${320 - 65 * Math.cos(i / 10)}) scale(${h / 40})"
      d="M0 -40L-7 -18H-4L-10 -8H-7L-13 4H13L7 -8H10L4 -18H7Z"/>`;
  }).join('');
  const waves = Array.from({ length: 64 }, (_, i) =>
    `<path d="M${(i * 173) % 460 - 50} ${280 + i * 2}h${10 + i % 7 * 8}" />`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="${sea ? '#458da0' : '#eb9070'}"/><stop offset=".68" stop-color="#ffedc6"/>
      </linearGradient>
      <linearGradient id="lake" x2="0" y2="1">
        <stop stop-color="#83c4bc"/><stop offset="1" stop-color="#156379"/>
      </linearGradient>
    </defs>
    <path fill="url(#sky)" d="M0 0H420V420H0Z"/>
    <circle cx="${sea ? 276 : 114}" cy="114" r="56" fill="#fff3cc"/>
    <path fill="#fff4da" opacity=".62" d="M0 145H158L106 140H74L62 133H0ZM253 83H420V60L349 66 337 74H304Z"/>
    <path fill="#c89783" d="M0 220L65 171 136 204 223 172 300 217 361 169 420 215V300H0Z"/>
    ${sea ? `<path fill="#5c8592" d="M0 210Q58 170 118 239Q156 216 187 244Q219 190 264 226Q370 164 420 206V300H0Z"/>`
      : `<path fill="#30536a" d="M0 275Q128 214 205 105L243 102Q303 193 420 252V286H0Z"/>
         <path fill="#63869b" d="M0 275Q128 214 205 105L225 104L178 206 197 192 151 252Z"/>
         <path fill="#fff3db" d="M137 183L205 105 243 102 297 169 263 151 265 163 234 126 237 157 221 139 184 183 195 149 167 177 178 154Z"/>`}
    <path fill="#2b7378" d="M0 227Q73 205 144 261L311 220 420 205V290H0Z"/>
    <path fill="#174c5c" d="M0 256L140 252 219 270 420 217V283H0Z"/>
    <path fill="url(#lake)" d="M0 274H420V420H0Z"/>
    <g stroke="#fff5d4" opacity=".48" stroke-width="2">${waves}</g>
    ${sea ? `<path fill="#aa5640" d="M0 223L83 236 111 300 153 328 0 340Z"/>
      <path fill="#f6e9cb" d="M39 225L49 105H76L92 238Z"/>
      <path fill="#ca4a31" d="M46 139H80L84 170H44ZM47 106V87L62 76 78 87V106Z"/>
      <path fill="#16354a" d="M40 106H85V114H40ZM57 90H68V102H57ZM58 196H69V222H58Z"/>
      <path fill="#fff9e6" d="M260 316H300L260 256ZM254 316V283L231 316Z"/>
      <path fill="#a74839" d="M228 320H308L290 331H240Z"/>`
    : `<g fill="#123f43">${pines}<path d="M0 250L67 265 143 302 201 334 0 355Z"/></g>
      <path fill="#e16439" d="M256 328Q286 334 328 327L312 339H274Z"/>`}
    <path fill="#10363e" d="M0 348L118 393 186 405 310 371 420 323V420H0Z"/>
    <g fill="none" stroke="#253e4e" stroke-width="3">
      <path d="M292 48Q302 45 309 54Q315 42 328 44M336 103Q343 100 348 107Q354 99 361 100"/>
    </g>
  </svg>`;
}

function article(lang) {
  const [notes, title, peak, coast] = copy[lang];
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8">
    <style>
      *{box-sizing:border-box}body{margin:0;background:#f5f3ea;color:#173e41;font:16px "Segoe UI",sans-serif}
      main{width:740px;padding:40px 42px}
      header,footer{display:flex;align-items:center;justify-content:space-between}
      header{border-bottom:1px solid #bac6bc;padding-bottom:20px}
      header strong{font: bold 22px Georgia;letter-spacing:4px}
      header span{font-weight:600;color:#55726d}
      h1{font: bold 40px/1.3 Georgia,"Microsoft JhengHei",sans-serif;letter-spacing:-1px;margin:27px 0}
      section{display:flex;gap:22px}figure{margin:0;flex:1}
      img{width:317px;height:317px;display:block;border-radius:6px}
      figcaption{font:600 18px/1.5 "Segoe UI",sans-serif;margin-top:13px}
      small{margin-right:12px;color:#a44729;font:italic 18px Georgia}
      footer{border-top:1px solid #bac6bc;margin-top:28px;padding-top:16px;color:#55726d;font:13px Georgia;letter-spacing:2px}
      @media(max-width:800px){main{padding-top:22px}header,footer{display:none}h1{margin:0 0 25px;font-size:32px}}
    </style>
    <main><header><strong>◈ ATLAS</strong><span>${notes} &nbsp; / &nbsp; 07</span></header>
    <h1>${title}</h1><section>
      <figure><img src="/peak.svg" alt="${peak}"><figcaption><small>01</small>${peak}</figcaption></figure>
      <figure><img src="/sea.svg" alt="${coast}"><figcaption><small>02</small>${coast}</figcaption></figure>
    </section><footer><span>ATLAS &nbsp; / &nbsp; VII</span><span>01 &nbsp; — &nbsp; 02</span></footer></main></html>`;
}

async function capture(root, preview, langs) {
  if (!langs.length) return;
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json')));
  assert.equal(manifest.version_name || manifest.version, preview ? '1.3.1-rc.1' : '1.3.0');
  const context = await chromium.launchPersistentContext('', {
    timeout: 120000,
    channel: 'chromium', headless: true, locale: langs[0], reducedMotion: 'reduce',
    chromiumSandbox: true, ignoreDefaultArgs: ['--disable-extensions'],
    viewport: { width: 1060, height: 694 },
    args: ['--disable-extensions-except=' + root, '--load-extension=' + root]
  });
  try {
    context.setDefaultTimeout(90000);
    console.log('Browser started', manifest.version);
    const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
    console.log('Extension loaded', worker.url());
    await context.route('https://atlas.test/**', route => {
      const url = new URL(route.request().url());
      if (url.pathname.endsWith('.svg')) return route.fulfill({
        contentType: 'image/svg+xml', body: landscape(url.pathname === '/sea.svg')
      });
      return route.fulfill({ contentType: 'text/html', body: article(url.pathname.slice(1)) });
    });
    for (const lang of langs) {
      const page = await context.newPage();
      const shot = name => page.screenshot({
        path: path.join(out, name + '-chrome-' + lang.toLowerCase() + '.png'),
        animations: 'disabled'
      });
      const hover = async index => {
        const img = page.locator('img').nth(index);
        await img.hover();
        const box = await img.boundingBox();
        await page.waitForFunction(({x,y,width}) =>
          document.elementFromPoint(x + width - 20, y + 20)?.id === 'idm-single-image-host',
          box, { timeout: 15000 });
        await page.mouse.move(box.x + box.width - 20, box.y + 20);
      };
      await worker.evaluate(({ lang, preview }) => chrome.storage.local.set({
        'idm:site:atlas.test': { imageOpacity: 80 },
        'idm:global': {
          theme: preview ? 'dark' : 'light', panelOpacity: 100,
          language: lang === 'fr' ? 'auto' : lang,
          quickOpacityOpen: true, quickOpacityPosition: { x: 540, y: 94 }
        }
      }), { lang, preview });
      await page.goto('https://atlas.test/' + lang);
      assert.equal(await page.locator('img').count(), 2);
      await page.waitForFunction(() => [...document.images].every(i => i.naturalWidth && i.style.opacity === '0.3'));
      await hover(0);
      await page.mouse.down({ button: 'right' });
      await page.mouse.up({ button: 'right' });
      await page.waitForFunction(() => !document.images[0].style.opacity);
      await page.mouse.move(1050, 117);
      await page.waitForSelector('#idm-panel-host[expanded]', { state: 'attached' });
      await page.mouse.move(890, 134);
      await page.waitForTimeout(400);
      await shot(preview ? 'preview-settings' : 'stable-light');
      if (preview) {
        await page.mouse.move(100, 36);
        await page.waitForSelector('#idm-panel-host:not([expanded])', { state: 'attached' });
        await page.setViewportSize({ width: 744, height: 480 });
        await worker.evaluate(async () => {
          const data = await chrome.storage.local.get('idm:global');
          data['idm:global'].quickOpacityPosition = { x: 542, y: 14 };
          await chrome.storage.local.set(data);
        });
        await hover(1);
        await page.mouse.wheel(0, -100);
        await page.waitForFunction(() => document.images[1].style.opacity === '0.5');
        await shot('preview-wheel');
      } else {
        await worker.evaluate(async () => {
          const data = await chrome.storage.local.get('idm:global');
          data['idm:global'].theme = 'dark';
          await chrome.storage.local.set(data);
        });
        await page.waitForTimeout(350);
        await shot('stable-dark');
        await page.mouse.move(100, 36);
        await page.waitForSelector('#idm-panel-host:not([expanded])', { state: 'attached' });
        await page.setViewportSize({ width: 744, height: 480 });
        await worker.evaluate(() => chrome.storage.local.set({
          'idm:global': { theme: 'dark', panelOpacity: 100, quickOpacityOpen: true, quickOpacityPosition: { x: 564, y: 14 } }
        }));
        await hover(0);
        await page.waitForTimeout(350);
        await shot('pin');
        await page.mouse.down({ button: 'right' });
        await page.mouse.up({ button: 'right' });
        await page.waitForFunction(() => document.images[0].style.opacity === '0.3');
      }
      console.log(manifest.version, lang);
      await page.close();
    }
  } finally { await context.close(); }
}

(async () => {
  const langs = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(copy);
  for (const lang of langs) assert(Object.hasOwn(copy, lang));
  fs.mkdirSync(out, { recursive: true });
  const stable = path.resolve(__dirname, '..');
  await capture(stable, false, langs.filter(lang => !lang.startsWith('zh')));
  await capture(stable, false, langs.filter(lang => lang.startsWith('zh')));
  await capture(path.resolve(process.env.IDM_RC), true, langs);
})().catch(error => { console.error(error); process.exitCode = 1; });
