import type { PageMetadata } from '$lib/types';
import { validatePageMetadata } from './pageMetadata';

/**
 * This is a template file showing how to define page metadata in your application.
 * Copy and adapt this pattern for your page loaders.
 */

/**
 * Example 1: Basic page metadata with mandatory title
 */
export const basicPageMetadata: PageMetadata = validatePageMetadata({
	title: 'Page Title' // Mandatory field
});

/**
 * Example 2: Full page metadata
 */
export const fullPageMetadata: PageMetadata = validatePageMetadata({
	title: 'Page Title', // Mandatory field
	breadcrumbName: 'Shorter Name', // Optional - different name to use in breadcrumbs
	description: 'Page description for SEO', // Optional - for meta description
	canonical: 'https://example.com/custom-url' // Optional - override canonical URL
});

/**
 * Example 3: Dynamic metadata with i18n
 *
 * In a page loader:
 * ```
 * import LL from '$i18n/i18n-svelte';
 *
 * export const load: PageLoad = async ({ parent }) => {
 *     // Get data from parent layout
 *     const parentData = await parent();
 *
 *     // Define page metadata with i18n
 *     const metadata: PageMetadata = validatePageMetadata({
 *         title: $LL.page.title(),
 *         breadcrumbName: $LL.page.breadcrumbName(),
 *         description: $LL.page.description()
 *     });
 *
 *     return {
 *         ...parentData,
 *         metadata
 *     };
 * };
 * ```
 */
