// Lists names written in bold that are not texts of the application: node scripts/check-names.mjs <app checkout>
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const app = resolve(process.argv[2]);
const own = ['Google Meldinger', 'Google Messages', 'HoloPulse', 'HoloView', 'Modul', 'Module'];
let left = 0;
for (const lang of ['nb', 'en']) {
  const module = await import(pathToFileURL(`${app}/src/lib/modules/i18n/lang/${lang}.ts`));
  const texts = new Set(Object.values(module.default ?? module.en));
  for (const [, name] of readFileSync(`content/${lang}.md`, 'utf8').matchAll(/\*\*([^*\n]+)\*\*/g)) {
    if (!texts.has(name) && !own.includes(name)) { console.log(`${lang}: ${name}`); left++; }
  }
}
console.log(`${left} names not in the application`);
