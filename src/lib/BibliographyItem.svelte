<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import Button from './Button.svelte';
	import Arrow from './book/Arrow.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';

	/**
	 * A paper, in the order a visitor needs it: the story in plain words and the way to the paper;
	 * the questions it answers; then the paper itself for colleagues (abstract and contributions
	 * folded, the citation open).
	 * Journal, year and authors are the imprint under the title (see imprintService).
	 */
	export let description: LangEntry; // plain-language summary for the general public
	export let abstract: LangEntry;
	export let doi: string;
	export let apacite: string;
	export let lang: 'en' | 'cs'; // language the paper was published in
	export let contribution: LangEntry[] = [];
	export let questions: { q: LangEntry; a: LangEntry }[] = [];

	$: l = $locale as 'en' | 'cs';
	$: articleUrl = `https://doi.org/${doi}`;

	// Copy the citation as plain text (markdown emphasis removed)
	let copied = false;
	async function copyCitation() {
		try {
			await navigator.clipboard.writeText(apacite.replace(/\*/g, ''));
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<section>
	<div class="book-col">
		<!-- 1. The story in plain words, and the way to the paper -->
		{#if description?.[l]}
			<div class="book-prose dropcap lead">
				<p>{description[l]}</p>
			</div>
		{/if}

		<div class="actions">
			<Button href={articleUrl} target="_blank" variant="rubric">
				{$LL.bibliography.item.read()}
			</Button>
		</div>

		<!-- 2. The questions it answers; the first stands open -->
		{#if questions && questions.length > 0}
			<div class="part">
				<TitleSectionFact>{$LL.bibliography.item.questionsAddressed()}</TitleSectionFact>
				<div class="questions">
					{#each questions as item, i}
						<details open={i === 0}>
							<summary>
								<span class="q">{item.q[l]}</span>
								<span class="mark"><Arrow /></span>
							</summary>
							<div class="book-prose answer">
								<p>{item.a[l]}</p>
							</div>
						</details>
					{/each}
				</div>
			</div>
		{/if}

		<!-- 3. The paper itself, for colleagues: abstract and contributions folded, citation open -->
		<div class="part">
			<TitleSectionFact>{$LL.bibliography.item.paperItself()}</TitleSectionFact>

			<details class="fold">
				<summary>
					<span class="name">{$LL.bibliography.item.abstract()}</span>
					<span class="hint"
						>{lang === l
							? $LL.bibliography.item.asPublished()
							: $LL.bibliography.item.translatedFrom[lang]()}</span
					>
					<span class="mark"><Arrow /></span>
				</summary>
				<div class="book-prose body abstract">
					<p>{@html abstract[l]}</p>
				</div>
			</details>

			{#if contribution && contribution.length > 0}
				<details class="fold">
					<summary>
						<span class="name">{$LL.bibliography.item.contribution()}</span>
						<span class="mark"><Arrow /></span>
					</summary>
					<ol class="points body">
						{#each contribution as item, i}
							<li>
								<span class="num" aria-hidden="true">{i + 1}</span>
								<p>{item[l]}</p>
							</li>
						{/each}
					</ol>
				</details>
			{/if}

			<div class="cite">
				<div class="cite-head">
					<h3 class="name">{$LL.bibliography.item.reference()}</h3>
					<!-- Two sheets in red; a tick for a moment after copying -->
					<button
						type="button"
						on:click={copyCitation}
						class="copy"
						class:done={copied}
						aria-label={$LL.bibliography.item.copy()}
						title={$LL.bibliography.item.copy()}
					>
						<svg viewBox="0 0 20 20" aria-hidden="true">
							<path class="sheets" d="M6.5 6.5 H15.5 V17.5 H6.5 Z M9 6.5 V2.5 H18 V13.5 H15.5" />
							<path class="tick" d="M4 11 L8.5 15.5 L16.5 4.5" />
						</svg>
					</button>
					<span class="sr-only" aria-live="polite"
						>{copied ? $LL.bibliography.item.copied() : ''}</span
					>
				</div>
				<p class="citation">
					{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.lead {
		display: flow-root; /* keeps the floated initial inside the block */
	}
	.actions {
		margin-top: 36px;
		display: flex;
		justify-content: center;
	}
	.part {
		margin-top: 56px;
	}

	/* questions and folds: hairlines between items, no panels */
	.questions {
		border-block: 1px solid var(--line);
	}
	.questions details + details {
		border-top: 1px solid var(--line);
	}
	summary {
		display: flex;
		align-items: flex-start;
		gap: 16px;
		padding-block: 14px;
		cursor: pointer;
		list-style: none;
		color: var(--ink);
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.questions .q {
		flex: 1;
		line-height: 1.3;
		text-wrap: pretty;
	}
	summary:hover .q,
	summary:hover .name {
		color: var(--red);
	}
	/* the book's arrow, turned down when the part is open */
	.mark {
		--arrow-gap: 0;
		display: flex;
		flex: none;
		margin-top: 0.45em;
		transition: transform 150ms ease;
	}
	details[open] > summary .mark {
		transform: rotate(90deg);
	}
	.questions .answer {
		padding-bottom: 18px;
	}

	/* the paper itself: two folded parts between hairlines */
	/* abstract, contributions and citation are three rows of one block, a hairline above each */
	.fold,
	.cite {
		border-top: 1px solid var(--line);
	}
	.fold summary {
		align-items: baseline;
	}
	.fold .name {
		flex: 1;
		line-height: 1.3;
	}
	.fold .hint {
		font-size: 1.0625rem;
		font-style: italic;
		color: var(--ink-soft);
	}
	.fold .mark {
		align-self: center;
		margin-top: 0;
	}
	.fold .body {
		padding-bottom: 20px;
		font-size: 1.25rem;
		line-height: 1.45;
	}

	/* contributions: red numeral in the margin, text beside it */
	.points {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.points li {
		display: grid;
		grid-template-columns: 1.6em minmax(0, 1fr);
	}
	.points .num {
		color: var(--red);
		font-variant-numeric: lining-nums;
	}
	.points p {
		text-wrap: pretty;
	}

	/* links written into the abstract carry old utility classes: set them as book links */
	.abstract :global(a) {
		font-weight: 400;
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--red);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.abstract :global(a:hover) {
		color: var(--red);
	}

	/* citation: the last row, always open, no line beneath */
	.cite-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 6px 16px;
		padding-block: 14px 6px;
	}
	.cite-head h3 {
		font-size: inherit;
		line-height: 1.3;
	}
	.copy {
		align-self: center;
		width: 36px;
		height: 36px;
		margin: -6px -8px -6px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		color: var(--red);
	}
	.copy svg {
		width: 20px;
		height: 20px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 150ms ease;
	}
	.copy:hover svg {
		transform: translateY(-1px);
	}
	.copy .tick,
	.copy.done .sheets {
		display: none;
	}
	.copy.done .tick {
		display: inline;
	}
	.citation {
		font-size: 1.1875rem;
		line-height: 1.45;
		overflow-wrap: anywhere;
	}
	.citation :global(a) {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--red);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.citation :global(a:hover) {
		color: var(--red);
	}
	.citation :global(strong) {
		font-weight: 600;
		text-decoration: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.mark,
		.copy svg {
			transition: none;
		}
	}
</style>
