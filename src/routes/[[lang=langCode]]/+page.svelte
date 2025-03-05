<script lang="ts">
	import BibliographyPreview from '$lib/BibliographyPreview.svelte';
	import Contact from '$lib/Contact.svelte';
	import HeaderHero from '$lib/HeaderHero.svelte';
	import LandingAbout from '$lib/LandingAbout.svelte';
	import LandingBibliography from '$lib/LandingBibliography.svelte';
	import LandingEducation from '$lib/LandingEducation.svelte';
	import { getLatestPublications } from '$lib/service/bibliographyService';
	import { getPersonalSchema, wrapInJsonLd } from '$lib/service/jsonSchemaService';
	import LL from '../../i18n/i18n-svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
	const bibliography = getLatestPublications(3);

	const jsonScheme = wrapInJsonLd(getPersonalSchema());
</script>

<svelte:head>
	<title>{$LL.hero.title() + ' | ' + $LL.branding.subtitle()}</title>
	<meta name="description" content={$LL.hero.subtitle()} />
	<meta property="og:title" content={$LL.hero.title()} />
	<meta property="og:description" content={$LL.hero.subtitle()} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
	{@html jsonScheme}
</svelte:head>

<LandingAbout />
<LandingBibliography items={bibliography} />
<LandingEducation />

<PageMetadata title={$LL.hero.title()} breadcrumbName={$LL.hero.title()} />
