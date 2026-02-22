<script lang="ts">
	import LandingCaseStudy from '$lib/LandingCaseStudy.svelte';
	import LandingAbout from '$lib/LandingAbout.svelte';
	import LandingBibliography from '$lib/LandingBibliography.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';
	import LL from '../../i18n/i18n-svelte';
	import { base } from '$app/paths';

	const bibliography = getLatestPublications(3);
</script>

<div class="flex flex-col">
	<LandingCaseStudy
		title={$LL.landing.gazeplotter.title()}
		description={$LL.landing.gazeplotter.description()}
		imageSrc="{base}/gazeplotter.jpg"
		imageAlt="GazePlotter Dashboard"
		href="https://gazeplotter.com"
		buttonText={$LL.landing.gazeplotter.visit()}
	/>
	<LandingBibliography items={bibliography} />
	<LandingAbout />
</div>
