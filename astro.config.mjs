import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import sidebar from './sidebar.json' with { type: 'json' };

// `## Heading {#anchor}`: the written anchor is the same in both languages.
const anchors = () => (tree) => {
  for (const node of tree.children) {
    const last = node.type === 'heading' && node.children.at(-1);
    const m = last && last.type === 'text' && last.value.match(/\s*\{#([\w-]+)\}$/);
    if (!m) continue;
    last.value = last.value.slice(0, m.index);
    node.data = { hProperties: { id: m[1] } };
  }
};

export default defineConfig({
  site: 'https://holopost-hjelp.0z0.xyz',
  markdown: { processor: unified({ remarkPlugins: [anchors] }) },
  integrations: [
    starlight({
      title: { 'nb-NO': 'Holopost hjelp', 'en-GB': 'Holopost help' },
      defaultLocale: 'root',
      locales: { root: { label: 'Norsk', lang: 'nb-NO' }, en: { label: 'English', lang: 'en-GB' } },
      customCss: ['./src/styles/guide.css', './src/styles/sections.css'],
      sidebar,
    }),
  ],
});
