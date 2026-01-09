/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        shark: '#1D1D1F',
        white: '#FFFFFF',
        athensGray: '#F5F5F7',
        scienceBlue: '#0066CC',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

