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
				<a
					href={item.href}
					target="_blank"
					rel="noopener noreferrer"
					class="underline hover:opacity-70 text-neutral-400"
				>
					{item.label}
				</a>
			</PropertyListItem>
		{/each}
	</ul>
</div>
