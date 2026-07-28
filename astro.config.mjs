// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from "@astrojs/cloudflare";

// `site` drives canonical URLs, the sitemap and Open Graph tags. It points at
// the free workers.dev subdomain the Cloudflare Worker serves from. When a real
// domain is attached, change it here and in `public/robots.txt` together, then
// push - the deploy is automatic.
export default defineConfig({
  site: 'https://denys-ivanenko-portfolio.denys-ivanenko-official.workers.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],

  build: {
    format: 'directory',
  },

  adapter: cloudflare()
});