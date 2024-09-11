<script lang="ts">
	import { locale } from '../i18n/i18n-svelte';
	import { get } from 'svelte/store';
	import Arrow from './Arrow.svelte';
	import { Heading, P } from 'flowbite-svelte';

	export let item: {
		title: string;
		authorsShort: string;
		year: string;
		id: number;
		journal: string;
		slug: string;
	};

	const localeBaseRoute = get(locale) === 'en' ? '' : `/${get(locale)}`;
</script>

<a
	href={`${localeBaseRoute}/bibliography/${item.slug}`}
	class="group flex border-b border-gray-200 dark:border-gray-700 justify-between items-center w-full flex-row space-x-4 py-6 text-gray-900 dark:text-neutral-300"
>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<Heading tag="h3" class="text-lg font-semibold text-inherit leading-snug"
				>{item.title}</Heading
			>
		</header>
		<footer class="font-normal text-gray-500 dark:text-gray-400 leading-tight">
			<P color="text-inherit">{item.authorsShort}, {item.year}</P>
			<P color="text-inherit">{item.journal}</P>
		</footer>
	</article>
	<Arrow
		classList="group-hover:bg-neutral-100 dark:group-hover:bg-neutral-800 dark:group-hover:bg-opacity-50"
	/>
</a>
