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
</script>

<Section {title}>
	<div class="-mt-6">
		{#each items as item}
			<BibliographyPreviewItem {item} />
		{/each}
	</div>
	<ButtonLink href={$LL.LINK('/bibliography')}>
		{$LL.bibliography.more()}
	</ButtonLink>
</Section>
