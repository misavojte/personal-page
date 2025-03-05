<script lang="ts">
	import BibliographyItem from '$lib/BibliographyItem.svelte';
	import type { LangEntry } from '$lib/data/bibliography';
	import { generateJsonSchemaArticle, wrapInJsonLd } from '$lib/service/jsonSchemaService';
	import LL from '../../../../i18n/i18n-svelte';
	import { locale } from '../../../../i18n/i18n-svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
	export let data: {
		publication: {
			title: LangEntry;
			shortAuthors: string;
			authors: string[]; // not used in the component
			year: string;
			id: string;
			slug: string;
			journal: string;
			abstract: LangEntry;
			description: LangEntry;
			doi: string;
			researchGate: string;
			citation: {
				apacite: string;
			};
			lang: 'en' | 'cs';
		};
	};

	$LL.bibliography.item.detail;

	$: jsonScheme = wrapInJsonLd(
		generateJsonSchemaArticle(
			data.publication.title.en,
			data.publication.description.en,
			data.publication.doi,
			data.publication.lang,
			data.publication.year,
			data.publication.journal,
			data.publication.authors,
			data.publication.abstract.en,
			data.publication.researchGate
		)
	);
</script>

<svelte:head>
	<title>{data.publication.title[$locale] + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.publication.description[$locale]} />
	{@html jsonScheme}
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
	lang={data.publication.lang}
	apacite={data.publication.citation.apacite}
/>

<PageMetadata
	title={data.publication.title[$locale]}
	breadcrumbName={$LL.bibliography.item.detail()}
/>
