<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import Button from './Button.svelte';
	import LL from '../i18n/i18n-svelte';

	export let items: BibliographyItemParsed[] = [];
	export let hideButton: boolean = false;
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

<style>
	.bibliography-preview {
		position: relative;
	}
	.bibliography-preview::before {
		content: '';
		position: absolute;
		left: -20px;
		top: 0;
		bottom: 0;
		width: 1px;
		background: linear-gradient(
			to bottom,
			transparent,
			var(--color-primary-dark, #5b4529) 10%,
			var(--color-primary-dark, #5b4529) 90%,
			transparent
		);
		opacity: 0.3;
	}
</style>
