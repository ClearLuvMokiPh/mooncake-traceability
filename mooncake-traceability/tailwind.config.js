/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E63946',      // 中秋红
        secondary: '#FFB703',    // 月光黄
        accent: '#FB8500',       // 暖橙色
        dark: '#1D3557',         // 夜空蓝
        light: '#F1FAEE',        // 米色
      },
      fontFamily: {
        sans: ['Noto Sans SC', 'sans-serif'],
        serif: ['Noto Serif SC', 'serif'],
      },
    },
  },
  plugins: [],
}