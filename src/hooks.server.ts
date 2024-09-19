import { detectLocale } from 'typesafe-i18n/detectors';

export function handle({ event, resolve }) {
	const pathname = event.url.pathname;
	const segments = pathname.split('/').filter(Boolean); // Split and filter out empty segments
	const segment = segments.length > 0 ? segments[0] : 'en'; // Default to 'en' if no locale is found
	//@ts-expect-error - SvelteKit doesn't have a type for the event object
	const locale = detectLocale(() => [segment]);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', locale)
	});
}
