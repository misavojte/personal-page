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
					DEFAULT: '#bc9c22',
					dark: '#5b4529'
				},
				background: {
					DEFAULT: '#000000',
					90: '#292118'
				}
			}
		}
	},
	plugins: [],
	darkMode: 'class'
};
