<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import type { EventDetail } from './data/events';
	import { dateSpanFormatter } from './utils/dateFormatter';
	import { researchPaths } from '$lib/utils/researchPaths';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import DetailRow from './DetailRow.svelte';
	import { getWorkshopsForEventSlug } from './service/workshopsService';
	import { authorNames } from './service/imprintService';

	/**
	 * A conference: what I brought comes first (it is why the page is here), then the
	 * conference itself and its workshops. Place and dates are the
	 * imprint under the title.
	 */
	export let eventItem: EventDetail;

	$: l = $locale as 'en' | 'cs';
	$: relatedWorkshops = getWorkshopsForEventSlug(eventItem.slug);

	// Talks I gave before talks I co-wrote; by date within each
	const roleOrder = { presenter: 0, copresenter: 1, coauthor: 2 } as const;
	$: contributions = [...eventItem.contributions].sort(
		(a, b) => roleOrder[a.role] - roleOrder[b.role] || a.date.localeCompare(b.date)
	);

	const linkOf = (c: EventDetail['contributions'][number]) =>
		c.linkToPublication
			? $LL.LINK(researchPaths.publication(c.linkToPublication))
			: c.doi
				? `https://doi.org/${c.doi}`
				: '';
</script>

<section>
	<div class="book-col">
		<!-- 1. What I brought -->
		{#if contributions.length > 0}
			<div>
				<TitleSectionFact>{$LL.events.item.myPart()}</TitleSectionFact>
				<ul class="book-rows">
					{#each contributions as c}
						<li>
							<DetailRow
								eyebrow="{$LL.events.item.kind[c.contributionType]()}, {$LL.events.item.myRole[
									c.role
								]()}"
								title={c.title[l]}
								names={authorNames(c.authors)}
								href={linkOf(c)}
							/>
						</li>
					{/each}
				</ul>
			</div>
		{/if}

		<!-- 2. The conference itself -->
		<div class:part={contributions.length > 0}>
			{#if contributions.length > 0}
				<TitleSectionFact>{$LL.events.item.propertiesCatchphrase()}</TitleSectionFact>
			{/if}
			<div class="book-prose lead" class:dropcap={contributions.length === 0}>
				<p>{eventItem.description[l]}</p>
			</div>
		</div>

		<!-- 3. Workshops held at this conference -->
		{#if relatedWorkshops.length > 0}
			<div class="part">
				<TitleSectionFact>{$LL.workshops.title()}</TitleSectionFact>
				<ul class="book-rows">
					{#each relatedWorkshops as workshop}
						<li>
							<DetailRow
								eyebrow="{dateSpanFormatter(workshop.dateFrom, workshop.dateTo, l)}, {$LL.events.item.myRole[
									workshop.role
								]()}"
								title={workshop.title[l]}
								meta={workshop.location[l]}
								href={$LL.LINK(researchPaths.workshop(workshop.slug))}
							/>
						</li>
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
	.part {
		margin-top: 56px;
	}
</style>
