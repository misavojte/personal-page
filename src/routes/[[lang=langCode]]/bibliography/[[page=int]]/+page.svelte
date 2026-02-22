<script lang="ts">
	import Bibliography from '$lib/Bibliography.svelte';
	import LL from '../../../../i18n/i18n-svelte';
	import { generateCollectionPageSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';

	const collectionSchema = wrapInJsonLd(
		generateCollectionPageSchema({
			name: $LL.bibliography.title(),
			description: $LL.bibliography.description(),
			url: 'https://vojtechovska.com/bibliography/'
		})
	);
</script>

{@html collectionSchema}

<Bibliography />
