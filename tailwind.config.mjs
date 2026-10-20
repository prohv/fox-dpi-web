/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        fox: {
          orange: '#FF7D3B',
          amber: '#FFA368',
          flame: '#E25B18',
          cream: '#FFF2DF',
          cocoa: '#4E332B',
        },
        slate: {
          canvas: '#12151B',
          surface: '#161922',
          card: '#1E2330',
          hover: '#252B3A',
        },
        beam: {
          cyan: '#2CD4D9',
          lavender: '#A07CFE',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-orange': '0 8px 25px rgba(255, 125, 59, 0.35)',
        'glow-cyan': '0 8px 25px rgba(44, 212, 217, 0.35)',
        'card-dark': '0 20px 40px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
