// @ts-check
import { defineConfig } from 'astro/config';
import { DEFAULT_BASE_PATH, DEFAULT_SITE_URL } from './src/config/deploy.mjs';

// En CI, SITE_URL et BASE_PATH sont fournis par GitHub Pages (voir .github/workflows/deploy.yml).
const site = process.env.SITE_URL || DEFAULT_SITE_URL;
const base = process.env.BASE_PATH ?? DEFAULT_BASE_PATH;

export default defineConfig({
  site,
  base: base || '/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
