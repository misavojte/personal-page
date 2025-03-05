<script lang="ts">
	import type { EventDetail } from '$lib/data/events';
	import EventsItem from '$lib/EventsItem.svelte';
	import LL from '../../../../i18n/i18n-svelte';

	export let data: {
		event: EventDetail;
		metadata: {
			title: string;
			description: string;
		};
	};

	/* 	$: jsonScheme = wrapInJsonLd(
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
	); */
</script>

<svelte:head>
	<title>{data.metadata.title + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.metadata.description} />
	<!-- {@html jsonScheme} -->
</svelte:head>

<EventsItem eventItem={data.event} />
