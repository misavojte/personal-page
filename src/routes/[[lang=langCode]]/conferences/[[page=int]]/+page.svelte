<script lang="ts">
	import Events from '$lib/Events.svelte';
	import LL from '../../../../i18n/i18n-svelte';
	import { generateCollectionPageSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';

	const collectionSchema = wrapInJsonLd(
		generateCollectionPageSchema({
			name: $LL.events.title(),
			description: $LL.events.description(),
			url: 'https://vojtechovska.com/conferences/'
		})
	);
</script>

{@html collectionSchema}

<Events />
