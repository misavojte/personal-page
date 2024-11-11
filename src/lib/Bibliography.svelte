<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	const publications = getLatestPublications();
</script>

<LayoutPageHeading
	title={$LL.bibliography.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.bibliography.title() }]}
/>
<P class="-mt-12 mb-24" color="text-neutral-600 dark:text-neutral-400" size="2xl">
	{$LL.bibliography.description()}
</P>
<BibliographyPreview title={$LL.bibliography.list.title()} items={publications} hideButton={true} />
<div class="mb-24"></div>
