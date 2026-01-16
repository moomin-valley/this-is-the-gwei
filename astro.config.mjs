// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://this-is-the-gwei.vercel.app',
  build: {
    assets: 'assets'
  }
});
