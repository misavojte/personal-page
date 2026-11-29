<script lang="ts">
	import Arrow from './book/Arrow.svelte';
	// A row in lists on detail pages (contributions, workshops, parent conference).
	// No box: a small label, the title and a line of detail. Without `href` it is plain text.
	export let eyebrow = '';
	export let title: string;
	export let meta = '';
	export let href = '';
	// An author line instead of `meta`, with my own name set in ink
	export let names: { name: string; me: boolean }[] = [];

	$: external = /^https?:\/\//.test(href);
</script>

<svelte:element
	this={href ? 'a' : 'div'}
	href={href || undefined}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
	class="row"
	class:linked={!!href}
>
	{#if eyebrow}
		<span class="eyebrow">{eyebrow}</span>
	{/if}
	<span class="title">
		{title}{#if href}<Arrow dir={external ? 'out' : 'next'} />{/if}
	</span>
	{#if names.length}
		<span class="meta"
			>{#each names as n, i}{i > 0 ? ', ' : ''}<span class:me={n.me}>{n.name}</span>{/each}</span
		>
	{:else if meta}
		<span class="meta">{meta}</span>
	{/if}
</svelte:element>

<style>
	.row {
		display: block;
		color: var(--ink);
		text-decoration: none;
	}
	.row + :global(.row) {
		margin-top: 18px;
	}
	.eyebrow {
		display: block;
		font-size: 1.0625rem;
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
	.meta .me {
		color: var(--ink);
	}
	.linked:hover .title {
		color: var(--red);
	}
</style>
