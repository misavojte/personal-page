<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LayoutPreview from './LayoutPreview.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';

	export let item: BibliographyItemParsed;

	// Assuming 'item.authors' is an array of strings in the format "FirstName LastName"
	$: authorsShortened = formatAuthors(item.authors);

	function formatAuthors(authors: string[]): string {
		if (!authors || authors.length === 0) return '';

		// Split the first author's name into first and last name
		const [firstName, ...lastNameParts] = authors[0].split(' ');
		const lastName = lastNameParts.join(' ');
		const initial = firstName.charAt(0);

		// Create the formatted name for the first author
		const formattedName = `${lastName}, ${initial}.`;

		// Add "et al." if there are multiple authors
		if (authors.length > 1) {
			return `${formattedName} et al.`;
		}

		return formattedName;
	}

	$: tags = [authorsShortened, item.year.toString()];
</script>

<LayoutPreview {tags}>
	<a href={$LL.LINK(`/bibliography/${item.slug}`)} slot="title" class="underline hover:opacity-75">
		{item.title[$locale]}
	</a>
	<div slot="content">
		<p class="mb-1">
			{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(item.citation.apacite)))}
		</p>
	</div>
</LayoutPreview>
