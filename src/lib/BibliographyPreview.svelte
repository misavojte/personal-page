<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LL from '../i18n/i18n-svelte';

	export let items: BibliographyItemParsed[] = [];
</script>

<div class="bibliography-preview">
	{#if items.length > 0}
		<ul class="space-y-6 mb-6">
			{#each items as item}
				<li class="bibliography-item transition-all duration-300 hover:translate-x-1">
					<BibliographyPreviewItem {item} />
				</li>
			{/each}
		</ul>
	{:else}
		<div class="text-center py-8 text-neutral-500 dark:text-neutral-400">
			<p>No publications available.</p>
		</div>
	{/if}
</div>
