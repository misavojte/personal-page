import type { LayoutData } from './$types';
import { detectLocale } from '../../i18n/i18n-util';
import { setLocale } from '../../i18n/i18n-svelte';
import { loadLocale } from '../../i18n/i18n-util.sync';

/** @type {import('./$types').PageLoad} */
export const load = (({ params }) => {
	const locale = detectLocale(() => [params.lang ?? '']);
	console.log('Detected localee:', locale);
	console.log('Detected localee:', params);
	// TODO: Load and set locale
	loadLocale(locale);
	// Set it
	setLocale(locale);
}) satisfies LayoutData;

export const prerender = true;
