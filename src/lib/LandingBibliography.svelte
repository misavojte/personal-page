<script lang="ts">
	import BibliographyPreview from './BibliographyPreview.svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LL from '../i18n/i18n-svelte';

	export let items: BibliographyItemParsed[] = [];
</script>

<ContainerLarge>
	<section class="py-8 mb-10 sm:mb-12">
		<TitleSectionFact margin={false}>
			{$LL.bibliography.title()}
		</TitleSectionFact>
		<TitleSectionCatchphrase>
			{$LL.bibliography.latest()}
		</TitleSectionCatchphrase>
		<BibliographyPreview {items} hideButton={false} />
	</section>
</ContainerLarge>
