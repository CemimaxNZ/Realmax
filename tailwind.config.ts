import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#18dbcb',
          charcoal: '#111827',
          muted: '#6B7280',
          line: '#E5E7EB',
          soft: '#F4F7FB',
          warm: '#FAFAFA'
        }
      },
      boxShadow: {
        premium: '0 24px 80px rgba(17, 24, 39, 0.12)',
        soft: '0 18px 44px rgba(24, 219, 203, 0.18)'
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top right, rgba(24,219,203,0.18), transparent 32%), radial-gradient(circle at left center, rgba(24,219,203,0.08), transparent 30%), linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)',
        'grid-faint':
          'linear-gradient(rgba(17,24,39,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.03) 1px, transparent 1px)'
      },
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui']
      },
      maxWidth: {
        '8xl': '90rem'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' }
        }
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 12s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
