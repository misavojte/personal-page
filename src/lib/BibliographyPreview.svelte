<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import LL from '../i18n/i18n-svelte';
	import ButtonLink from './ButtonLink.svelte';
	import Section from './Section.svelte';

	export let title = 'No title provided';

	export let items: {
		title: string;
		authorsShort: string;
		year: string;
		id: number;
		journal: string;
		slug: string;
	}[];

	export let hideButton = false;
</script>

<Section {title}>
	<div class="-mt-3 mb-6">
		{#each items as item}
			<BibliographyPreviewItem {item} />
		{/each}
	</div>
	{#if !hideButton}
		<ButtonLink href={$LL.LINK('/bibliography')}>
			{$LL.bibliography.more()}
		</ButtonLink>
	{/if}
</Section>
