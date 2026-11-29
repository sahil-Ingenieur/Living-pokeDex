/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        night: {
          950: '#05070f',
          900: '#0a0f1e',
          800: '#101729',
          700: '#182038',
          600: '#232c4a'
        },
        dex: {
          red: '#ff4d5e',
          gold: '#ffcb05',
          blue: '#4d9dff'
        }
      },
      boxShadow: {
        'glow-red': '0 0 40px -10px rgba(255, 77, 94, 0.55)',
        'glow-blue': '0 0 40px -10px rgba(77, 157, 255, 0.55)',
        card: '0 18px 40px -24px rgba(0, 0, 0, 0.75)'
      }
    }
  },
  plugins: []
}
