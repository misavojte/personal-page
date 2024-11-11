<script lang="ts">
	import HeaderNavbarLanguageVector from './HeaderNavbarLanguageVector.svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { page } from '$app/stores';
	import { onDestroy } from 'svelte';
	import { browser } from '$app/environment';

	$: currentLocale = $locale ?? 'en';
	$: isHidden = true;

	const handleDropdown = () => {
		isHidden = !isHidden;
		// if now open, add event listener to close on click outside
		if (!isHidden) {
			document.addEventListener('click', handleClickOutside);
		} else {
			document.removeEventListener('click', handleClickOutside);
		}
	};

	const handleClickOutside = (event: MouseEvent) => {
		if (
			event.target instanceof Element &&
			!event.target.closest('[data-dropdown-toggle="language-dropdown-menu"]')
		) {
			isHidden = true;
			if (browser) document.removeEventListener('click', handleClickOutside);
		}
	};

	// Locales
	const localeDictionary = {
		cs: 'Čeština',
		en: 'English'
	};

	// Extract current path without language prefix
	$: currentPath = $page.url.pathname.replace(/^\/(cs|en)/, '') || '/';

	$: pageLink = (locale: string) => {
		return locale === 'en' ? currentPath : `/${locale}${currentPath}`;
	};

	const domain = 'https://vojtechovska.com';

	onDestroy(() => {
		if (browser) document.removeEventListener('click', handleClickOutside);
	});
</script>

<svelte:head>
	<link rel="alternate" hreflang="en" href={domain + pageLink('en')} />
	<link rel="alternate" hreflang="x-default" href={domain + pageLink('en')} />
	<link rel="alternate" hreflang="cs" href={domain + pageLink('cs')} />
</svelte:head>

<div class="flex p-4 items-center md:order-2 space-x-1 md:space-x-0 rtl:space-x-reverse relative">
	<button
		type="button"
		on:click={handleDropdown}
		data-dropdown-toggle="language-dropdown-menu"
		class="inline-flex items-center font-medium justify-center text-md cursor-pointer text-neutral-700 dark:text-neutral-300 hover:text-orange-400 dark:hover:text-orange-400"
	>
		<HeaderNavbarLanguageVector locale={currentLocale} size="5" />
		{localeDictionary[currentLocale]}
	</button>
	<!-- Dropdown -->
	<div
		class="z-50 my-4 text-base absolute top-full list-none bg-white divide-y divide-neutral-100 rounded-lg dark:bg-neutral-700"
		class:hidden={isHidden}
		id="language-dropdown-menu"
	>
		<ul class="py-2 font-medium" role="none" data-sveltekit-preload-data="false">
			<li>
				<a
					href={pageLink('en')}
					class="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-600 dark:hover:text-white"
					role="menuitem"
				>
					<div class="inline-flex items-center">
						<HeaderNavbarLanguageVector locale="en" />
						{localeDictionary.en}
					</div>
				</a>
			</li>
			<li>
				<a
					href={pageLink('cs')}
					class="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-600 dark:hover:text-white"
					role="menuitem"
				>
					<div class="inline-flex items-center">
						<HeaderNavbarLanguageVector locale="cs" />
						{localeDictionary.cs}
					</div>
				</a>
			</li>
		</ul>
	</div>
</div>
