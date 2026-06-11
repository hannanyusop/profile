import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://hannan.dev',
  vite: {
    ssr: {
      external: ['lucide-react']
    }
  }
});
