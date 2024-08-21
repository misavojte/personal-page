<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { get } from 'svelte/store';
	import Arrow from './Arrow.svelte';

	export let item: {
		title: string;
		authorsShort: string;
		year: string;
		id: string;
		journal: string;
	};

	const localeBaseRoute = get(locale) === 'en' ? '' : `/${locale}`;
</script>

<a
	href={`${localeBaseRoute}/bibliography/${item.id}`}
	class="flex border-b border-gray-200 dark:border-gray-700 justify-between items-center w-full flex-row space-x-4 py-6 bg-white dark:bg-black dark:bg-opacity-10 hover:bg-orange-400 hover:bg-opacity-15 transition duration-300"
>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<h3 class="text-lg font-bold">{item.title}</h3>
		</header>
		<footer class="flex flex-col">
			<p class="text-sm text-gray-500">
				{item.authorsShort}, {item.year}, {item.journal}
			</p>
		</footer>
	</article>
	<Arrow />
</a>
