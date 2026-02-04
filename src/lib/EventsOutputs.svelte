<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';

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

<section class="mb-16 md:mb-24 last:mb-0 relative">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="relative">
			<div class="flex items-center mb-4">
				<div>
					<TitleSectionFact margin={false}>{$LL.pagination.title(1, 1)}</TitleSectionFact>
				</div>
			</div>

			<div class="outputs-container relative">
				<EventsOutputsTable {contributions} />
			</div>
		</div>
	</div>
</section>
