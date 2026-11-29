import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hualianhou.cn',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
