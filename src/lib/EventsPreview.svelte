<script lang="ts">
	import type { EventDetail } from './data/events';
	import EventsPreviewItem from './EventsPreviewItem.svelte';

	export let conferences: EventDetail[] = [];
</script>

<ul>
	{#each conferences as conference}
		<EventsPreviewItem {conference} />
	{/each}
</ul>
<slot />
