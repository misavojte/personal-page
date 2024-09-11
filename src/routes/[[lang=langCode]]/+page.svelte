<script lang="ts">
	import BibliographyPreview from '$lib/BibliographyPreview.svelte';
	import Contact from '$lib/Contact.svelte';
	import Hero from '$lib/Hero.svelte';
	import LandingEducation from '$lib/LandingEducation.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';
	import LL from '../../i18n/i18n-svelte';

	const bibliography = getLatestPublications(3);
</script>

<Hero />
<BibliographyPreview items={bibliography} title={$LL.bibliography.latest()} />
<LandingEducation />
<Contact />
