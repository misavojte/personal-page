<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import LL from '../i18n/i18n-svelte';
	import ButtonLink from './ButtonLink.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';

	export let items: BibliographyItemParsed[] = [];

	export let hideButton = false;
</script>

<ul>
	{#each items as item}
		<BibliographyPreviewItem {item} />
	{/each}
</ul>
{#if !hideButton}
	<ButtonLink href={$LL.LINK('/bibliography')}>
		{$LL.bibliography.more()}
	</ButtonLink>
{/if}
