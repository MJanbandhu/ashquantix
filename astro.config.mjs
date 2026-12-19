// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Configurable deployment URLs for GitHub Pages (project site or custom domain).
// Set SITE_URL and BASE_PATH via environment variables (configured automatically in
// .github/workflows/deploy.yml) or replace these placeholders before manual builds.
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  output: 'static',
  ...(site ? { site } : {}),
  base,
  trailingSlash: 'always',
  integrations: [
    ...(site ? [sitemap()] : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
