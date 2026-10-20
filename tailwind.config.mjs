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
          canvas: '#1B1E26',
          surface: '#212530',
          card: '#252936',
          hover: '#2E3444',
          border: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'card-dark': '0 20px 40px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
