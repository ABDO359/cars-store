/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        pureWhite: '#FFFFFF',
        silver: '#E4E4E4',
        // Update ignition to neon blue for the reviews wireframe match, 
        // Or keep red if that was existing. The prompt said "neon blue or red", so we keep ignition as before.
        ignition: '#FF3E00'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 50s linear infinite',
      }
    },
  },
  plugins: [],
}
