<script lang="ts">
	import type { ResearchProjectParsed } from './service/researchProjectsService';
	import ResearchProjectPreviewItem from './ResearchProjectPreviewItem.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let items: ResearchProjectParsed[] = [];
</script>

{#if items.length === 0}
	<div class="text-center py-12 text-neutral-500 dark:text-neutral-400">
		<p>No research projects found.</p>
	</div>
{:else}
	<CardGroup>
		{#each items as item (item.id)}
			<ResearchProjectPreviewItem {item} />
		{/each}
	</CardGroup>
{/if}
