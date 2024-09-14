<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import LL from '../i18n/i18n-svelte';

	import '../app.css';

	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() }
	];
</script>

<svelte:head>
	<meta name="msvalidate.01" content="5BB632AB7449932D07018D0E58A9F269" />
</svelte:head>

<div
	class="flex h-full flex-col gap-2 min-h-screen bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300"
>
	<Header {navItems} />
	<main class="flex-grow w-full max-w-screen-lg mx-auto p-6 lg:px-12">
		<slot />
	</main>
	<Footer />
</div>
