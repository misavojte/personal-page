import type { LayoutData } from './$types';
import { detectLocale } from '../i18n/i18n-util';
import { setLocale } from '../i18n/i18n-svelte';
import { loadLocale } from '../i18n/i18n-util.sync';
import { domain } from '$lib/data/domain';
import type { PageMetadata } from '$lib/types';
import { dev } from '$app/environment';
import { isLandingPagePath, extractLocaleFromPath } from '$lib/utils/layoutUtils';

/**
 * Create appropriate metadata based on page type
 */
function createPageMetadata(
	isLandingPage: boolean,
	routeId: string,
	dev: boolean
): PageMetadata | null {
	if (isLandingPage) {
		return {
			title: 'Home',
			breadcrumbName: 'Home'
		};
	}

	// For non-landing pages, return metadata based on environment
	if (dev) {
		// In development, show a warning that metadata is missing
		return {
			title: `⚠️ Missing Metadata: ${routeId}`,
			breadcrumbName: '⚠️ Missing Metadata'
		};
	}

	// In production, return null - pages must provide their own metadata
	return null;
}

/** @type {import('./$types').PageLoad} */
export const load = (({ url, route }: { url: URL; route: { id: string } }) => {
	const pathname = url.pathname;

	// Extract and set locale
	const segment = extractLocaleFromPath(pathname);
	const locale = detectLocale(() => [segment]);

	// Load and set locale
	loadLocale(locale);
	setLocale(locale);

	// Determine page type and create appropriate metadata
	const isLandingPage = isLandingPagePath(pathname);
	const metadata = createPageMetadata(isLandingPage, route.id, dev);

	return {
		url: {
			pathname,
			origin: url.origin
		},
		canonical: `${domain}${pathname}`,
		locale,
		isLandingPage, // Expose this to child components
		metadata
	};
}) satisfies LayoutData;

export const prerender = true;
export const trailingSlash = 'always'; // or 'never' if the structure is /bibliography.html and not /bibliography/index.html
