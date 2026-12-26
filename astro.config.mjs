import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const hidden = ['/thank-you/', '/free-website-audit/'];

export default defineConfig({
  site: 'https://openwavesdesign.com',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !hidden.some((path) => page.endsWith(path)) })],
});
