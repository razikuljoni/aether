/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '../shared/src/**/*.{js,ts,jsx,tsx}',
    '../remote-*/src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#05070A',
        'surface': '#0D1117',
        'surface-glass': 'rgba(13, 17, 23, 0.7)',
        'neon': '#00F0FF',
        'solar': '#FFB800',
        'danger': '#FF3D00',
        'text-primary': '#E6EDF3',
        'text-secondary': '#8B949E',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
