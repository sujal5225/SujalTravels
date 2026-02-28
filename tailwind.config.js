export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#050505",
        accent: {
          primary: "#FFFFFF",
          secondary: "#afff00", // Vibrant Green from screenshot
        },
        glass: "rgba(255, 255, 255, 0.1)",
        glassDark: "rgba(0, 0, 0, 0.2)",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'anti-gravity': 'anti-gravity 10s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'anti-gravity': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-15px) rotate(2deg)' },
          '66%': { transform: 'translateY(10px) rotate(-2deg)' },
        }
      }
    },
  },
  plugins: [],
}
