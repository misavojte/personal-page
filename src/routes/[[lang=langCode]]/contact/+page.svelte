<script lang="ts">
	import Contact from '$lib/Contact.svelte';
	import { generateContactSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';
	import LL from '../../../i18n/i18n-svelte';

	// Data from +page.ts
	export let data: {
		metadata: {
			title: string;
			description: string;
		};
	};

	const contactSchema = wrapInJsonLd(generateContactSchema());
</script>

<svelte:head>
	<title>{data.metadata.title + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.metadata.description} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
	{@html contactSchema}
</svelte:head>

<Contact />
