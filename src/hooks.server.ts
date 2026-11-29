import { detectLocale } from 'typesafe-i18n/detectors';
import { extractLocaleFromPath } from '$lib/utils/layoutUtils';

export function handle({ event, resolve }) {
	const pathname = event.url.pathname;
	const segment = extractLocaleFromPath(pathname);

	//@ts-expect-error - SvelteKit doesn't have a type for the event object
	const locale = detectLocale(() => [segment]);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', locale)
	});
}
