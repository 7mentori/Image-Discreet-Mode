// Run with node tests/browser.cjs. Set CHROME_PATH to choose a Chromium binary.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const manifest = require('../manifest.json');
const root = path.join(__dirname, '..');
const chrome = process.env.CHROME_PATH || (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'chromium');

function setup() {
  const data = {};
  window.chrome.runtime = { getURL: name => '/' + name, onMessage: { addListener() {} } };
  window.chrome.storage = {
    local: {
      async get(key) { return { [key]: data[key] }; },
      async set(values) { Object.assign(data, values); }
    },
    onChanged: { addListener() {} }
  };
  const attach = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function () { return attach.call(this, { mode: 'open' }); };
}

async function verify() {
  const idm = window.__IMAGE_DISCREET_MODE__;
  await idm.Bootstrap.ensureReady();
  const engine = idm.ImageEngine;
  const img = document.querySelector('img');
  const bg = document.querySelector('article');
  const ui = document.querySelector('#idm-panel-host').shadowRoot;
  const control = selector => ui.querySelector(selector);
  const change = (selector, value) => {
    const input = control(selector);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  function check(condition, label) {
    if (!condition) throw new Error(label);
  }
  let updates = 0;
  check(control('#idm-image-scale').value === '100', 'scale default');
  check(control('#idm-panel-opacity').value === '88', 'panel opacity default');
  const languages = control('#idm-language');
  for (const language of ['es', 'ko', 'ja', 'zh-CN', 'en', 'zh-TW']) {
    languages.value = language;
    languages.dispatchEvent(new Event('change'));
    check(control('section').lang === language, 'locale ' + language);
    check(control('label[for="idm-hide-images"]').textContent === idm.I18n.t('hideImages'), 'label');
    check(idm.Settings.getCachedGlobal().language === language, 'persist language');
  }
  const set = engine.setSettings;
  engine.setSettings = settings => { updates++; set(settings); };
  change('#idm-image-blur', 20);
  check(updates === 1, 'duplicate update');
  engine.scan(document);
  engine.adjustImageOpacity(img, -1);
  check(img.style.opacity === '0.5', 'local adjustment');
  control('.idm-reset').click();
  change('#idm-image-blur', 20);
  check(!img.style.opacity, 'reset');
  change('#idm-image-opacity', 50);
  check(img.style.opacity === '0.08', 'opacity curve');
  engine.togglePinned(img);
  engine.togglePinned(bg);
  check(engine.isPinned(img) && engine.isPinned(bg), 'pin');
  img.src = '/b.png';
  bg.style.backgroundImage = 'url(/b.png)';
  await Promise.resolve();
  check(!engine.isPinned(img) && img.style.opacity === '0.08', 'img replacement');
  check(!engine.isPinned(bg) && bg.style.getPropertyValue('--idm-bg-final-opacity') === '0.08', 'background replacement');
  img.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
  const action = document.querySelector('#idm-single-image-host').shadowRoot.querySelector('button');
  action.dispatchEvent(new WheelEvent('wheel', { deltaY: -1 }));
  await new Promise(resolve => setTimeout(resolve, 80));
  check(action.dataset.value === '10%' && img.style.opacity === '0.1', 'wheel feedback');
  control('.idm-handle').click();
  control('.idm-quick-opacity-toggle').click();
  check(control('output').textContent === '8%', 'quick value');
  control('.idm-quick-opacity-step').click();
  check(control('output').textContent === '6%', 'quick step');
  control('.idm-theme-button').click();
  check(control('section').classList.contains('dark'), 'theme');
  if (location.hash === '#preview') {
    control('.idm-site').textContent = 'example.com';
    control('.idm-quick-opacity-toggle').blur();
    document.querySelector('#idm-single-image-host').style.setProperty('display', 'none', 'important');
    document.querySelector('img').hidden = bg.hidden = true;
    const twin = document.createElement('div');
    twin.style.cssText = 'position:absolute;left:50px;top:90px;width:300px';
    twin.setAttribute('expanded', '');
    const light = twin.attachShadow({ mode: 'open' });
    const panel = control('section').cloneNode(true);
    panel.classList.replace('dark', 'light');
    panel.querySelector('select').value = 'zh-TW';
    panel.querySelector('.idm-theme-button').textContent = idm.I18n.t('darkTheme');
    light.append(control('link').cloneNode(), panel);
    document.body.append(twin);
    document.querySelector('#idm-panel-host').style.setProperty('right', '50px', 'important');
    await idm.Settings.updateGlobal({ quickOpacityPosition: { x: 322, y: 710 } });
  }
  document.title = 'PASS';
}

const files = new Set([...manifest.content_scripts[0].js, 'content/page-effects.css', 'content/panel.css']);
const html = `<!doctype html><meta charset="utf-8"><title>Pending</title>
<link rel="stylesheet" href="/content/page-effects.css">
<style>body{background:#e3e8ef}article{background-image:url(/a.png)}</style>
<img src="/a.png"><article>Example</article>
<script>(${setup})()</script>
${manifest.content_scripts[0].js.map(name => '<script src="/' + name + '"></script>').join('')}
<script>(${verify})().catch(e => document.title = e.message)</script>`;
const server = http.createServer((req, res) => {
  const name = req.url.slice(1);
  if (!name) return res.end(html);
  if (name === 'a.png' || name === 'b.png') return res.end(fs.readFileSync(path.join(root, 'icons/icon32.png')));
  if (!files.has(name)) return res.writeHead(404).end();
  res.setHeader('Content-Type', name.endsWith('.css') ? 'text/css' : 'text/javascript');
  res.end(fs.readFileSync(path.join(root, name)));
});
server.listen(0, '127.0.0.1', async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'idm-check-'));
  try {
    const { stdout } = await promisify(execFile)(chrome, [
      '--headless', '--no-first-run', '--disable-extensions', '--disable-background-networking',
      '--user-data-dir=' + profile, '--virtual-time-budget=2000', '--dump-dom',
      '--window-size=800,850', ...(process.env.IDM_SCREENSHOT ? ['--screenshot=' + process.env.IDM_SCREENSHOT] : []),
      'http://127.0.0.1:' + server.address().port + '/' + (process.env.IDM_SCREENSHOT ? '#preview' : '')
    ], { timeout: 30000, windowsHide: true });
    const status = stdout.match(/<title>(.*?)<\/title>/)?.[1];
    if (status !== 'PASS') throw new Error('Browser test: ' + status);
    console.log('Browser DOM checks: PASS');
  } finally {
    server.close();
    // Chrome's helper processes can briefly hold profile files open on Windows.
    await fs.promises.rm(profile, { recursive: true, force: true, maxRetries: 12, retryDelay: 200 });
  }
});
