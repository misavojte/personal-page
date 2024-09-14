<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import LL from '../i18n/i18n-svelte';

	import '../app.css';

	const navItems = [
		{ href: $LL.LINK('/'), name: $LL.hero.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() }
	];
</script>

<div
	class="flex h-full flex-col gap-2 min-h-screen bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300"
>
	<Header {navItems} />
	<main class="flex-grow w-full max-w-screen-lg mx-auto p-6 lg:px-12">
		<slot />
	</main>
	<Footer />
</div>
