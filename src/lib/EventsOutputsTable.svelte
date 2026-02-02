<script lang="ts">
	import type { EventContribution } from './data/events';
	import EventsOutputsItem from './EventsOutputsItem.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let contributions: EventContribution[];
	export let showLinkToEvent: boolean = true;
</script>

<CardGroup>
	{#each contributions as contribution (contribution)}
		<EventsOutputsItem {contribution} {showLinkToEvent} />
	{/each}
</CardGroup>
