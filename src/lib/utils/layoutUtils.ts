/**
 * Check if a path is a landing page (home page)
 */
export function isLandingPagePath(pathname: string): boolean {
	return extractPathWithoutLocale(pathname) === '';
}

/**
 * Extract locale from URL pathname
 */
export function extractLocaleFromPath(pathname: string): string {
	const segments = pathname.split('/').filter(Boolean);
	const possibleLocale = segments.length > 0 ? segments[0] : 'en';

	// Only return valid locales, otherwise default to 'en'
	return ['en', 'cs'].includes(possibleLocale) ? possibleLocale : 'en';
}

/**
 * Extract path without locale prefix
 */
export function extractPathWithoutLocale(path: string): string {
	if (path.startsWith('/en') || path.startsWith('/cs')) {
		const withoutLocale = path.substring(3);
		// Treat root path "/" as empty string to correctly detect landing page
		if (withoutLocale === '/' || withoutLocale === '') return '';
		return withoutLocale;
	}
	return path === '/' ? '' : path;
}

/**
 * Create navigation item lookup map for breadcrumbs
 */
export function createNavItemMap(navItems: { href: string; name: string }[]): Map<string, string> {
	const map = new Map();
	navItems.forEach((item) => {
		const pathStr = String(item.href);
		const cleanPath = extractPathWithoutLocale(pathStr);
		// Normalize: strip trailing slash so it matches breadcrumb builder's currentPath
		const normalizedPath =
			cleanPath.endsWith('/') && cleanPath !== '/' ? cleanPath.slice(0, -1) : cleanPath;
		if (normalizedPath) {
			map.set(normalizedPath, item.name);
		}
	});
	return map;
}

/**
 * Capitalize first letter of segment
 */
export function capitalizeSegment(segment: string): string {
	return segment.charAt(0).toUpperCase() + segment.slice(1);
}

/**
 * Get appropriate label for breadcrumb segment
 */
export function getBreadcrumbLabel(
	index: number,
	segments: string[],
	currentPath: string,
	metadata: { breadcrumbName?: string } | null,
	navItemMap: Map<string, string>,
	segment: string
): string {
	// Use metadata breadcrumbName for the last segment
	if (index === segments.length - 1 && metadata?.breadcrumbName) {
		return metadata.breadcrumbName;
	}

	// Check if it's a main nav item
	if (navItemMap.has(currentPath)) {
		const navLabel = navItemMap.get(currentPath);
		return navLabel ? navLabel.toString() : capitalizeSegment(segment);
	}

	// Fallback: capitalize the segment
	return capitalizeSegment(segment);
}
