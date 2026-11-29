<script lang="ts">
	import type { Workshop } from '$lib/data/workshops';
	import type { EventDetail } from '$lib/data/events';
	import WorkshopItem from '$lib/WorkshopItem.svelte';

	export let data: {
		workshop: Workshop;
		parentEvent: EventDetail | null;
		metadata: { title: string; description: string };
	};
</script>

<WorkshopItem workshop={data.workshop} parentEvent={data.parentEvent} />
