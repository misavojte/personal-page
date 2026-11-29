<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import type { ResearchProjectParsed } from './service/researchProjectsService';
	import { getResearchItems } from './service/researchItemsService';
	import { monthYearFormatter } from './utils/dateFormatter';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ResearchRow from './ResearchRow.svelte';
	import { researchPaths } from './utils/researchPaths';

	export let project: ResearchProjectParsed;

	$: l = $locale as 'en' | 'cs';

	const period = (start: string, end: string, lang: 'en' | 'cs', present: string) =>
		`${monthYearFormatter(start, lang)} – ${end === 'present' ? present : monthYearFormatter(end, lang)}`;

	// Funder, grant number, years and organisation are the imprint under the title.
	// My part is one line under the description of my role: title, kind of involvement, when.
	$: roleLine = [
		project.myRole.title[l],
		project.myRole.type === 'internal'
			? $LL.researchProjects.item.internal()
			: $LL.researchProjects.item.external(),
		period(project.myRole.startDate, project.myRole.endDate, l, $LL.education.present())
	].join(', ');

	$: related = getResearchItems(l).filter(
		(i) => i.publicationId !== undefined && project.relatedPublications?.includes(i.publicationId)
	);
	$: relatedYearShown = related.map((r, i) => i === 0 || related[i - 1].year !== r.year);

	$: relatedSoftware = getResearchItems(l).filter(
		(i) =>
			i.type === 'software' &&
			project.relatedSoftware?.some((slug) => i.href === researchPaths.software(slug))
	);
</script>

<section>
	<div class="book-col">
		<div class="book-prose dropcap lead">
			<p>{project.description[l]}</p>
		</div>

		<!-- My involvement: the role, stated plainly -->
		<div class="part">
			<TitleSectionFact>{$LL.researchProjects.item.myInvolvement()}</TitleSectionFact>
			<div class="book-prose">
				<p>{project.myRole.description[l]}</p>
			</div>
			<p class="role book-small">{roleLine}</p>
		</div>

		{#if related.length > 0}
			<div class="part">
				<TitleSectionFact>
					{$LL.researchProjects.item.relatedPublications()}
				</TitleSectionFact>
				<ul class="book-rows">
					{#each related as r, i (r.href)}
						<li><ResearchRow item={r} showYear={relatedYearShown[i]} /></li>
					{/each}
				</ul>
			</div>
		{/if}

		{#if relatedSoftware.length > 0}
			<div class="part">
				<TitleSectionFact>
					{$LL.researchProjects.item.relatedSoftware()}
				</TitleSectionFact>
				<ul class="book-rows">
					{#each relatedSoftware as r (r.href)}
						<li><ResearchRow item={r} showYear={true} /></li>
					{/each}
				</ul>
			</div>
		{/if}
	</div>
</section>

<style>
	.lead {
		display: flow-root; /* keeps the floated initial inside the block */
	}
	.role {
		margin-top: 12px;
		font-style: italic;
	}
	.part {
		margin-top: 56px;
	}
</style>
