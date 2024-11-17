<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	const publications = getLatestPublications();
</script>

<LayoutPageHeading
	title={$LL.bibliography.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.bibliography.title() }]}
/>
<Container>
	<p class="text-lg dark:text-neutral-300 text-neutral-600">
		{$LL.bibliography.description()}
	</p>
</Container>
<section class="mt-24 mb-24">
	<Container>
		<TitleSectionFact>
			{$LL.bibliography.latest()}
		</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
		<BibliographyPreview items={publications} hideButton={true} />
	</Container>
</section>
