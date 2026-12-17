import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Index the rendered WebPage metadata so the sitemap uses Astro's exact URLs,
// including Chinese slugs, and the same dates that readers of JSON-LD see.
const pageDates = new Map();
const collectPageDates = {
  name: 'sitemap-page-dates',
  hooks: {
    async 'astro:build:done'({ assets }) {
      pageDates.clear();
      for (const files of assets.values()) {
        for (const file of files) {
          if (!file.pathname.endsWith('.html')) continue;
          const html = await readFile(file, 'utf8');
          const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
          if (!json) continue;
          const page = JSON.parse(json)['@graph']?.find(node => node['@type'] === 'WebPage');
          if (page?.dateModified) pageDates.set(page.url, page.dateModified);
        }
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.cl1gh7.top/',
  base: '/',
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    mdx(),
    collectPageDates,
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        item.lastmod = pageDates.get(item.url);
        // 为不同类型的页面设置不同的优先级和更新频率
        if (item.url === 'https://www.cl1gh7.top/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (item.url.includes('/posts/')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/projects/')) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/studies/')) {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/notes/')) {
          item.priority = 0.6;
          item.changefreq = 'weekly';
        }
        return item;
      }
    })
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  }
});