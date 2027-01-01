// Takes the guide's pictures from a running demo profile (invented data only), in both languages and themes.
//   node scripts/shots.mjs <app checkout> <demo program>     (makes the profile, takes the pictures, removes it)
//   node scripts/shots.mjs --profile <folder>                (uses a running demo profile and leaves it)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [a, b] = process.argv.slice(2);
const tool = (...args) => execFileSync('node', [join(resolve(a), 'scripts/demo/profile.mjs'), ...args], { encoding: 'utf8' });
const folder = a === '--profile' ? b : JSON.parse(tool('create', '--exe', resolve(b), '--root', join(tmpdir(), 'holopost-shots'))).folder;

const { port } = JSON.parse(readFileSync(join(folder, 'profile.json'), 'utf8'));
const target = (await (await fetch(`http://localhost:${port}/json`)).json()).find((t) => t.type === 'page' && !t.url.endsWith('/preview'));
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((ok) => (ws.onopen = ok));
let n = 0;
const send = (method, params = {}) => new Promise((ok) => {
  const i = ++n;
  const on = (e) => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', on); ok(m.result); } };
  ws.addEventListener('message', on);
  ws.send(JSON.stringify({ id: i, method, params }));
});
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const run = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

const click = async ([x, y]) => {
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
};
const key = async (combo) => {
  const parts = combo.split('+');
  const k = parts.pop();
  const modifiers = (parts.includes('Ctrl') ? 2 : 0) | (parts.includes('Shift') ? 8 : 0);
  const digit = /^\d$/.test(k);
  const e = { modifiers, key: k, code: digit ? `Digit${k}` : k.length === 1 ? `Key${k.toUpperCase()}` : k, windowsVirtualKeyCode: k === ',' ? 188 : k === 'Escape' ? 27 : k.toUpperCase().charCodeAt(0) };
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...e });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...e });
};
// Clicks the first visible element whose text is one of the given names.
const pick = (...names) => run(`(() => { const e = [...document.querySelectorAll('button,a,[role=tab],[role=radio],[role=option],li,span')].find((x) => x.offsetParent && ${JSON.stringify(names)}.includes(x.textContent.trim())); e?.click(); return !!e; })()`);
// Numbered frames [x, y, width, height] drawn on the view before the picture.
const mark = (frames) => run(`(() => { ${JSON.stringify(frames)}.forEach(([x, y, w, h], i) => { const d = document.createElement('div'); d.className = 'guide-mark';
  d.style.cssText = 'position:fixed;z-index:99999;pointer-events:none;border:3px solid #c0603c;border-radius:8px;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px';
  d.innerHTML = '<b style="position:absolute;right:6px;bottom:6px;width:28px;height:28px;border-radius:50%;background:#c0603c;color:#fff;font:700 16px/28px sans-serif;text-align:center">' + (i + 1) + '</b>';
  document.body.append(d); }); })()`);

const rail = { chat: [24, 60], mail: [24, 110], calendar: [24, 160], contacts: [24, 210], tasks: [24, 260] };
const open = (s) => async () => { await click(rail[s]); await sleep(1200); };
const shots = {
  mail: [open('mail')],
  'mail-open': [open('mail'), () => click([520, 172]), () => sleep(1500), () => mark([[2, 36, 46, 300], [254, 80, 360, 700], [640, 80, 630, 700]])],
  compose: [open('mail'), () => key('Ctrl+n'), () => sleep(1500)],
  calendar: [open('calendar'), () => key('Ctrl+Shift+3')],
  'calendar-month': [open('calendar'), () => key('Ctrl+Shift+4')],
  'calendar-event': [open('calendar'), () => key('Ctrl+n'), () => sleep(1000)],
  contacts: [open('contacts'), () => click([384, 318])],
  tasks: [open('tasks'), () => pick('List', 'Liste')],
  'tasks-board': [open('tasks'), () => pick('Board', 'Tavle')],
  chat: [open('chat'), () => click([480, 362]), () => sleep(2000), () => run(`document.querySelectorAll('div,p,section,aside').forEach((e) => { if (e.textContent.includes('cloud.example.com') && e.offsetHeight > 0 && e.offsetHeight < 140) e.style.visibility = 'hidden'; })`)],
  settings: [() => key('Ctrl+,')],
};

await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
const only = process.env.SHOTS?.split(',');
for (const lang of ['nb', 'en']) {
  mkdirSync(`public/img/${lang}`, { recursive: true });
  for (const theme of ['light', 'dark']) {
    for (const [name, steps] of Object.entries(shots)) {
      if (only && !only.includes(name)) continue;
      for (const [k, v] of [['appearance.language', lang], ['appearance.theme', theme], ['appearance.tips', false]]) {
        await run(`window.__TAURI_INTERNALS__.invoke('call', { name: 'settings.set', args: ${JSON.stringify({ key: k, value: v })} })`);
      }
      await run('location.reload()');
      await sleep(3000);
      // No feedback question, and no mark of the development build.
      await pick('Ikke send', 'Do not send');
      await run(`document.head.insertAdjacentHTML('beforeend', '<style>.dev-watermark{display:none!important}</style>')`);
      await sleep(500);
      for (const step of steps) { await step(); await sleep(500); }
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 900, y: 798 });
      await sleep(800);
      writeFileSync(`public/img/${lang}/${name}-${theme}.webp`, Buffer.from((await send('Page.captureScreenshot', { format: 'webp', quality: 82 })).data, 'base64'));
    }
  }
}
ws.close();
if (a !== '--profile') tool('clean', folder);
console.log('pictures taken');
