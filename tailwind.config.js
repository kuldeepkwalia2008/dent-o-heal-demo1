/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F3',
        ink: '#0E2019',
        emerald: {
          DEFAULT: '#146B4A',
          deep: '#0B3D2E',
          light: '#1F8F65',
          soft: '#E7F2EC',
        },
        gold: {
          DEFAULT: '#C9A66B',
          light: '#E4D2AC',
          deep: '#A9803F',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(11, 61, 46, 0.12)',
        gold: '0 8px 24px 0 rgba(201, 166, 107, 0.25)',
        card: '0 4px 20px rgba(14, 32, 25, 0.06)',
        'card-hover': '0 16px 40px rgba(14, 32, 25, 0.12)',
      },
      backgroundImage: {
        'emerald-gradient': 'linear-gradient(135deg, #0B3D2E 0%, #146B4A 55%, #1F8F65 100%)',
        'gold-line': 'linear-gradient(90deg, transparent, #C9A66B, transparent)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
