/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,mdx}',
    './.storybook/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // Design tokens — extended as components are documented.
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        roboto:  ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
