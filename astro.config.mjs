// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` drives canonical URLs, the sitemap and Open Graph tags. It currently
// points at the free Cloudflare Pages subdomain. When a real domain is attached,
// change it here and in `public/robots.txt` together, then redeploy.
export default defineConfig({
  site: 'https://denys-ivanenko-portfolio.pages.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
