/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#fafafa',
        muted: '#737373',
        'muted-foreground': '#a3a3a3',
        border: '#27272a',
        input: '#18181b',
        ring: '#71717a',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#e4e4e7',
            a: {
              color: '#3b82f6',
              '&:hover': {
                color: '#60a5fa',
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
};
