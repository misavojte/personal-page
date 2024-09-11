<script lang="ts">
	import BibliographyPreview from '$lib/BibliographyPreview.svelte';
	import Contact from '$lib/Contact.svelte';
	import Hero from '$lib/Hero.svelte';
	import LandingEducation from '$lib/LandingEducation.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';

	const bibliography = getLatestPublications(3);
</script>

<Hero slot="hero" />
<BibliographyPreview items={bibliography} title="Latest Bibliography" />
<LandingEducation />
<Contact />
