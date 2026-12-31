// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://watchparty.app',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks/') })],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['minter.ngrok.io']
    }
  }
});