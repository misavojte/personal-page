<script lang="ts">
	import LandingGazePlotter from '$lib/LandingGazePlotter.svelte';
	import LandingAbout from '$lib/LandingAbout.svelte';
	import LandingBibliography from '$lib/LandingBibliography.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';

	const bibliography = getLatestPublications(3);
</script>

<div class="flex flex-col">
	<LandingGazePlotter />
	<LandingBibliography items={bibliography} />
	<LandingAbout />
</div>
