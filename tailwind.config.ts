import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          pink: '#FFB6C1',
          peach: '#FFDAB9',
          sky: '#87CEEB',
          lavender: '#E6E6FA',
          mint: '#98FF98',
          cream: '#FFF9F0',
        }
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #FFB6C1 0%, #FFDAB9 100%)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
