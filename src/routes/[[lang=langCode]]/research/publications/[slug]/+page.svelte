<script lang="ts">
	import BibliographyItem from '$lib/BibliographyItem.svelte';
	import type { LangEntry } from '$lib/data/bibliography';
	import {
		generateJsonSchemaArticle,
		wrapInJsonLd,
		generateFaqSchema
	} from '$lib/service/jsonSchemaService';
	import LL from '../../../../../i18n/i18n-svelte';
	import type { BibliographyAuthor } from '$lib/service/bibliographyService';
	export let data: {
		publication: {
			title: LangEntry;
			shortAuthors: BibliographyAuthor[];
			authors: string[]; // not used in the component
			year: string;
			id: number;
			type: 'journal-article' | 'conference-paper';
			slug: string;
			journal: string;
			abstract: LangEntry;
			description: LangEntry;
			doi: string;
			citation: {
				apacite: string;
			};
			lang: 'en' | 'cs';
			contribution?: LangEntry[];
			questions?: { q: LangEntry; a: LangEntry }[];
		};
		metadata: {
			title: string;
			description: string;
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
			data.publication.abstract.en
		)
	);

	$: faqScheme = data.publication.questions
		? wrapInJsonLd(generateFaqSchema(data.publication.questions, data.publication.lang))
		: '';
</script>

{@html jsonScheme}
{@html faqScheme}

<BibliographyItem
	description={data.publication.description}
	abstract={data.publication.abstract}
	doi={data.publication.doi}
	apacite={data.publication.citation.apacite}
	lang={data.publication.lang}
	contribution={data.publication.contribution}
	questions={data.publication.questions}
/>
