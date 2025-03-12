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
					DEFAULT: '#d96b6b',
					dark: '#684a4a'
				},
				background: {
					DEFAULT: '#1a1a22',
					90: '#0c0c10'
				},
				secondary: {
					DEFAULT: '#ffed4a',
					dark: '#f9d71c'
				}
			}
		}
	},
	plugins: [],
	darkMode: 'class'
};
