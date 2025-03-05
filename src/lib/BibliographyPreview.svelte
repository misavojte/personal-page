<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import LL from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';

	export let items: BibliographyItemParsed[] = [];

	export let hideButton = false;
</script>

<ul class="mb-2">
	{#each items as item}
		<BibliographyPreviewItem {item} />
	{/each}
</ul>
{#if !hideButton}
	<Button href={$LL.LINK('/bibliography')}>
		{$LL.bibliography.more()}
	</Button>
{/if}
