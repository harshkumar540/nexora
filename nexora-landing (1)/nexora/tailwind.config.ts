import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cabinet Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        background: 'hsl(220, 18%, 7%)',
        foreground: 'hsl(0, 0%, 97%)',
        primary: 'hsl(195, 100%, 55%)',
        secondary: 'hsl(220, 15%, 13%)',
        muted: 'hsl(220, 12%, 11%)',
        border: 'hsl(220, 14%, 18%)',
        accent: 'hsl(195, 100%, 55%)',
      },
    },
  },
  plugins: [],
}

export default config
