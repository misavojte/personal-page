<script lang="ts">
	import HeaderNavbarLanguageVector from './HeaderNavbarLanguageVector.svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { page } from '$app/stores';
	import { extractPathWithoutLocale } from '$lib/utils/layoutUtils';

	$: currentLocale = $locale ?? 'en';

	// Locales
	const localeDictionary = {
		cs: 'Čeština',
		en: 'English'
	} as const;

	// Extract current path without language prefix
	$: currentPath = extractPathWithoutLocale($page.url.pathname) || '/';

	$: pageLink = (loc: 'en' | 'cs') => (loc === 'en' ? currentPath : `/${loc}${currentPath}`);
</script>

<!-- hreflang alternates are already set globally in +layout.svelte; avoid duplicates here -->

<div class="flex items-center md:order-2 relative">
	<div
		role="group"
		aria-label="Language switcher"
		class="inline-flex rounded-full border border-slate-200 bg-white overflow-hidden"
	>
		<a
			href={pageLink('en')}
			class="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 transition-colors {currentLocale ===
			'en'
				? 'bg-primary/10 text-primary-dark font-semibold'
				: 'text-neutral-600 hover:text-primary-dark hover:bg-neutral-50'}"
			aria-current={currentLocale === 'en' ? 'true' : 'false'}
			aria-label="Switch to English"
			title="English"
			data-sveltekit-preload-data="false"
		>
			<HeaderNavbarLanguageVector locale="en" /> EN
		</a>
		<a
			href={pageLink('cs')}
			class="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 transition-colors {currentLocale ===
			'cs'
				? 'bg-primary/10 text-primary-dark font-semibold'
				: 'text-neutral-600 hover:text-primary-dark hover:bg-neutral-50'}"
			aria-current={currentLocale === 'cs' ? 'true' : 'false'}
			aria-label="Přepnout do češtiny"
			title="Čeština"
			data-sveltekit-preload-data="false"
		>
			<HeaderNavbarLanguageVector locale="cs" /> CS
		</a>
	</div>
	<span class="sr-only">Current language: {localeDictionary[currentLocale]}</span>
	<style>
		.sr-only {
			position: absolute;
			width: 1px;
			height: 1px;
			padding: 0;
			margin: -1px;
			overflow: hidden;
			clip: rect(0, 0, 0, 0);
			white-space: nowrap;
			border-width: 0;
		}
	</style>
</div>
