/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta costeira usada nos componentes de vitrine e mapa
        sea: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0c4a6e',
          900: '#082f49',
        },
        sand: {
          50: '#fafaf9',
          200: '#e7e5e4',
          700: '#57534e',
        },
      },
      fontFamily: {
        // Stack baseada em fontes do sistema (zero rede no primeiro paint — ver ADR-002)
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
