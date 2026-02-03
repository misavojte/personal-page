<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LL from '../i18n/i18n-svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let items: BibliographyItemParsed[] = [];
</script>

<div class="bibliography-preview">
	{#if items.length > 0}
		<CardGroup additionalClasses="mb-2 sm:mb-3">
			{#each items as item}
				<BibliographyPreviewItem {item} />
			{/each}
		</CardGroup>
	{:else}
		<div class="text-center py-6 sm:py-8 text-neutral-500 dark:text-neutral-400">
			<p>No publications available.</p>
		</div>
	{/if}
</div>
