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
	class="group flex border-b border-gray-200 dark:border-gray-700 justify-between items-center w-full flex-row space-x-4 py-6 transition-all duration-300 text-neutral-700 dark:text-neutral-300"
>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<h3 class="text-lg font-bold text-inherit leading-snug">{item.title}</h3>
		</header>
		<footer class="flex flex-col">
			<p class="text-sm text-inherit">
				{item.authorsShort}, {item.year}
			</p>
			<p class="text-sm text-inherit">
				{item.journal}
			</p>
		</footer>
	</article>
	<Arrow
		classList="group-hover:bg-neutral-100 dark:group-hover:bg-neutral-800 dark:group-hover:bg-opacity-50"
	/>
</a>
