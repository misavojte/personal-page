<script lang="ts">
	import { base } from '$app/paths';
	import LL, { locale } from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
	import Arrow from './book/Arrow.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ResearchRow from './ResearchRow.svelte';
	import type { SoftwareItem } from './data/software';
	import { getResearchItems } from './service/researchItemsService';
	import { getResearchProjects } from './service/researchProjectsService';
	import { researchPaths } from './utils/researchPaths';
	import { inlineLinksToHtml } from './utils/markdownToHtml';

	export let item: SoftwareItem;

	$: l = $locale as 'en' | 'cs';

	// Since when, status and source are the imprint under the title (imprintService)

	$: related = getResearchItems(l).filter(
		(i) => i.publicationId !== undefined && item.relatedPublications?.includes(i.publicationId)
	);
	// Timeline: show a year only where it changes
	$: relatedYearShown = related.map((r, i) => i === 0 || related[i - 1].year !== r.year);

	const bare = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

	// Projects that list this tool among their software
	$: projects = getResearchProjects().filter((p) => p.relatedSoftware?.includes(item.slug));

	// The facts table: label, then plain text or a link (external links open in a new tab)
	type Fact = { label: string; text: string; href?: string; external?: boolean };
	$: facts = (() => {
		const t = $LL.research.software;
		const rows: (Fact | false | undefined)[] = [
			!!item.repository && {
				label: t.source(),
				text: bare(item.repository),
				href: item.repository,
				external: true
			},
			item.license && {
				label: t.license(),
				text: item.license.name,
				href: item.license.url,
				external: true
			},
			item.package && {
				label: t.package(),
				text: `${item.package.name} (${item.package.registry})`,
				href: item.package.url,
				external: true
			},
			!!item.docs && { label: t.docs(), text: bare(item.docs), href: item.docs, external: true },
			!!item.stack?.length && { label: t.stack(), text: item.stack.join(', ') },
			...(item.facts ?? []).map((f) => ({ label: f.label[l], text: f.value[l] })),
			...projects.map((p) => ({
				label: t.project(),
				text: p.name[l],
				href: $LL.LINK(researchPaths.project(p.slug))
			}))
		];
		return rows.filter((r): r is Fact => !!r);
	})();

	// The red initial only when the first paragraph opens with plain text, not a link
	$: startsWithText = !!item.about[0] && !item.about[0][l].trimStart().startsWith('[');

	// Screenshots at least this wide are set wider than the text column
	const WIDE_FROM = 1000;
</script>

<section>
	<div class="book-col">
		<div class="book-prose about" class:dropcap={startsWithText}>
			{#each item.about as paragraph}
				<p>{@html inlineLinksToHtml(paragraph[l])}</p>
			{/each}
		</div>

		{#if item.url}
			<div class="actions">
				<Button href={item.url} target="_blank">
					{$LL.research.software.open(item.name)}
				</Button>
			</div>
		{/if}

		<!-- Screenshots as plates; wide ones may reach past the text column -->
		{#each item.images ?? [] as image (image.src)}
			<figure
				class="plate plate-frame shot"
				class:plate-wide={image.width >= WIDE_FROM}
				class:plate-center={image.width >= WIDE_FROM}
				style:max-width={image.width < 640 ? `${image.width}px` : undefined}
			>
				<img
					src={`${base}${image.src}`}
					alt={image.alt[l]}
					width={image.width}
					height={image.height}
					loading="lazy"
				/>
				<figcaption>{image.alt[l]}</figcaption>
			</figure>
		{/each}

		{#if facts.length > 0}
			<div class="part">
				<TitleSectionFact>{$LL.research.software.details()}</TitleSectionFact>
				<dl class="facts">
					{#each facts as f}
						<div class="fact">
							<dt>{f.label}</dt>
							<dd>
								{#if f.href}
									<a
										class="book-link"
										href={f.href}
										target={f.external ? '_blank' : undefined}
										rel={f.external ? 'noopener noreferrer' : undefined}
										>{f.text}<Arrow dir={f.external ? 'out' : 'next'} /></a
									>
								{:else}
									{f.text}
								{/if}
							</dd>
						</div>
					{/each}
				</dl>
			</div>
		{/if}

		{#if related.length > 0}
			<div class="part">
				<TitleSectionFact>{$LL.research.software.related()}</TitleSectionFact>
				<ul class="book-rows">
					{#each related as r, i (r.href)}
						<li><ResearchRow item={r} showYear={relatedYearShown[i]} /></li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
</section>

<style>
	.about {
		display: flow-root; /* keeps the floated initial inside the block */
	}
	/* links written into the text carry old utility classes: set them as book links */
	.about :global(a) {
		font-weight: 400;
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--red);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.about :global(a:hover) {
		color: var(--red);
		text-decoration-color: var(--red);
	}
	.actions {
		margin-top: 26px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 26px;
	}
	.shot {
		margin-top: 44px;
	}
	.shot:not(.plate-wide) {
		margin-inline: auto;
	}
	.part {
		margin-top: 56px;
	}
	/* Facts: a quiet two-column table, label in soft ink, fine rules between rows */
	.facts {
		margin: 0;
		border-top: 1px solid var(--line);
	}
	.fact {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		align-items: baseline;
		gap: 2px 24px;
		padding-block: 10px;
		border-bottom: 1px solid var(--line);
	}
	dt {
		font-size: 1.0625rem;
		line-height: 1.35;
		color: var(--ink-soft);
	}
	dd {
		margin: 0;
		line-height: 1.35;
		text-wrap: pretty;
		overflow-wrap: anywhere;
	}
	@media (max-width: 560px) {
		.fact {
			grid-template-columns: 1fr;
			gap: 0;
		}
	}
</style>
