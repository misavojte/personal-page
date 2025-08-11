<script lang="ts">
	import Contact from '$lib/Contact.svelte';
	import { generateContactSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';
	import LL from '../../../i18n/i18n-svelte';

	const contactSchema = wrapInJsonLd(generateContactSchema());
</script>

{@html contactSchema}

<Contact />
