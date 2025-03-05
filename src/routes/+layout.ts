import type { LayoutData } from './$types';
import { detectLocale } from '../i18n/i18n-util';
import { setLocale } from '../i18n/i18n-svelte';
import { loadLocale } from '../i18n/i18n-util.sync';

/** @type {import('./$types').PageLoad} */
export const load = (({ url }: { url: URL }) => {
	// Extract the first segment of the pathname as the locale
	const pathname = url.pathname;
	const segments = pathname.split('/').filter(Boolean); // Split and filter out empty segments
	const segment = segments.length > 0 ? segments[0] : 'en'; // Default to 'en' if no locale is found
	const locale = detectLocale(() => [segment]);
	console.log('Detected locale:', locale);
	console.log('Detected pathname:', pathname);

	// TODO: Load and set locale
	loadLocale(locale);
	// Set it
	setLocale(locale);
}) satisfies LayoutData;

export const prerender = true;
export const trailingSlash = 'always'; // or 'never' if the structure is /bibliography.html and not /bibliography/index.html
