<script lang="ts">
	import BibliographyItem from '$lib/BibliographyItem.svelte';
	import LL from '../../../../i18n/i18n-svelte';

	export let data: {
		publication: {
			title: string;
			authorsShort: string;
			year: string;
			id: string;
			slug: string;
			journal: string;
			abstract: string;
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
	authorsShort={data.publication.authorsShort}
	year={data.publication.year}
	journal={data.publication.journal}
	abstract={data.publication.abstract}
	doi={data.publication.doi}
	researchGate={data.publication.researchGate}
/>
