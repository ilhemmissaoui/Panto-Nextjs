import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E58411',
        secondary: '#1E1E1E',
        'secondary-bg': '#F7F7F7',
        'orange-custom': '#F6973F',
      },
      maxWidth: {
        'screen-2xl': '1536px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

export default config