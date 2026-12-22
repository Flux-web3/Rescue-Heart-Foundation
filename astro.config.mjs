import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rhafoundation.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Keep links to the old WordPress post working.
  redirects: {
    '/2023/07/29/who-should-care/': '/blog/who-should-care/',
  },
});
