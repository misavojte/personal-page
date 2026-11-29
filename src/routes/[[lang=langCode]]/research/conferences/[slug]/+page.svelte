<script lang="ts">
	import type { EventDetail } from '$lib/data/events';
	import EventsItem from '$lib/EventsItem.svelte';
	import LL from '../../../../../i18n/i18n-svelte';
	import { generateEventSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';

	export let data: {
		event: EventDetail;
		metadata: {
			title: string;
			description: string;
		};
	};

	$: eventSchema = wrapInJsonLd(
		generateEventSchema({
			title: data.event.title,
			description: data.event.description,
			dateFrom: data.event.dateFrom,
			dateTo: data.event.dateTo,
			location: data.event.location,
			lang: data.event.lang,
			slug: data.event.slug
		})
	);
</script>

{@html eventSchema}

<EventsItem eventItem={data.event} />
