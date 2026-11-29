<script lang="ts">
	import Arrow from './Arrow.svelte';
	/**
	 * Counts of things (publications, tools…), each number in a small ring with
	 * its label underneath. Every item is a link to the full list.
	 */
	export let items: { count: number; label: string; href: string }[] = [];

	// The arrow keeps to the last word, so it never falls onto a line of its own
	const split = (label: string) => {
		const i = label.lastIndexOf(' ');
		return i < 0 ? ['', label] : [label.slice(0, i + 1), label.slice(i + 1)];
	};
</script>

<ul class="tally" class:one={items.length === 1}>
	{#each items as item}
		{@const [head, last] = split(item.label)}
		<li>
			<a href={item.href}>
				<span class="stop-ring stop-ring-sm">{item.count}</span>
				<span class="t">{head}<span class="nowrap">{last}<Arrow /></span></span>
			</a>
		</li>
	{/each}
</ul>
