/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      colors: {
        ivory: '#F5F2EC',
        charcoal: '#1C1C1E',
        'warm-gray': '#8C8680',
        burgundy: '#6B2737',
        'light-burgundy': '#8B3347',
        gold: '#C4A55A',
        'off-white': '#FAFAF8',
      },
      letterSpacing: {
        'ultra-wide': '0.3em',
        'widest-2': '0.2em',
      }
    },
  },
  plugins: [],
}
