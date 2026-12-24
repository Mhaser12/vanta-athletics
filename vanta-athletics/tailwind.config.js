/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vanta: {
          bg: '#101010',
          secondary: '#181818',
          card: '#202020',
          text: '#F5F5F2',
          muted: '#A0A0A0',
          accent: '#C5F443',
          border: '#303030',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Sora', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
