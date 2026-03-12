import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        base: '#050816',
        surface: '#0b1023',
        line: 'rgba(255,255,255,0.08)',
        glow: '#67e8f9',
        violet: '#8b5cf6',
        coral: '#fb7185',
        amber: '#f59e0b'
      },
      boxShadow: {
        glow: '0 0 60px rgba(103,232,249,0.18)',
        violet: '0 0 60px rgba(139,92,246,0.16)'
      },
      backgroundImage: {
        aurora:
          'radial-gradient(circle at 15% 20%, rgba(103,232,249,0.18), transparent 30%), radial-gradient(circle at 85% 15%, rgba(139,92,246,0.16), transparent 28%), radial-gradient(circle at 70% 70%, rgba(245,158,11,0.12), transparent 24%), linear-gradient(180deg, #050816 0%, #070b18 100%)'
      }
    }
  },
  plugins: []
};

export default config;
