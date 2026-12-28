import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://chaoswithclarity.com',
  integrations: [tailwind({ applyBaseStyles: false })],
  output: 'static',
  adapter: cloudflare(),
});
