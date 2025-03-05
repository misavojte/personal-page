<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LayoutPreview from './LayoutPreview.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import Button from './Button.svelte';

	export let item: BibliographyItemParsed;
</script>

<LayoutPreview tags={[]}>
	<a
		href={$LL.LINK(`/bibliography/${item.slug}`)}
		slot="title"
		class="text-lg font-medium hover:text-primary-600 transition-colors duration-200 block"
	>
		{item.title[$locale]}
	</a>
	<div slot="content" class="text-sm text-neutral-600 dark:text-neutral-400 space-y-4">
		<p class="leading-relaxed">
			{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(item.citation.apacite)))}
		</p>
		<div>
			<a href={$LL.LINK(`/bibliography/${item.slug}`)}>
				<Button size="sm">Read more</Button>
			</a>
		</div>
	</div>
</LayoutPreview>
