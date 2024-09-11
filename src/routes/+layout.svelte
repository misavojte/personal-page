<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';

	import '../app.css';
</script>

<div
	class="flex h-full flex-col gap-2 min-h-screen bg-white dark:bg-black text-neutral-700 dark:text-gray-300"
>
	<Header />
	<main class="flex-grow w-full max-w-screen-lg mx-auto p-6 lg:px-12">
		<slot />
	</main>
	<Footer />
</div>
