import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
	darkMode: ['class'],
	content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
	theme: {
		container: {
			center: true,
			padding: '1rem',
			screens: { '2xl': '1200px' },
		},
		extend: {
			colors: {
				brand: {
					DEFAULT: '#00aeb6',
					50: '#e6fbfc',
					100: '#c0f3f5',
					200: '#99eaee',
					300: '#73e1e6',
					400: '#4bd7dd',
					500: '#00aeb6',
					600: '#00959c',
					700: '#0c7c81',
					800: '#0d6468',
					900: '#0d4c4f',
				},
			},
			borderRadius: {
				lg: '16px',
				xl: '18px',
				'2xl': '24px',
			},
			boxShadow: {
				card: '0 10px 30px rgba(0,0,0,0.08)',
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-15px)' },
				},
			},
			animation: {
				float: 'float 4s ease-in-out infinite',
			},
		},
	},
	plugins: [animate],
};

export default config;


