<script lang="ts">
	import PropertyListItem from './PropertyListItem.svelte';

	export let label: string;
	export let items: Array<{
		title: string;
		content: string;
	}>;
</script>

<div role="region" aria-label={label}>
	<ul class="list-none p-0">
		{#each items as item}
			<PropertyListItem title={item.title}>
				{@html item.content}
			</PropertyListItem>
		{/each}
	</ul>
</div>
