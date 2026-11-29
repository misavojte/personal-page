<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import Arrow from './book/Arrow.svelte';
	import type { ResearchItem } from './service/researchItemsService';

	// One row of the research list (also used for related items on detail pages).
	// Set like an entry in a bibliography: the year in the margin, then the entry.
	export let item: ResearchItem;
	export let showYear = true;
	// Name the type above the title (off where the list already makes it plain)
	export let showType = true;

	$: external = /^https?:\/\//.test(item.href);
</script>

<!-- Items without a target (e.g. awards) are plain rows without an arrow -->
<svelte:element
	this={item.href ? 'a' : 'div'}
	href={item.href ? (external ? item.href : $LL.LINK(item.href)) : undefined}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	class="row"
	class:linked={!!item.href}
>
	<!-- Year, only on the first item of each year -->
	<span class="year" aria-hidden={!showYear}>{showYear ? item.year : ''}</span>

	<span class="entry">
		<span class="type" class:sr-only={!showType}>
			{$LL.research.types[item.type]()}
			{#if !showYear && item.year}<span class="sr-only">, {item.year}</span>{/if}
		</span>
		<span class="title">
			{item.title}{#if item.href}<Arrow dir={external ? 'out' : 'next'} />{/if}
		</span>
		{#if item.meta}
			<span class="meta">{item.meta}</span>
		{/if}
	</span>
</svelte:element>

<style>
	.row {
		display: grid;
		grid-template-columns: 3.2em minmax(0, 1fr);
		column-gap: 14px;
		/* the year shares a baseline with the first line of the entry: the type, or the title */
		align-items: first baseline;
		color: var(--ink);
		text-decoration: none;
	}
	.year {
		color: var(--red);
		font-variant-numeric: lining-nums tabular-nums;
		line-height: 1.3;
	}
	.entry {
		display: block;
		min-width: 0;
	}
	.type {
		display: block;
		font-size: 1.25rem;
		font-style: italic;
		line-height: 1.3;
		color: var(--ink-soft);
	}
	.title {
		display: block;
		line-height: 1.3;
		text-wrap: pretty;
	}
	.meta {
		display: block;
		margin-top: 2px;
		font-size: 1.1875rem;
		line-height: 1.35;
		color: var(--ink-soft);
	}
	.linked:hover .title {
		color: var(--red);
	}
	@media (max-width: 560px) {
		.row {
			grid-template-columns: 1fr;
		}
		.year:empty {
			display: none;
		}
	}
</style>
