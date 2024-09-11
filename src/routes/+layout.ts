import type { LayoutData } from './$types';
import { detectLocale } from '../i18n/i18n-util';
import { loadLocaleAsync } from '../i18n/i18n-util.async';
import { setLocale } from '../i18n/i18n-svelte';

export const load = (async (event) => {
	const locale = detectLocale(() => [event.params.lang ?? '']);
	// TODO: Load and set locale
	await loadLocaleAsync(locale);
	// Set it
	setLocale(locale);
	return event.data;
}) satisfies LayoutData;
