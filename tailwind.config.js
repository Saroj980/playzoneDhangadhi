/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue,html}",
  ],

  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F8FAFC',
          dark: '#0B0F19',
        },
        primary: {
          DEFAULT: '#FF5364',
          hover: '#E13D4E',
          light: '#FFF1F2',
          dark: '#CC3243',
        },
        secondary: {
          DEFAULT: '#38BDF8',
          hover: '#0284C7',
          light: '#F0F9FF',
        },
        gold: {
          DEFAULT: '#FFB800',
          hover: '#E0A200',
          light: '#FFFBEB',
        },
        mint: {
          DEFAULT: '#10B981',
          hover: '#059669',
          light: '#ECFDF5',
        },
        dark: {
          DEFAULT: '#0F172A',
          card: '#121929',
          surface: '#1E293B',
          muted: '#334155',
          soft: '#64748B',
        },
        surface: {
          card: '#FFFFFF',
          muted: '#F1F5F9',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        display: ['Fredoka', 'Nunito', 'Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        fredoka: ['Fredoka', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Nunito', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'Nunito', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'xl': '14px',
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tight: '-0.03em',
      },
      boxShadow: {
        'soft-xs': '0 1px 3px 0 rgba(15, 23, 42, 0.04)',
        'soft-sm': '0 2px 8px 0 rgba(15, 23, 42, 0.05)',
        'soft-md': '0 8px 24px -4px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 16px 36px -6px rgba(15, 23, 42, 0.12)',
        'soft-xl': '0 24px 48px -12px rgba(15, 23, 42, 0.16)',
        'glow-primary': '0 10px 28px -6px rgba(255, 83, 100, 0.38)',
        'glow-secondary': '0 10px 28px -6px rgba(56, 189, 248, 0.35)',
        'glow-gold': '0 10px 28px -6px rgba(255, 184, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
