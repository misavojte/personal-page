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
					// Dusted Moravian Blue (calm, darker, folklore-inspired)
					DEFAULT: '#4a6fa5',
					// Deeper tone for text/borders
					dark: '#2e4a75'
				},
				divider: 'rgba(74, 111, 165, 0.2)', // Dusted blue divider
				background: {
					// Clean light background
					DEFAULT: '#ffffff',
					90: '#f8fafc'
				},
				secondary: {
					// Soft warm linen/gold for contrast (folklore inspiration)
					DEFAULT: '#e6c288',
					dark: '#cba366'
				}
			}
		}
	},
	plugins: [],
	darkMode: 'class'
};
