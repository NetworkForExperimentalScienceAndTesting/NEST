import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0C0D',
        text: '#E7E7E7',
        live: '#6EE7B7',
        hazard: '#F59E0B',
        umbrella: '#A31217'
      },
      boxShadow: {
        insetthin: 'inset 0 0 0 1px rgba(255,255,255,0.08)'
      },
      fontFamily: {
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      }
    }
  },
  plugins: []
} satisfies Config
