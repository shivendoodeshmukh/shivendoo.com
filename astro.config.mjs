import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { prosePlugins } from './src/plugins/markdown.mjs';

// The production CSS minify drops comments. The stamp is the redesign's
// record, and the render checks read it from the served stylesheet.
function hallmarkStamp() {
  const css = readFileSync(new URL('./src/styles/global.css', import.meta.url), 'utf8');
  const stamp = (css.match(/\/\*[\s\S]*?\*\//g) || []).filter((comment) => comment.includes('Hallmark')).join('\n');
  return {
    name: 'hallmark-stamp',
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type !== 'asset' || !item.fileName.endsWith('.css')) continue;
        const source = typeof item.source === 'string' ? item.source : Buffer.from(item.source).toString('utf8');
        if (source.includes('hero:')) continue;
        item.source = `${stamp}\n${source}`;
      }
    },
  };
}

export default defineConfig({
  site: 'https://shivendoo.com',
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [hallmarkStamp()],
  },
  markdown: {
    processor: satteri({
      hastPlugins: prosePlugins,
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
    },
  },
});
