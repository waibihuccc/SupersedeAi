/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        action: '#0066cc',
        ink: '#1d1d1f',
        parchment: '#f5f5f7',
        tile: '#272729',
        tile2: '#2a2a2c',
        hairline: '#e0e0e0',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        apple: '18px',
      },
      boxShadow: {
        product: 'rgba(0, 0, 0, 0.22) 3px 5px 30px 0',
      },
    },
  },
  plugins: [],
};
