import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { berry: '#FF5B78', orange: '#FF9638', lemon: '#FFD84D', lime: '#83D957', mint: '#C8F5D2', purple: '#9273F8', sky: '#75D9F5', cream: '#FFF9EF', ink: '#28352E' }, borderRadius: { '4xl': '2rem' } } }, plugins: [] };
export default config;
