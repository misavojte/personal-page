<script lang="ts">
	import BibliographyItem from '$lib/BibliographyItem.svelte';
	import type { LangEntry } from '$lib/data/bibliography';
	import LL from '../../../../i18n/i18n-svelte';

	export let data: {
		publication: {
			title: LangEntry;
			shortAuthors: string;
			year: string;
			id: string;
			slug: string;
			journal: string;
			abstract: LangEntry;
			description: LangEntry;
			doi: string;
			researchGate: string;
		};
	};
</script>

<svelte:head>
	<title>{data.publication.title + ' | ' + $LL.hero.title()}</title>
</svelte:head>
<BibliographyItem
	title={data.publication.title}
	shortAuthors={data.publication.shortAuthors}
	year={data.publication.year}
	journal={data.publication.journal}
	abstract={data.publication.abstract}
	doi={data.publication.doi}
	researchGate={data.publication.researchGate}
	description={data.publication.description}
/>
