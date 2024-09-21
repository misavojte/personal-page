<script lang="ts">
	import { eventsArray } from './data/events';
	import EventsPreview from './EventsPreview.svelte';
	import LL from '../i18n/i18n-svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import { P } from 'flowbite-svelte';
</script>

<LayoutPageHeading
	title={$LL.events.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.events.title() }]}
/>
<P class="-mt-12 mb-24" color="text-gray-600 dark:text-gray-400" size="2xl">
	{$LL.events.description()}
</P>
<EventsPreview conferences={eventsArray} />
