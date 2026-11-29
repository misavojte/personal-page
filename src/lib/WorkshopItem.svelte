<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import type { Workshop } from './data/workshops';
	import type { EventDetail } from './data/events';
	import { dateSpanFormatter } from './utils/dateFormatter';
	import { researchPaths } from '$lib/utils/researchPaths';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import DetailRow from './DetailRow.svelte';

	/**
	 * A workshop: what it was and the conference it was part of.
	 * Place, dates, organiser and authors are the imprint under the title.
	 */
	export let workshop: Workshop;
	export let parentEvent: EventDetail | null = null;

	$: l = $locale as 'en' | 'cs';
</script>

<section>
	<div class="book-col">
		<div class="book-prose dropcap lead">
			<p>{workshop.description[l]}</p>
		</div>

		<!-- The conference this workshop was part of -->
		{#if parentEvent}
			<div class="part">
				<TitleSectionFact>{$LL.workshops.item.heldAt()}</TitleSectionFact>
				<DetailRow
					eyebrow={dateSpanFormatter(parentEvent.dateFrom, parentEvent.dateTo, l)}
					title={parentEvent.title[l]}
					meta={parentEvent.location[l]}
					href={$LL.LINK(researchPaths.conference(parentEvent.slug))}
				/>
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
