import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://limsz.com',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
