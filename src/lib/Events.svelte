<script lang="ts">
	import { eventsArray } from './data/events';
	import LL, { locale } from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import ArchiveTemplate from './ArchiveTemplate.svelte';

	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';
</script>

<ArchiveTemplate items={eventsArray} pageSize={10} let:paginatedItems>
	<div slot="header" class="flex items-center" let:currentPage let:totalPages>
		<TitleSectionFact margin={false}
			>{$LL.events.listTitle()} ({$LL.pagination.title(currentPage, totalPages)})</TitleSectionFact
		>
	</div>

	<div class="events-container">
		<CardGroup>
			{#each paginatedItems as conference}
				{@const dateRange =
					dateFormatter(conference.dateFrom, $locale) +
					' - ' +
					dateFormatter(conference.dateTo, $locale)}
				{@const eventUrl = $LL.LINK(`/conferences/${conference.slug}/`)}
				{@const isUpcoming = new Date(conference.dateTo) >= new Date()}

				<Card
					additionalClasses="event-preview-item"
					grouped={true}
					href={eventUrl}
					title={conference.title[$locale]}
					metadata={[dateRange, conference.location[$locale], isUpcoming ? 'Upcoming' : ''].filter(
						Boolean
					)}
					description={conference.description[$locale]}
					actionLabel={$LL.events.output ? $LL.events.output.goTo() : 'View conference'}
				/>
			{/each}
		</CardGroup>
	</div>
</ArchiveTemplate>
