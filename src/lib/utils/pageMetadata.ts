import type { PageMetadata } from '$lib/types';
import { error } from '@sveltejs/kit';
import { dev } from '$app/environment';

// Default metadata for pages that don't provide their own
const defaultMetadata: Partial<PageMetadata> = {
	description: 'Default page description'
};

/**
 * Validates page metadata to ensure mandatory fields are present
 * @param metadata The page metadata to validate
 * @param routeId The route ID for better error messages
 * @throws {Error} If mandatory fields are missing
 */
export function validatePageMetadata(
	metadata: Partial<PageMetadata>,
	routeId?: string
): PageMetadata {
	if (!metadata.title) {
		// In development, show detailed error
		if (dev) {
			throw error(
				500,
				`Page metadata missing mandatory title field${routeId ? ` in route ${routeId}` : ''}`
			);
		} else {
			// In production, use a generic error
			throw error(500, 'Page metadata missing mandatory title field');
		}
	}

	// Merge with defaults for optional fields
	return {
		...defaultMetadata,
		...metadata
	} as PageMetadata;
}

/**
 * Get breadcrumb name from page metadata
 * @param metadata The page metadata
 * @returns The breadcrumb name or the title if not specified
 */
export function getBreadcrumbName(metadata: PageMetadata): string {
	return metadata.breadcrumbName || metadata.title;
}

/**
 * Asserts that a page has valid metadata
 * This can be called in page load functions to force metadata to be defined
 * @param metadata The page metadata to check
 * @param routeId The route ID for better error messages
 */
export function assertPageMetadata(
	metadata: unknown,
	routeId?: string
): asserts metadata is PageMetadata {
	if (!metadata) {
		throw error(
			500,
			`Missing page metadata${routeId ? ` in route ${routeId}` : ''}. Each page must define metadata with a title.`
		);
	}

	// Check that metadata is an object
	if (typeof metadata !== 'object' || metadata === null) {
		throw error(
			500,
			`Invalid page metadata${routeId ? ` in route ${routeId}` : ''}. Metadata must be an object.`
		);
	}

	// Check that title exists and is a string
	const typedMetadata = metadata as Partial<PageMetadata>;
	if (!typedMetadata.title || typeof typedMetadata.title !== 'string') {
		throw error(
			500,
			`Page metadata missing mandatory title field${routeId ? ` in route ${routeId}` : ''}`
		);
	}
}
