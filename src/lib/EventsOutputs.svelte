<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
</script>

<LayoutPageHeading
	title={$LL.events.output.title()}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ label: $LL.events.title(), href: $LL.LINK('/events') },
		{ label: $LL.events.output.title() }
	]}
/>
<P class="-mt-12 mb-24" color="text-gray-600 dark:text-gray-400" size="2xl">
	{$LL.events.output.description()}
</P>
<EventsOutputsTable {eventsArray} />
<div class="mb-24"></div>
