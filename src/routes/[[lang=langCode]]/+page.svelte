<script lang="ts">
	import LandingAbout from '$lib/LandingAbout.svelte';
	import LandingBibliography from '$lib/LandingBibliography.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';

	const bibliography = getLatestPublications(3);
</script>

<div class="mb-24 mt-24">
	<LandingAbout />
	<LandingBibliography items={bibliography} />
</div>
