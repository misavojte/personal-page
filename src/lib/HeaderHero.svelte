<script lang="ts">
	import ChapterHead from './book/ChapterHead.svelte';
	import type { Imprint } from './types';

	type BreadcrumbItem = { label: string; href?: string };

	/**
	 * Head of every page except the home page: the page title and, on item pages, one way back, set like the opening of a chapter.
	 */
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];
	// Item pages: where, when and by whom, set under the title like a book's title page
	export let imprint: Imprint | undefined = undefined;

	// Long titles (publication names) are set smaller so they stay readable
	$: long = pageTitle.length > 40;

	// The parent of the current page (the second-to-last item of the trail)
	$: parent = breadcrumbItems.length > 2 ? breadcrumbItems[breadcrumbItems.length - 2] : undefined;
</script>

<div class="book-page page-head" class:long>
	<ChapterHead level={1}>{pageTitle}</ChapterHead>
	{#if imprint}
		<p class="imprint">
			{#each imprint.lines as line}
				<span class="line">
					{#each line as part}{#if part.href}<a
								class="book-link"
								href={part.href}
								target="_blank"
								rel="noopener noreferrer">{part.text}</a
							>{:else if part.italic}<i>{part.text}</i>{:else}{part.text}{/if}{/each}
				</span>
			{/each}
			{#if imprint.names?.length}
				<span class="line names">
					{#each imprint.names as n, i}{i > 0 ? ', ' : ''}<span class:me={n.me}>{n.name}</span
						>{/each}
				</span>
			{/if}
		</p>
	{/if}
	{#if breadcrumbItems.length > 2 && parent?.href}
		<!-- Item pages: one way back, under the title, to the list the item belongs to -->
		<nav aria-label="Breadcrumb" class="back">
			<a href={parent.href}>
				<svg viewBox="0 0 16 14" aria-hidden="true" focusable="false">
					<path d="M13.6 12.6 L13.3 5.2 Q13.3 3.4 11.5 3.4 L2.6 3.2 M5.9 6.5 L2.4 3.2 L5.8 0.4" />
				</svg>
				{parent.label}
			</a>
		</nav>
	{/if}
</div>

<style>
	.page-head {
		padding-top: 88px;
	}
	/* imprint: soft ink, the journal in italic, my name in full ink */
	.imprint {
		max-width: 760px;
		margin: 18px auto 0;
		text-align: center;
		font-size: 1.25rem;
		line-height: 1.4;
		color: var(--ink-soft);
		text-wrap: balance;
	}
	.imprint .line {
		display: block;
	}
	.imprint .line + .line {
		margin-top: 2px;
	}
	.imprint i,
	.imprint .me {
		color: var(--ink);
	}
	.imprint .names {
		margin-top: 6px;
		font-size: 1.1875rem;
	}
	@media (max-width: 560px) {
		.page-head {
			padding-top: 60px;
		}
		.imprint {
			font-size: 1.125rem;
		}
		.imprint .names {
			font-size: 1.0625rem;
		}
	}
	.back {
		margin-top: 18px;
		font-size: 17px;
		line-height: 1.4;
	}
	.back svg {
		width: 16px;
		height: 14px;
		fill: none;
		stroke: var(--red);
		stroke-width: 1.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	nav {
		display: flex;
		justify-content: center;
	}
	.back a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--ink-soft);
		text-decoration: none;
	}
	.back a:hover {
		color: var(--red);
	}
	.page-head :global(.chapter-head) {
		margin-bottom: 0;
		max-width: 880px;
		margin-inline: auto;
	}
	.page-head.long :global(.chapter-head h1) {
		font-size: 2.125rem;
		line-height: 1.15;
	}

	@media (max-width: 900px) {
		.page-head.long :global(.chapter-head h1) {
			font-size: 1.75rem;
		}
	}

	@media print {
		.page-head {
			display: none;
		}
	}
</style>
