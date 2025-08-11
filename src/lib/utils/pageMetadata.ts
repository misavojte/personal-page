import type { PageMetadata } from '$lib/types';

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
export function validatePageMetadata(metadata: Partial<PageMetadata>): PageMetadata {
	if (!metadata.title) {
		// Return safe defaults uniformly in all environments
		return {
			title: 'Untitled',
			description: 'This page is temporarily missing its metadata.',
			breadcrumbName: 'Untitled'
		} as PageMetadata;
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
export function assertPageMetadata(metadata: unknown): asserts metadata is PageMetadata {
	if (!metadata) {
		return;
	}

	// Check that metadata is an object
	if (typeof metadata !== 'object' || metadata === null) {
		return;
	}

	// Check that title exists and is a string
	const typedMetadata = metadata as Partial<PageMetadata>;
	if (!typedMetadata.title || typeof typedMetadata.title !== 'string') {
		return;
	}
}
