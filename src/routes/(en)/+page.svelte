<script lang="ts">
	import BibliographyPreview from '$lib/BibliographyPreview.svelte';
	import Hero from '$lib/Hero.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';

	const bibliography = getLatestPublications(3);
</script>

<Hero />
<BibliographyPreview items={bibliography} title="Latest Bibliography" />
