<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	const publications = getLatestPublications();
</script>

<section class="mt-24 mb-24">
	<Container>
		<TitleSectionFact>
			{$LL.bibliography.latest()}
		</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
		<BibliographyPreview items={publications} hideButton={true} />
	</Container>
</section>
