import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./src/**/*.{html,js,svelte,ts}',
		'./node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}'
	],
	theme: {
		extend: {
			fontFamily: {
				// One book typeface for everything
				sans: ['"EB Garamond Variable"', '"Iowan Old Style"', 'Georgia', 'serif'],
				serif: ['"EB Garamond Variable"', '"Iowan Old Style"', 'Georgia', 'serif']
			},
			colors: {
				// The page is a book: one paper colour, one ink, one red
				paper: '#f8f6f0',
				ink: {
					DEFAULT: '#1d2a30',
					soft: '#566269'
				},
				red: {
					...colors.red,
					DEFAULT: '#a43e1e'
				},
				// Greys lean towards the ink
				neutral: {
					...colors.stone,
					300: '#c5cbce',
					400: '#8c979c',
					500: '#6a777d',
					600: '#566269',
					700: '#36454c',
					800: '#1d2a30',
					900: '#1d2a30'
				},
				gray: colors.stone,
				slate: colors.stone,
				// Older names kept so existing components pick up the new palette
				primary: {
					DEFAULT: '#a43e1e',
					dark: '#1d2a30'
				},
				divider: 'rgba(29, 42, 48, 0.22)',
				ornament: '#1d2a30',
				background: {
					DEFAULT: '#f8f6f0',
					90: '#f8f6f0'
				},
				secondary: {
					DEFAULT: '#a43e1e',
					dark: '#7f2f16'
				}
			}
		}
	},
	plugins: []
};
