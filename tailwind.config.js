// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class", // or 'media' for system preference
  theme: {
    extend: {
      fontFamily: {
        monts: "Montserrat",
        bruno: "Bruno Ace",
        zen: "Zen Dots",
        michroma: "Michroma",
        orbitron: "Orbitron",
        grot: "Space Grotesk",
      },
      colors: {
        gradient: "#db40f3",
      },
      animation: {
        progress: "progress var(--duration, 5000ms) linear forwards",
      },
      keyframes: {
        progress: {
          "0%": { transform: "scaleX(1)" },
          "100%": { transform: "scaleX(0)" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
