<script lang="ts">
	import type { EventDetail } from '$lib/data/events';
	import EventsItem from '$lib/EventsItem.svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
	import LL from '../../../../i18n/i18n-svelte';
	import { locale } from '../../../../i18n/i18n-svelte';

	export let data: {
		event: EventDetail;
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
	<title>{data.event.title[$locale] + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.event.description[$locale]} />
	<!-- {@html jsonScheme} -->
</svelte:head>

<PageMetadata title={data.event.title[$locale]} breadcrumbName={data.event.title[$locale]} />

<EventsItem eventItem={data.event} />
