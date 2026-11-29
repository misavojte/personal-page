<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import CrowDefs from '$lib/book/CrowDefs.svelte';
	import Header from '$lib/Header.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import LL from '../i18n/i18n-svelte';
	import { domain } from '$lib/data/domain';
	import { page } from '$app/stores';
	import { building } from '$app/environment';
	import type { BreadcrumbItem } from '$lib/types';
	import {
		extractPathWithoutLocale,
		createNavItemMap,
		getBreadcrumbLabel
	} from '$lib/utils/layoutUtils';
	import {
		generateBreadcrumbJsonLd,
		wrapInJsonLd,
		generateWebsiteSchema,
		generateProfessionalProfileSchema
	} from '$lib/service/jsonSchemaService';

	import '@fontsource-variable/eb-garamond';
	import '@fontsource-variable/eb-garamond/wght-italic.css';
	import { researchPaths } from '$lib/utils/researchPaths';
	import '../app.css';

	// Main menu
	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/research/'), name: $LL.research.title() },
		{ href: $LL.LINK('/cv/'), name: $LL.about.title() },
		{ href: '#contact', name: $LL.contact.title() }
	];

	// Research categories that have detail pages (/research/<category>/<slug>/).
	// The category itself has no page, so its breadcrumb links to the filtered research list.
	$: researchCategories = [
		{ path: '/research/publications', filter: 'publications', name: $LL.research.filters.publications() },
		{ path: '/research/conferences', filter: 'conferences', name: $LL.research.filters.conferences() },
		{ path: '/research/workshops', filter: 'workshops', name: $LL.research.filters.workshops() },
		{ path: '/research/projects', filter: 'projects', name: $LL.research.filters.projects() },
		{ path: '/research/software', filter: 'software', name: $LL.research.filters.software() }
	];

	// All sections, used for breadcrumb labels
	$: sectionItems = [
		...navItems,
		...researchCategories.map((c) => ({ href: $LL.LINK(`${c.path}/`), name: c.name }))
	];
	$: breadcrumbHrefs = new Map(
		researchCategories.map((c) => [c.path, $LL.LINK(researchPaths.list(c.filter))])
	);

	// Page state (simplified using server data)
	$: isLandingPage = $page.data.isLandingPage;
	$: metadata = $page.data.metadata;
	$: hasError = !!$page.error;

	// Page information
	$: pageTitle = hasError ? `${$LL.error.label()} ${$page.status || 500}` : metadata?.title || '';
	$: pageNum = $page.params.page ? parseInt($page.params.page, 10) : 1;
	$: pageSuffix = pageNum > 1 ? ` (${$LL.pagination.page(pageNum)})` : '';
	$: tabTitle = pageTitle
		? `${pageTitle}${pageSuffix} | ${$LL.branding.title()}`
		: $LL.branding.title();
	$: canonical = (() => {
		if (metadata?.canonical) return metadata.canonical;
		const raw = `${domain}${$page.url.pathname}`;
		return raw.endsWith('/') ? raw : raw + '/';
	})();
	$: description = metadata?.description || '';
	$: breadcrumbItems = generateBreadcrumbs($page.url.pathname, metadata, $page.error, sectionItems);
	// Hreflang alternates
	$: processedPath = extractPathWithoutLocale($page.url.pathname);
	$: segments = processedPath.split('/').filter(Boolean);
	$: isEventDetail = segments[0] === 'conferences' && segments.length >= 2;
	$: isBibliographyDetail = segments[0] === 'bibliography' && segments.length >= 2;
	$: ogType = isEventDetail ? 'event' : isBibliographyDetail ? 'article' : 'website';
	$: enPath = processedPath || '/';
	$: enHref = `${domain.replace(/\/$/, '')}${enPath.endsWith('/') ? enPath : enPath + '/'}`;
	$: csPath = `/cs${processedPath || '/'}`;
	$: csHref = `${domain.replace(/\/$/, '')}${csPath.endsWith('/') ? csPath : csPath + '/'}`;
	// Open Graph locale
	$: currentLocale = $page.data.locale;
	$: ogLocale = currentLocale === 'cs' ? 'cs_CZ' : 'en_US';
	// Social preview image (absolute URL) and accessible alt
	$: ogImage = `${domain}/portrait/vojtechovska-og.jpg`;
	$: ogImageAlt = isBibliographyDetail
		? `${$page.data?.publication?.title?.[currentLocale] || 'Publication'} — ${$LL.branding.title()}`
		: 'Michaela Vojtěchovská';

	// Effective description fallback for detail pages when missing
	$: detailFallbackDescription = isEventDetail
		? $page.data?.event?.description?.[currentLocale] || ''
		: isBibliographyDetail
			? $page.data?.publication?.abstract?.[currentLocale] ||
				$page.data?.publication?.description?.[currentLocale] ||
				''
			: '';
	$: effectiveDescription = description || detailFallbackDescription;

	// SEO structured data for breadcrumbs
	$: breadcrumbJsonLd = shouldGenerateBreadcrumbSchema(breadcrumbItems, isLandingPage, hasError)
		? wrapInJsonLd(generateBreadcrumbJsonLd(breadcrumbItems, domain))
		: '';

	// Website schema for all pages
	$: websiteSchema = wrapInJsonLd(generateWebsiteSchema());
	// Professional profile schema only on landing page
	$: professionalProfileSchema = isLandingPage
		? wrapInJsonLd(generateProfessionalProfileSchema())
		: '';

	// Development warnings removed to keep dev and prod consistent

	/**
	 * Get page title based on current state
	 */
	function getPageTitle(metadata: any): string {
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
				: { label, href: breadcrumbHrefs.get(currentPath) ?? $LL.LINK(`${currentPath}/`) };

			items.push(item);
		}

		return items;
	}
</script>

<svelte:head>
	<title>{tabTitle}</title>
	{#if !hasError}
		<link rel="canonical" href={canonical} />
	{/if}
	{#if effectiveDescription}
		<meta name="description" content={effectiveDescription} />
	{/if}
	<!-- Basic Open Graph tags centralized -->
	<meta property="og:title" content={tabTitle} />
	{#if effectiveDescription}
		<meta property="og:description" content={effectiveDescription} />
	{/if}
	<meta property="og:type" content={ogType} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ogImageAlt} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content={$LL.branding.title()} />
	<meta property="og:locale" content={ogLocale} />
	{#if ogLocale === 'en_US'}
		<meta property="og:locale:alternate" content="cs_CZ" />
	{:else}
		<meta property="og:locale:alternate" content="en_US" />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={tabTitle} />
	{#if effectiveDescription}
		<meta name="twitter:description" content={effectiveDescription} />
	{/if}
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={ogImageAlt} />
	{#if hasError}
		<meta name="robots" content="noindex,nofollow" />
	{/if}
	{#if !hasError}
		<meta name="robots" content="index,follow" />
	{/if}
	{#if breadcrumbJsonLd}
		{@html breadcrumbJsonLd}
	{/if}
	{@html websiteSchema}
	{#if professionalProfileSchema}
		{@html professionalProfileSchema}
	{/if}
	<link rel="alternate" hreflang="en" href={enHref} />
	<link rel="alternate" hreflang="cs" href={csHref} />
	<link rel="alternate" hreflang="x-default" href={enHref} />
</svelte:head>

<div class="flex h-full flex-col min-h-screen">
	<a
		href="#main"
		class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:text-base"
	>
		{$LL.header.skip()}
	</a>
	<Header {navItems} />
	<main id="main" class="flex-grow">
		{#if isLandingPage}
			<slot />
		{:else}
			<HeaderHero {pageTitle} {breadcrumbItems} imprint={hasError ? undefined : $page.data.imprint} />
			<div class="book-page page-body">
				<slot />
			</div>
		{/if}
	</main>
	<Footer />
	<CrowDefs />
</div>

<style>
	.page-body {
		margin-top: 40px;
	}
</style>
