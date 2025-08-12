/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./src/**/*.{html,js,svelte,ts}',
		'./node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}'
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['system-ui', 'sans'] // Set Labrada as the default font for `sans`
			},
			colors: {
				primary: {
					// softened rose
					DEFAULT: '#e26d6d',
					// slightly warmer dark tone for borders/text
					dark: '#6b4545'
				},
				background: {
					// very gentle lightening to improve contrast
					DEFAULT: '#14141b',
					90: '#0e0e14'
				},
				secondary: {
					// softer amber for highlights
					DEFAULT: '#ffd35a',
					dark: '#f2be4b'
				}
			}
		}
	},
	plugins: [],
	darkMode: 'class'
};
