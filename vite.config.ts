import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const now = new Date();
const buildDate = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;

export default defineConfig({
	plugins: [sveltekit()],
	define: {
		__BUILD_DATE__: JSON.stringify(buildDate)
	}
});
