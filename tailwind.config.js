/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          dark: '#030014',
          card: 'rgba(3, 0, 20, 0.65)',
          light: '#0a052c',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        cyber: {
          blue: '#00f0ff',
          purple: '#bd00ff',
          indigo: '#6600ff',
          pink: '#ff007f',
          teal: '#00ffd8',
        }
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Outfit"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'gradient-flow': 'gradientFlow 12s ease infinite',
        'border-flow': 'borderFlow 4s linear infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.5', filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.3))' },
          '50%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(189, 0, 255, 0.6))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientFlow: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        borderFlow: {
          '0%': { 'border-image-source': 'linear-gradient(to right, #00f0ff, #bd00ff)' },
          '50%': { 'border-image-source': 'linear-gradient(to right, #bd00ff, #00f0ff)' },
          '100%': { 'border-image-source': 'linear-gradient(to right, #00f0ff, #bd00ff)' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glass-glow': '0 8px 32px 0 rgba(31, 38, 135, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.05)',
        'neon-blue': '0 0 20px rgba(0, 240, 255, 0.3), inset 0 0 5px rgba(0, 240, 255, 0.1)',
        'neon-purple': '0 0 20px rgba(189, 0, 255, 0.3), inset 0 0 5px rgba(189, 0, 255, 0.1)',
        'neon-teal': '0 0 20px rgba(0, 255, 216, 0.3), inset 0 0 5px rgba(0, 255, 216, 0.1)',
      },
    },
  },
  plugins: [],
}
