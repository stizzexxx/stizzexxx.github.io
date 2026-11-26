import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { black: '#090909', asphalt: '#171717', concrete: '#222222', street: '#FF4B24', bone: '#E7E5DF', dust: '#A4A09A' },
    fontFamily: { bebas: ['var(--f-bebas)', 'var(--f-oswald)', 'Impact', 'sans-serif'], oswald: ['var(--f-oswald)'], sans: ['var(--f-inter)'], mono: ['var(--f-mono)', 'var(--f-inter)', 'monospace'] },
  } },
  plugins: [],
};
export default config;
