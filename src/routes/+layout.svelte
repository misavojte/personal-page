<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import LL from '../i18n/i18n-svelte';
	import { domain } from '$lib/data/domain';
	import { page } from '$app/stores';
	import type { BreadcrumbItem, PageMetadata } from '$lib/types';
	import { dev } from '$app/environment';
	import { pageMetadata } from '$lib/stores/pageMetadata';

	import '../app.css';

	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/contact'), name: $LL.contact.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() },
		{ href: $LL.LINK('/conferences'), name: $LL.events.title() }
	];

	// Determine if we're on the landing page
	$: isLandingPage =
		$page.url.pathname === '/' ||
		$page.url.pathname === '/cs/' ||
		$page.url.pathname === '/en/' ||
		$page.url.pathname === '/cs' ||
		$page.url.pathname === '/en';

	// Get the page metadata - now uses our derived store which combines
	// client-side and server-side metadata
	$: metadata = $pageMetadata;

	// Check if page has an error
	$: hasError = !!$page.error;

	// Check if metadata is missing - will show warning in dev mode
	$: isMissingMetadata = !metadata && !isLandingPage && !hasError;

	// Generate breadcrumb items based on the current path
	$: breadcrumbItems = generateBreadcrumbs($page.url.pathname, $page.data, metadata, $page.error);

	// Get the page title from metadata, error, or generate it based on the path
	$: pageTitle = hasError
		? $page.error?.message || $LL.error.title()
		: metadata?.title || generatePageTitle($page.url.pathname, $page.data);

	// Get canonical URL from metadata or generate it
	$: canonical = metadata?.canonical || `${domain}${$page.url.pathname}`;

	// Description from metadata or default
	$: description = metadata?.description || '';

	// Function to generate breadcrumb items from the current path - updated to accept metadata and error
	function generateBreadcrumbs(
		path: string,
		pageData: any = {},
		metadata?: PageMetadata,
		error?: Error
	): BreadcrumbItem[] {
		// Always start with home
		const items: BreadcrumbItem[] = [
			{ label: $LL.branding.title().toString(), href: $LL.LINK('/') }
		];

		// Skip processing if we're on the landing page
		if (isLandingPage) return items;

		// If we have an error, add error breadcrumb
		if (error) {
			items.push({
				label: `${error.message || $LL.error.title()}`
			});
			return items;
		}

		// Remove language prefix if present
		let processedPath = path;
		if (path.startsWith('/en') || path.startsWith('/cs')) {
			processedPath = path.substring(3);
		}
		if (processedPath === '') return items;

		// Split the path into segments
		const segments = processedPath.split('/').filter((segment) => segment !== '');

		// Build the breadcrumb trail
		let currentPath = '';
		segments.forEach((segment, index) => {
			currentPath += `/${segment}`;

			// Get the page title for this segment
			let label: string;

			// First check store-provided metadata (highest priority)
			if (index === segments.length - 1 && metadata?.breadcrumbName) {
				label = metadata.breadcrumbName;
			}
			// Then check page data metadata
			else if (index === segments.length - 1 && pageData.metadata?.breadcrumbName) {
				label = pageData.metadata.breadcrumbName;
			}
			// Handle bibliography items by slug
			else if (segments[index - 1] === 'bibliography' && pageData.publication) {
				// Use publication title from page data
				label = pageData.publication.title[$page.url.pathname.startsWith('/cs') ? 'cs' : 'en'];
			}
			// Handle conference items by slug
			else if (segments[index - 1] === 'conferences' && pageData.event) {
				// Use event title from page data
				label = pageData.event.title[$page.url.pathname.startsWith('/cs') ? 'cs' : 'en'];
			} else label = segment.charAt(0).toUpperCase() + segment.slice(1);

			// Add href for all but the last item (current page)
			const item: BreadcrumbItem =
				index === segments.length - 1 ? { label } : { label, href: $LL.LINK(currentPath) };

			items.push(item);
		});

		return items;
	}

	// Function to generate a page title from the current path
	function generatePageTitle(path: string, pageData: any = {}): string {
		// Remove language prefix if present
		let processedPath = path;
		if (path.startsWith('/en') || path.startsWith('/cs')) {
			processedPath = path.substring(3);
		}

		// Landing page doesn't need a title
		if (processedPath === '' || processedPath === '/') return '';

		// Split the path into segments and get the last segment
		const segments = processedPath.split('/').filter((segment) => segment !== '');
		const lastSegment = segments[segments.length - 1];

		// Check if we're on a bibliography item page
		if (
			segments.length > 1 &&
			segments[segments.length - 2] === 'bibliography' &&
			pageData.publication
		) {
			// Use the publication title from page data
			return pageData.publication.title[$page.url.pathname.startsWith('/cs') ? 'cs' : 'en'];
		}

		// Check if we're on a conference item page
		if (segments.length > 1 && segments[segments.length - 2] === 'conferences' && pageData.event) {
			// Use the event title from page data
			return pageData.event.title[$page.url.pathname.startsWith('/cs') ? 'cs' : 'en'];
		}

		// Use localized titles for known routes
		if (lastSegment === 'bibliography') return $LL.bibliography.title().toString();
		if (lastSegment === 'contact') return $LL.contact.title().toString();
		if (lastSegment === 'conferences') return $LL.events.title().toString();

		// Default to capitalized segment name
		return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
	}
</script>

{#if dev && isMissingMetadata}
	<div class="fixed top-0 left-0 right-0 p-4 bg-red-600 text-white z-50 text-center font-bold">
		Missing page metadata! This page needs to define metadata with title and optional
		breadcrumbName.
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
		<slot />
	</main>
	<Footer />
</div>
