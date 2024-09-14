<script lang="ts">
	import Arrow from './Arrow.svelte';
	import { Heading, P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';

	export let item: BibliographyItemParsed;
</script>

<a
	href={$LL.LINK(`/bibliography/${item.slug}`)}
	class="group flex border-b border-gray-200 dark:border-gray-700 justify-between items-center w-full flex-row py-6 last:border-b-0 max-sm:flex-col max-sm:items-start gap-x-6 gap-3"
>
	<article class="flex flex-col space-y-2">
		<header class="flex flex-row justify-between">
			<Heading tag="h3" class="text-lg font-semibold text-inherit leading-snug"
				>{item.title[$locale]}</Heading
			>
		</header>
		<footer class="font-normal text-gray-500 dark:text-gray-400 leading-tight">
			<P color="text-inherit">{item.shortAuthors}, {item.year}</P>
			<P color="text-inherit">{item.journal}</P>
		</footer>
	</article>
	<Arrow
		classList="group-hover:bg-neutral-100 dark:group-hover:bg-neutral-800 dark:group-hover:bg-opacity-50"
	/>
</a>
