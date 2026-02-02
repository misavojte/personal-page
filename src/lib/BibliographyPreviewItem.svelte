<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import { BODY_SMALL } from './styles/typography';
	import Card from './Layout/Card.svelte';

	export let item: BibliographyItemParsed;

	// Get publication year for display
	$: year = (item.year ?? new Date().getFullYear()).toString();

	// Item URL for navigation
	$: itemUrl = $LL.LINK(`/bibliography/${item.slug}/`);
</script>

<Card
	additionalClasses="publication-item"
	grouped={true}
	href={itemUrl}
	title={item.title[$locale]}
	metadata={year}
	actionLabel={$LL.common.readMore()}
>
	<!-- Citation -->
	<div class={BODY_SMALL + ' mb-1'}>
		{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(item.citation.apacite)))}
	</div>
</Card>

<style>
</style>
