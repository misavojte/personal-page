<script lang="ts">
	import PropertyListItem from './PropertyListItem.svelte';

	export let label: string;
	export let items: Array<{
		title: string;
		href: string;
		label: string;
	}>;
</script>

<div role="region" aria-label={label}>
	<ul class="list-none p-0">
		{#each items as item}
			<PropertyListItem title={item.title}>
				<a href={item.href} target="_blank" rel="noopener noreferrer">
					{item.label}
				</a>
			</PropertyListItem>
		{/each}
	</ul>
</div>
