<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { get } from 'svelte/store';

	export let item: {
		title: string;
		authorsShort: string;
		year: string;
		id: string;
		keywords: string[];
	};

	const localeBaseRoute = get(locale) === 'en' ? '' : `/${locale}`;
</script>

<a
	href={`${localeBaseRoute}/bibliography/${item.id}`}
	class="flex flex-row space-x-4 p-4 bg-white dark:bg-black dark:bg-opacity-10 hover:bg-orange-400 hover:bg-opacity-15 transition duration-300"
>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<h3 class="text-lg font-bold">{item.title}</h3>
			<p class="text-sm text-gray-500">{item.year}</p>
		</header>
		<footer class="flex flex-row justify-between">
			<p class="text-sm text-gray-500">{item.authorsShort}</p>
			<p class="text-sm text-gray-500">{item.id}</p>
		</footer>
	</article>
</a>
