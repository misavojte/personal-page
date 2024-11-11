<script lang="ts">
	import { P, Badge } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import Section from './Section.svelte';

	$: contributions = eventsArray
		.map((event) => event.contributions)
		.flat()
		.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
</script>

<LayoutPageHeading
	title={$LL.events.output.title()}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ label: $LL.events.title(), href: $LL.LINK('/conferences') },
		{ label: $LL.events.output.title() }
	]}
/>
<P class="-mt-12 mb-24" color="text-neutral-600 dark:text-neutral-400" size="2xl">
	{$LL.events.output.description()}
</P>
<Section title={$LL.events.output.table.title()}>
	<EventsOutputsTable {contributions} />
</Section>
<div class="mb-24"></div>
