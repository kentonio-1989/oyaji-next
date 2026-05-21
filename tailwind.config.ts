import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary:   '#1A2744',
        accent:    '#F4600C',
        accent2:   '#F5C400',
        secondary: '#2E7D32',
        emergency: '#C62828',
        'emergency-bg': '#FFEBEE',
        members: {
          DEFAULT: '#0D3B6E',
          dark:    '#081F3F',
          accent:  '#1565C0',
          light:   '#E8F0FE',
        },
      },
      fontFamily: {
        body:    ['var(--font-noto)', 'sans-serif'],
        display: ['var(--font-oswald)', 'var(--font-noto)', 'sans-serif'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
      },
    },
  },
  plugins: [],
}
export default config
