<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import Card from './Layout/Card.svelte';

	export let item: BibliographyItemParsed;

	// Get publication year for display
	$: year = (item.year ?? new Date().getFullYear()).toString();

	// Item URL for navigation
	$: itemUrl = $LL.LINK(`/bibliography/${item.slug}/`);
</script>

<Card
	additionalClasses="publication-item"
	grouped={true}
	href={itemUrl}
	title={item.title[$locale]}
	metadata={year}
	actionLabel={$LL.common.readMore()}
>
	<div
		class="text-sm text-neutral-600 dark:text-neutral-400 leading-[1.65] flex flex-col gap-0.5 mt-1"
	>
		<div>{item.journal}</div>
		<div class="flex flex-wrap gap-x-1">
			{#each item.shortAuthors as author, i}
				<span class={author.isMe ? 'underline underline-offset-2' : ''}>{author.name}</span>{i <
				item.shortAuthors.length - 1
					? ', '
					: ''}
			{/each}
		</div>
	</div>
</Card>

<style>
</style>
