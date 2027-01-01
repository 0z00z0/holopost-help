// Makes the Starlight pages, the menu, the drawings and the /f1/ redirects from content/. Stops on a broken link,
// a view without a page, a missing picture, or a page or anchor present in one language only.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const read = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const write = (f, text) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); };
const fail = [];
const langs = [
  { id: 'nb', dir: '', overview: 'Oversikt', also: 'Også kalt', intro: 'Velg et tema, eller bruk søket øverst. Hver side svarer på ett gjøremål.', home: 'Holopost hjelp' },
  { id: 'en', dir: 'en/', overview: 'Overview', also: 'Also called', intro: 'Choose a topic, or use the search at the top. Each page covers one task.', home: 'Holopost help' },
];
// Section: colour and line symbol.
const sections = {
  'kom-i-gang': ['#5d7f6a', 'M12 3v12m0 0-4-4m4 4 4-4M4 21h16'],
  tips: ['#806254', 'M5 4h6a3 3 0 0 1 1 2 3 3 0 0 1 1-2h6v15h-6l-1 1-1-1H5z'],
  'e-post': ['#47698a', 'M3 6h18v12H3zM3 7l9 7 9-7'],
  kalender: ['#8a6a4f', 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5'],
  kontakter: ['#6f5f86', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6'],
  oppgaver: ['#5c7c4c', 'M4 4h16v16H4zM8 12l3 3 5-6'],
  chat: ['#3f7577', 'M4 5h16v11H9l-5 4z'],
  filer: ['#7c7350', 'M3 6h6l2 3h10v10H3z'],
  hologram: ['#4f6f9a', 'M4 5h11v9H4zM17 9h4v11h-4zM2 18h12'],
  ki: ['#84596e', 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  innstillinger: ['#646d78', 'M4 7h10m4 0h2M4 17h2m4 0h10M16 5v4M8 15v4'],
  oppslag: ['#806254', 'M5 4h6a3 3 0 0 1 1 2 3 3 0 0 1 1-2h6v15h-6l-1 1-1-1H5z'],
};
const parse = (lang) => new Map(read(`content/${lang}.md`).split(/^@@ /m).slice(1).map((block) => {
  const nl = block.indexOf('\n');
  const [slug, title, description, also = ''] = block.slice(0, nl).split('|').map((s) => s.trim());
  let body = block.slice(nl + 1).trim();
  if (body.includes('<!--shortcuts-->')) body = body.replace('<!--shortcuts-->', read(`content/shortcuts.${lang}.md`).trim());
  return [slug, { slug, title, description, also, body, anchors: [...body.matchAll(/\{#([\w-]+)\}/g)].map((m) => m[1]) }];
}));
const pages = Object.fromEntries(langs.map((l) => [l.id, parse(l.id)]));
for (const [slug, p] of pages.nb) {
  const e = pages.en.get(slug);
  if (!e) fail.push(`en: page ${slug} missing`);
  else if (e.anchors.join() !== p.anchors.join()) fail.push(`${slug}: anchors differ (${p.anchors} / ${e.anchors})`);
}
for (const slug of pages.en.keys()) if (!pages.nb.has(slug)) fail.push(`nb: page ${slug} missing`);

// Drawings of what the demo edition cannot show.
const box = (x, y, w, h, fill, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" fill="#fff">${label}</text>`;
const arrow = (x1, x2, y, label) => `<path d="M${x1} ${y}H${x2}m-9-6 9 6-9 6" fill="none" stroke="#646d78" stroke-width="2.5"/><text x="${(x1 + x2) / 2}" y="${y - 10}" text-anchor="middle" fill="#333">${label}</text>`;
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 190" width="600" height="190" font-family="sans-serif" font-size="14"><rect width="600" height="190" rx="12" fill="#f2f3f5"/>${body}</svg>\n`;
const drawings = (nb) => ({
  pairing: svg(box(20, 40, 150, 110, '#4f6f9a', nb ? 'Enhet i bruk' : 'Device in use') + box(430, 40, 150, 110, '#5d7f6a', nb ? 'Ny enhet' : 'New device') +
    arrow(185, 415, 75, nb ? '1  Vis koden, skann den' : '1  Show the code, scan it') + arrow(185, 415, 130, nb ? '2  Sammenlign, godkjenn' : '2  Compare, approve')),
  sms: svg(box(20, 55, 130, 80, '#3f7577', nb ? 'PC' : 'Computer') + box(245, 35, 100, 120, '#4f6f9a', nb ? 'Telefon' : 'Phone') + box(450, 55, 130, 80, '#646d78', nb ? 'Mobilnett' : 'Network') +
    arrow(160, 235, 95, nb ? 'svar' : 'reply') + arrow(355, 440, 95, 'SMS')),
  hologram: svg(box(230, 60, 140, 70, '#646d78', nb ? 'Serverkonto' : 'Server account') + box(20, 20, 130, 60, '#4f6f9a', nb ? 'PC' : 'Computer') +
    box(20, 110, 130, 60, '#3f7577', nb ? 'Telefon' : 'Phone') + box(450, 60, 130, 70, '#84596e', nb ? 'Venn' : 'Friend') +
    '<path d="M150 50 230 80M150 140 230 110M370 95h80" stroke="#646d78" stroke-width="2.5"/>'),
});

rmSync('src/content/docs', { recursive: true, force: true });
for (const l of langs) {
  const prefix = l.id === 'en' ? '/en' : '';
  for (const [name, text] of Object.entries(drawings(l.id === 'nb'))) write(`public/img/draw/${l.id}-${name}.svg`, text);
  const link = (target, where) => {
    const [slug, anchor] = target.split('#');
    const page = pages[l.id].get(slug);
    if (!page || (anchor && !page.anchors.includes(anchor))) fail.push(`${l.id} ${where}: broken link ${target}`);
    return `${prefix}/${slug}/${anchor ? `#${anchor}` : ''}`;
  };
  const picture = (alt, name, where) => {
    const img = (src, cls = '') => `<img class="shot ${cls}" src="${src}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy">`;
    if (existsSync(`public/img/draw/${l.id}-${name}.svg`)) return img(`/img/draw/${l.id}-${name}.svg`);
    const files = ['light', 'dark'].map((t) => `/img/${l.id}/${name}-${t}.webp`);
    for (const f of files) if (!existsSync(`public${f}`)) fail.push(`${where}: picture ${f} missing`);
    return img(files[0], 'dark:sl-hidden') + img(files[1], 'light:sl-hidden');
  };
  const card = (slug, page, symbol) => `<a href="${prefix}/${slug}/" style="--sec:${sections[slug.split('/')[0]][0]}">${symbol ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${sections[slug][1]}"/></svg>` : ''}<b>${page.title}</b><span>${page.description}</span></a>`;
  const cards = (list, symbol) => `<div class="cards not-content">\n${list.map(([slug, p]) => card(slug, p, symbol)).join('\n')}\n</div>`;
  const front = (title, description, colour) => ['---', `title: ${JSON.stringify(title)}`, `description: ${JSON.stringify(description)}`,
    ...(colour ? ['head:', '  - tag: style', `    content: ':root{--sec:${colour}}'`] : []), '---', ''].join('\n');
  write(`src/content/docs/${l.dir}index.md`, front(l.home, l.intro) + `${l.intro}\n\n${cards([...pages[l.id]].filter(([s]) => !s.includes('/')), true)}\n`);
  for (const [slug, p] of pages[l.id]) {
    const [section, leaf] = slug.split('/');
    let body = p.body
      .replace(/!\[([^\]]*)\]\(img:([\w-]+)\)/g, (_, alt, name) => picture(alt, name, `${l.id} ${slug}`))
      .replace(/\]\(@([^)]+)\)/g, (_, target) => `](${link(target, slug)})`);
    if (!leaf) body += `\n\n${cards([...pages[l.id]].filter(([s]) => s.startsWith(`${slug}/`)))}`;
    else if (p.also) body += `\n\n<small>${l.also}: ${p.also}</small>`;
    write(`src/content/docs/${l.dir}${slug}${leaf ? '' : '/index'}.md`, front(p.title, p.description, sections[section][0]) + body + '\n');
  }
}

const nb = [...pages.nb];
write('sidebar.json', JSON.stringify(nb.filter(([s]) => !s.includes('/')).map(([section, p]) => ({
  label: p.title, translations: { 'en-GB': pages.en.get(section)?.title }, collapsed: true,
  items: [{ slug: section, label: 'Oversikt', translations: { 'en-GB': 'Overview' } }, ...nb.filter(([s]) => s.startsWith(`${section}/`)).map(([slug]) => ({ slug }))],
})), null, 1));
const colours = nb.filter(([s]) => !s.includes('/')).map(([s], i) => `.sidebar-content .top-level > li:nth-child(${i + 1}) { --bar: ${sections[s][0]}; }`);
write('src/styles/sections.css', colours.join('\n') + '\n');

const views = JSON.parse(read('content/views.json'));
const redirects = [];
for (const [view, slug] of Object.entries(views)) {
  if (!pages.nb.has(slug)) fail.push(`view ${view}: no page ${slug}`);
  redirects.push(`/f1/${view} /${slug}/ 302`, `/en/f1/${view} /en/${slug}/ 302`);
}
write('public/_redirects', redirects.join('\n') + '\n');

if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
console.log(`${pages.nb.size} pages per language, ${Object.keys(views).length} views`);
