import type { LayoutData } from './$types';
import { detectLocale } from '../i18n/i18n-util';
import { setLocale } from '../i18n/i18n-svelte';
import { loadLocale } from '../i18n/i18n-util.sync';
import { domain } from '$lib/data/domain';
import type { PageMetadata } from '$lib/types';
import { dev } from '$app/environment';

/** @type {import('./$types').PageLoad} */
export const load = (({ url, route }: { url: URL; route: { id: string } }) => {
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

	// Temporary exceptions for landing page
	const isLandingPage =
		pathname === '/' ||
		pathname === '/en' ||
		pathname === '/cs' ||
		pathname === '/en/' ||
		pathname === '/cs/';

	// Add some default data that can be used by pages
	return {
		url: {
			pathname,
			origin: url.origin
		},
		canonical: `${domain}${pathname}`,
		locale,
		// Default metadata that will be overridden by child pages
		// This ensures every page has at least basic metadata
		metadata: isLandingPage
			? // Landing page metadata
				({
					title: 'Home',
					breadcrumbName: 'Home'
				} as PageMetadata)
			: // Force child routes to provide their metadata unless explicitly excepted
				dev
				? ({
						title: `⚠️ Missing Metadata: ${route.id}`,
						breadcrumbName: '⚠️ Missing Metadata'
					} as PageMetadata)
				: null
	};
}) satisfies LayoutData;

export const prerender = true;
export const trailingSlash = 'always'; // or 'never' if the structure is /bibliography.html and not /bibliography/index.html
