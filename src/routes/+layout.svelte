<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import LL from '../i18n/i18n-svelte';
	import { domain } from '$lib/data/domain';
	import { page } from '$app/stores';
	import type { BreadcrumbItem } from '$lib/types';
	import { dev } from '$app/environment';

	import '../app.css';

	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/contact'), name: $LL.contact.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() },
		{ href: $LL.LINK('/research-grants'), name: $LL.researchProjects.title() },
		{ href: $LL.LINK('/conferences'), name: $LL.events.title() }
	];

	// Determine if we're on the landing page
	$: isLandingPage =
		$page.url.pathname === '/' ||
		$page.url.pathname === '/cs/' ||
		$page.url.pathname === '/en/' ||
		$page.url.pathname === '/cs' ||
		$page.url.pathname === '/en';

	// Get the page metadata exclusively from server-side (+page.ts files)
	$: metadata = $page.data.metadata;

	// Check if page has an error
	$: hasError = !!$page.error;

	// Check if metadata is missing - will show warning in dev mode
	$: isMissingMetadata = !metadata && !isLandingPage && !hasError;

	// Generate breadcrumb items based on the current path and data
	$: breadcrumbItems = generateBreadcrumbs($page.url.pathname, $page.data, $page.error);

	// Get the page title from metadata, error, or default
	$: pageTitle = hasError ? $page.error?.message || 'Error' : metadata?.title || '';

	// Get canonical URL from metadata or generate it
	$: canonical = metadata?.canonical || `${domain}${$page.url.pathname}`;

	// Description from metadata or default
	$: description = metadata?.description || '';

	/**
	 * Generate breadcrumb items based on the URL path, ensuring all segments are included
	 * Uses i18n labels from metadata when available
	 */
	function generateBreadcrumbs(path: string, pageData: any = {}, error?: any): BreadcrumbItem[] {
		// Always start with home
		const items: BreadcrumbItem[] = [
			{ label: $LL.branding.title().toString(), href: $LL.LINK('/') }
		];

		// Skip processing if we're on the landing page
		if (isLandingPage) return items;

		// If we have an error, add error breadcrumb
		if (error) {
			items.push({
				label: error.message || 'Error'
			});
			return items;
		}

		// Extract language code if present, but only for path processing
		// We don't add it back for $LL.LINK() since it handles localization
		let langPrefix = '';
		let processedPath = path;
		if (path.startsWith('/en') || path.startsWith('/cs')) {
			langPrefix = path.substring(0, 3);
			processedPath = path.substring(3);
		}
		if (processedPath === '') return items;

		// Split the path into segments
		const segments = processedPath.split('/').filter((segment) => segment !== '');

		// Create a lookup map for nav items to get their labels
		// Normalize navItem paths for comparison
		const navItemMap = new Map();
		navItems.forEach((item) => {
			// Strip any language prefix from nav item href
			let itemPath = item.href;
			const pathStr = String(itemPath);
			if (pathStr.startsWith('/en/') || pathStr.startsWith('/cs/')) {
				navItemMap.set(pathStr.substring(3), item.name);
			} else {
				navItemMap.set(itemPath, item.name);
			}
		});

		// Build the breadcrumb trail segment by segment
		let currentPath = '';
		for (let i = 0; i < segments.length; i++) {
			const segment = segments[i];
			currentPath += `/${segment}`;

			// Determine the label for this segment
			let label: string;

			// Use the current page metadata breadcrumbName for the last segment
			if (i === segments.length - 1 && pageData.metadata?.breadcrumbName) {
				label = pageData.metadata.breadcrumbName;
			}
			// Check if it's a main nav item
			else if (navItemMap.has(currentPath)) {
				const navLabel = navItemMap.get(currentPath);
				label = navLabel ? navLabel.toString() : segment.charAt(0).toUpperCase() + segment.slice(1);
			}
			// Fallback: capitalize the segment
			else {
				label = segment.charAt(0).toUpperCase() + segment.slice(1);
			}

			// Add the breadcrumb item - only the last one lacks an href
			// Don't include langPrefix here - $LL.LINK will handle it
			const item: BreadcrumbItem =
				i === segments.length - 1 ? { label } : { label, href: $LL.LINK(currentPath) };

			items.push(item);
		}

		return items;
	}
</script>

{#if dev && isMissingMetadata}
	<div class="fixed top-0 left-0 right-0 p-4 bg-red-600 text-white z-50 text-center font-bold">
		Missing page metadata! Each page must define metadata in its +page.ts file with title and
		breadcrumbName using i18n variables.
	</div>
{/if}

<svelte:head>
	<title>{pageTitle ? `${pageTitle} | ${$LL.branding.title()}` : $LL.branding.title()}</title>
	<link rel="canonical" href={canonical} />
	{#if description}
		<meta name="description" content={description} />
	{/if}
</svelte:head>

<div class="flex h-full flex-col min-h-screen">
	<Header {navItems} />
	<main class="flex-grow">
		<HeaderHero layout={isLandingPage ? 'hero' : 'page'} {pageTitle} {breadcrumbItems} />
		{#key pageTitle}
			<div class="mb-24 mt-24 animateen">
				<slot />
			</div>
		{/key}
	</main>
	<Footer />
</div>

<style>
	@keyframes fade-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}
	.animateen {
		animation: fade-in ease-in 0.8s;
	}
</style>
