/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#0f172a',
          sky: '#d9f2ff',
          aqua: '#11b8d8',
          mint: '#d9fff6',
          sand: '#fff8ee',
        },
      },
      boxShadow: {
        soft: '0 18px 40px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
