<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ArchiveTemplate from './ArchiveTemplate.svelte';

	const publications = getLatestPublications();
</script>

<ArchiveTemplate items={publications} pageSize={10} let:paginatedItems>
	<div slot="header" class="flex items-center" let:currentPage let:totalPages>
		<TitleSectionFact margin={false}
			>{$LL.bibliography.list.title()} ({$LL.pagination.title(
				currentPage,
				totalPages
			)})</TitleSectionFact
		>
	</div>

	<div class="bibliography-container">
		<BibliographyPreview items={paginatedItems} />
	</div>
</ArchiveTemplate>
