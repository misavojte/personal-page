<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ArchiveTemplate from './ArchiveTemplate.svelte';

	import type { PageMetadata } from './types';
	import Card from './Layout/Card.svelte';
	// Define the page metadata
	export const metadata: PageMetadata = {
		title: $LL.events.output.title(),
		breadcrumbName: $LL.events.output.title()
	};

	$: contributions = eventsArray
		.map((event) => event.contributions)
		.flat()
		.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

	// Count contributions by type
	$: contributionTypes = Object.entries(
		contributions.reduce(
			(acc, contribution) => {
				const type = contribution.contributionType;
				acc[type] = (acc[type] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>
		)
	);
</script>

<ArchiveTemplate items={contributions} pageSize={10} let:paginatedItems>
	<div slot="header" class="flex items-center" let:currentPage let:totalPages>
		<TitleSectionFact margin={false}
			>{$LL.events.output.table.title()} ({$LL.pagination.title(
				currentPage,
				totalPages
			)})</TitleSectionFact
		>
	</div>

	<div class="outputs-container relative">
		<EventsOutputsTable contributions={paginatedItems} />
	</div>
</ArchiveTemplate>
