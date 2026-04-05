import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        jost: ['var(--font-jost)', 'sans-serif'],
      },
      colors: {
        bg: '#0c0b09',
        bg2: '#111009',
        gold: '#c9a84c',
        'gold-light': '#e2c97e',
        'gold-dim': '#8a6e2f',
        cream: '#f2ead8',
        'cream-dim': '#a89f8c',
        white: '#faf8f3',
      },
      borderColor: {
        DEFAULT: 'rgba(201, 168, 76, 0.18)',
        soft: 'rgba(201, 168, 76, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
