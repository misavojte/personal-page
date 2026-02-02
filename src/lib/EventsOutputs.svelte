<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import type { PageMetadata } from './types';
	import Card from './Layout/Card.svelte';
	import Icon from './Layout/Icon.svelte';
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

<section class="mt-24 mb-24 relative">
	<Container>
		<div class="relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>{$LL.events.output.title()}</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<div class="outputs-container relative">
				<EventsOutputsTable {contributions} />
			</div>
		</div>
	</Container>
</section>
