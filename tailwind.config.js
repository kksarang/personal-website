/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Enitexa.Ai tokens, defined in src/enitexa-theme.css
        ex: {
          bg: 'var(--ex-bg)',
          surface: 'var(--ex-surface)',
          'surface-2': 'var(--ex-surface-2)',
          ink: 'var(--ex-ink)',
          muted: 'var(--ex-muted)',
          faint: 'var(--ex-faint)',
          line: 'var(--ex-line)',
          accent: 'var(--ex-accent)',
          'on-accent': 'var(--ex-on-accent)',
          'accent-text': 'var(--ex-accent-text)',
          'accent-dim': 'var(--ex-accent-dim)',
        },
      },
    },
  },
  plugins: [],
}

