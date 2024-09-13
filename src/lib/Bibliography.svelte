<script lang="ts">
	import { Heading } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import LayoutBreadcrumb from './LayoutBreadcrumb.svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	const publications = getLatestPublications();
</script>

<LayoutPageHeading
	title={$LL.bibliography.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.bibliography.title() }]}
/>
<BibliographyPreview title={$LL.bibliography.list.title()} items={publications} hideButton={true} />
<div class="mb-24"></div>
