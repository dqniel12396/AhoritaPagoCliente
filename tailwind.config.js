/** @type {import('tailwindcss').Config} */
export default {
  // Asegúrate de tener el modo oscuro activado por 'class'
  darkMode: 'class',

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Aquí mapeamos nuestras variables CSS a nombres de clases de Tailwind
      colors: {
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        primary: 'var(--color-primary)',
        accent: 'var(--color-accent)',
        'text-base': 'var(--color-text-base)',
        'text-muted': 'var(--color-text-muted)',
        'border-color': 'var(--color-border)',
      }
    },
  },
  plugins: [],
}