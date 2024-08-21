<script lang="ts">
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import Button from './Button.svelte';
	import Section from './Section.svelte';

	export let title = 'No title provided';

	export let items: {
		title: string;
		authorsShort: string;
		year: string;
		id: string;
		journal: string;
	}[] = [
		{
			title: 'No title provided',
			authorsShort: 'No authors provided',
			year: 'No year provided',
			id: 'No id provided',
			journal: 'No journal provided'
		},
		{
			title: 'No title provided',
			authorsShort: 'No authors provided',
			year: 'No year provided',
			id: 'No id provided',
			journal: 'No journal provided'
		},
		{
			title: 'No title provided',
			authorsShort: 'No authors provided',
			year: 'No year provided',
			id: 'No id provided',
			journal: 'No journal provided'
		}
	];
</script>

<Section {title}>
	<div class="-mt-6">
		{#each items as item}
			<BibliographyPreviewItem {item} />
		{/each}
	</div>
	<Button>More bibliography</Button>
</Section>
