<script lang="ts">
	import { eventsArray } from './data/events';
	import LL, { locale } from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>{$LL.events.listTitle()}</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<div class="events-container">
				<CardGroup>
					{#each eventsArray as conference}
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
							metadata={[
								dateRange,
								conference.location[$locale],
								isUpcoming ? 'Upcoming' : ''
							].filter(Boolean)}
							description={conference.description[$locale]}
							actionLabel={$LL.events.output ? $LL.events.output.goTo() : 'View conference'}
						/>
					{/each}
				</CardGroup>
			</div>
		</div>
	</div>
</section>
