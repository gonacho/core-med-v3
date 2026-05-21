import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://coremedcenter.com',
  output: 'server',
  adapter: cloudflare({
    imageService: 'cloudflare',
    platformProxy: {
      enabled: true,
    },
  }),
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/privacy-policy') && !page.includes('/sitemap'),
    }),
  ],
  vite: {
    build: {
      cssCodeSplit: false,
    },
  },
});
