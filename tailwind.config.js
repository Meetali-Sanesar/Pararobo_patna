/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F4EF',
        ice: '#DCEAFF',
        electric: '#2257C7',
        warmOrange: '#FFB86B',
        sage: '#DCE8DF',
        charcoal: '#252E3D',
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 40px -12px rgba(37, 46, 61, 0.1)',
        card: '0 20px 50px -18px rgba(37, 46, 61, 0.14)',
      },
    },
  },
  plugins: [],
};
