<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import PageHeadingInfo from './Layout/PageHeadingInfo.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import type { PageMetadata } from './types';

	// Define the page metadata
	export const metadata: PageMetadata = {
		title: $LL.events.output.title(),
		breadcrumbName: $LL.events.output.title()
	};

	$: contributions = eventsArray
		.map((event) => event.contributions)
		.flat()
		.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
</script>

<!-- <PageHeadingInfo
	title={$LL.events.output.title()}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ label: $LL.events.title(), href: $LL.LINK('/conferences') },
		{ label: $LL.events.output.title() }
	]}
	>{$LL.events.output.description()}
</PageHeadingInfo> -->
<section class="mb-24 mt-24">
	<Container>
		<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
		<EventsOutputsTable {contributions} />
	</Container>
</section>
