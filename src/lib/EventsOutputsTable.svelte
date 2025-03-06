<script lang="ts">
	import type { EventContribution } from './data/events';
	import EventsOutputsItem from './EventsOutputsItem.svelte';

	export let contributions: EventContribution[];
	export let showLinkToEvent: boolean = true;
</script>

<ul class="space-y-4">
	{#each contributions as contribution (contribution)}
		<EventsOutputsItem {contribution} {showLinkToEvent} />
	{/each}
</ul>
