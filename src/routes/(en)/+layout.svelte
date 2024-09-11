<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';

	import { setLocale } from '../../i18n/i18n-svelte';
	import { loadLocale } from '../../i18n/i18n-util.sync';

	loadLocale('en');
	setLocale('en');
</script>

<div
	class="flex h-full flex-col gap-2 min-h-screen bg-white dark:bg-black text-neutral-700 dark:text-gray-300"
>
	<Header />
	<main class="flex-grow w-full max-w-screen-lg mx-auto p-6">
		<slot />
	</main>
	<Footer />
</div>
