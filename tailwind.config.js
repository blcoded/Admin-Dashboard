import tailwindcssAnimate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0f1e',
        panel: '#111827', // A slightly lighter dark for panels
        accent: '#00f0ff',
        text: '#f3f4f6',
        muted: '#9ca3af',
        border: '#1f2937',
        status: {
          red: '#ef4444',
          amber: '#f59e0b',
          green: '#10b981',
          blue: '#3b82f6',
          grey: '#6b7280',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      }
    },
  },
  plugins: [tailwindcssAnimate],
}
