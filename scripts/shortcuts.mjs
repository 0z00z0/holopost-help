// Makes content/shortcuts.<language>.md from the application's shortcut table: node scripts/shortcuts.mjs <app checkout>
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const app = resolve(process.argv[2]);
const { SHORTCUTS, SHORTCUT_GROUPS } = await import(pathToFileURL(`${app}/src/lib/kit/shortcutTable.ts`));
for (const lang of ['nb', 'en']) {
  const module = await import(pathToFileURL(`${app}/src/lib/modules/i18n/lang/${lang}.ts`));
  const texts = module.default ?? module.en;
  const name = (s) => texts[s.label].replace('{n}', s.n);
  const out = SHORTCUT_GROUPS.map((g) => {
    const rows = SHORTCUTS.filter((s) => s.group === g.id).map((s) => `| ${s.keys.map((k) => `\`${k.replace('Plus', '+').replace('Minus', '-')}\``).join(', ')} | ${name(s)} |`);
    return `## ${texts[g.label]} {#${g.id}}\n| ${lang === 'nb' ? 'Taster | Handling' : 'Keys | Action'} |\n|---|---|\n${rows.join('\n')}`;
  });
  writeFileSync(`content/shortcuts.${lang}.md`, out.join('\n\n') + '\n');
}
