module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: { 
    extend: {
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        brand: ["Poppins", "system-ui", "sans-serif"],
      },
    }
  },
  plugins: [],
  darkMode: "class",
};
