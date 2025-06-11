<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import LL from '../i18n/i18n-svelte';
	import { domain } from '$lib/data/domain';
	import { page } from '$app/stores';
	import type { BreadcrumbItem } from '$lib/types';
	import { dev } from '$app/environment';
	import {
		extractPathWithoutLocale,
		createNavItemMap,
		getBreadcrumbLabel
	} from '$lib/utils/layoutUtils';
	import {
		generateBreadcrumbJsonLd,
		wrapInJsonLd,
		generateWebsiteSchema
	} from '$lib/service/jsonSchemaService';

	import '../app.css';

	// Navigation items
	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/contact'), name: $LL.contact.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() },
		{ href: $LL.LINK('/research-grants'), name: $LL.researchProjects.title() },
		{ href: $LL.LINK('/conferences'), name: $LL.events.title() }
	];

	// Page state (simplified using server data)
	$: isLandingPage = $page.data.isLandingPage;
	$: metadata = $page.data.metadata;
	$: hasError = !!$page.error;

	// Page information
	$: pageTitle = getPageTitle(hasError, $page.error, metadata);
	$: canonical = metadata?.canonical || `${domain}${$page.url.pathname}`;
	$: description = metadata?.description || '';
	$: breadcrumbItems = generateBreadcrumbs($page.url.pathname, metadata, $page.error, navItems);

	// SEO structured data for breadcrumbs
	$: breadcrumbJsonLd = shouldGenerateBreadcrumbSchema(breadcrumbItems, isLandingPage, hasError)
		? wrapInJsonLd(generateBreadcrumbJsonLd(breadcrumbItems, domain))
		: '';

	// Website schema for all pages
	$: websiteSchema = wrapInJsonLd(generateWebsiteSchema());

	// Development warnings
	$: isMissingMetadata = !metadata && !isLandingPage && !hasError;

	/**
	 * Get page title based on current state
	 */
	function getPageTitle(hasError: boolean, error: any, metadata: any): string {
		if (hasError) {
			// Use "Error CODE" / "Chyba CODE" format for page title
			const errorCode = $page.status || 500;
			return `${$LL.error.label()} ${errorCode}`;
		}
		return metadata?.title || '';
	}

	/**
	 * Determine if we should generate breadcrumb schema
	 * Skip for landing pages, errors, and when there are not enough breadcrumbs
	 */
	function shouldGenerateBreadcrumbSchema(
		breadcrumbItems: BreadcrumbItem[],
		isLandingPage: boolean,
		hasError: boolean
	): boolean {
		return !isLandingPage && !hasError && breadcrumbItems.length > 1;
	}

	/**
	 * Generate breadcrumb items - simplified version
	 */
	function generateBreadcrumbs(
		path: string,
		metadata: any,
		error: any,
		navItems: any[]
	): BreadcrumbItem[] {
		// Always start with home
		const items: BreadcrumbItem[] = [
			{ label: $LL.branding.title().toString(), href: $LL.LINK('/') }
		];

		// Skip processing for landing page
		if (isLandingPage) return items;

		// Handle errors explicitly
		if (error) {
			// Use "Error CODE" / "Chyba CODE" format for breadcrumb
			const errorCode = $page.status || 500;
			items.push({
				label: `${$LL.error.label()} ${errorCode}`
			});
			return items;
		}

		// Extract path without locale
		const processedPath = extractPathWithoutLocale(path);
		if (!processedPath) return items;

		// Build breadcrumb trail
		const segments = processedPath.split('/').filter(Boolean);
		const navItemMap = createNavItemMap(navItems);

		let currentPath = '';
		for (let i = 0; i < segments.length; i++) {
			const segment = segments[i];
			currentPath += `/${segment}`;

			const label = getBreadcrumbLabel(i, segments, currentPath, metadata, navItemMap, segment);
			const isLastSegment = i === segments.length - 1;

			const item: BreadcrumbItem = isLastSegment
				? { label }
				: { label, href: $LL.LINK(currentPath) };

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
	{#if breadcrumbJsonLd}
		{@html breadcrumbJsonLd}
	{/if}
	{@html websiteSchema}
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
