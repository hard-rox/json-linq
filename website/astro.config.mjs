import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { codeGroup, codeThemes } from './src/code.mjs';

const base = '/json-linq';

// Docs link to `page.md` so they work on GitHub; point those at site routes here.
const docLinks = {
  name: 'doc-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const match = /^(?:\.\/)?([\w-]+)\.md(#.*)?$/.exec(node.properties?.href ?? '');
      if (match) ctx.setProperty(node, 'href', `${base}/${match[1].toLowerCase()}/${match[2] ?? ''}`);
    },
  },
};

export default defineConfig({
  site: 'https://hard-rox.github.io',
  base,
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ hastPlugins: [docLinks] }),
    shikiConfig: { themes: codeThemes, defaultColor: 'light-dark()', transformers: [codeGroup] },
  },
  vite: { plugins: [tailwindcss()] },
});
