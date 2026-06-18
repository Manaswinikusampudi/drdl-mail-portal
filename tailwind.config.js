/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A192F',
        panel: '#112240',
        surface: '#0F2138',
        slateline: '#233554',
        aqua: { DEFAULT: '#64FFDA', deep: '#0BC5A0' },
        mist: '#F5F7FA',
        muted: '#8B9BB8',
        amber: '#F0B429',
        violet: '#9D8DF1',
        sky: '#5BA8FF',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontWeight: { 500: '500', 600: '600', 700: '700' },
      boxShadow: {
        glow: '0 0 0 1px rgba(100,255,218,0.18), 0 10px 44px -14px rgba(100,255,218,0.30)',
        panel: '0 16px 50px -22px rgba(2,8,20,0.75)',
      },
      keyframes: {
        ticker: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeup: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        sweep: { '0%': { backgroundPosition: '-160% 0' }, '100%': { backgroundPosition: '260% 0' } },
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
        fadeup: 'fadeup .4s ease both',
        pulseDot: 'pulseDot 1.6s ease-in-out infinite',
        sweep: 'sweep 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
