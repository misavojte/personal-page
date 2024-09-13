import type { LayoutData } from './$types';
import { detectLocale } from '../i18n/i18n-util';
import { setLocale } from '../i18n/i18n-svelte';
import { loadLocale } from '../i18n/i18n-util.sync';

/** @type {import('./$types').PageLoad} */
export const load = (({ route, params }) => {
	console.log('Detection:', route, params);
	const locale = detectLocale(() => [params.lang ?? '']);
	console.log('Detected locale.a:', locale);
	// TODO: Load and set locale
	loadLocale(locale);
	// Set it
	setLocale(locale);
}) satisfies LayoutData;

export const prerender = true;
