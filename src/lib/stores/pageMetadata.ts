import { writable, derived } from 'svelte/store';
import type { PageMetadata } from '$lib/types';
import { page } from '$app/stores';

// Create a writable store for client-side metadata updates
export const clientMetadata = writable<PageMetadata | null>(null);

// Create a derived store that combines server-side and client-side metadata
// Priority: client metadata (from components) > page data metadata (from loaders)
export const pageMetadata = derived([page, clientMetadata], ([$page, $clientMetadata]) => {
	// Client metadata overrides server metadata if provided
	if ($clientMetadata) {
		return $clientMetadata;
	}

	// Otherwise use metadata from page data
	return $page.data.metadata as PageMetadata | undefined;
});

/**
 * Sets the page metadata from a component
 * @param metadata The metadata to set
 */
export function setPageMetadata(metadata: PageMetadata): void {
	clientMetadata.set(metadata);
}

/**
 * Update specific fields of the current page metadata
 * @param updates Partial updates to apply to the current metadata
 */
export function updatePageMetadata(updates: Partial<PageMetadata>): void {
	clientMetadata.update((current) => {
		if (!current) {
			// If no current metadata, treat updates as the full metadata
			return updates as PageMetadata;
		}

		// Otherwise merge with existing metadata
		return {
			...current,
			...updates
		};
	});
}

/**
 * Reset client-side metadata override
 * This allows falling back to server-defined metadata
 */
export function resetPageMetadata(): void {
	clientMetadata.set(null);
}
