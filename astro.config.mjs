import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hannan.dev',
  vite: {
    ssr: {
      external: ['lucide-react']
    }
  }
});
