<script lang="ts">
	import type { EventDetail } from './data/events';
	import EventsPreviewItem from './EventsPreviewItem.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let conferences: EventDetail[] = [];
</script>

<CardGroup>
	{#each conferences as conference}
		<EventsPreviewItem {conference} />
	{/each}
</CardGroup>
<slot />
