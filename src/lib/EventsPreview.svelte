<script lang="ts">
	import type { EventDetail } from './data/events';
	import EventsPreviewItem from './EventsPreviewItem.svelte';
	import Section from './Section.svelte';
	import LL from '../i18n/i18n-svelte';

	export let conferences: EventDetail[] = [];
</script>

<Section title={$LL.events.listTitle()}>
	<ul>
		{#each conferences as conference}
			<EventsPreviewItem {conference} />
		{/each}
	</ul>
	<slot />
</Section>
