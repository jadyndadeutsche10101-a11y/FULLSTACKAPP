/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#172033',
        mist: '#F5F7FB',
        ocean: '#1D72B8',
        coral: '#EF6F6C',
        leaf: '#2E9D67'
      },
      boxShadow: {
        premium: '0 18px 50px rgba(23, 32, 51, 0.12)'
      }
    }
  },
  plugins: []
};

