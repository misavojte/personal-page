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
				primary: '#b16060'
			}
		}
	},
	plugins: [],
	darkMode: 'class'
};
