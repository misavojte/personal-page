<script lang="ts">
	import type { EventDetail } from './data/events';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import Card from './Layout/Card.svelte';

	export let conference: EventDetail;

	// Format date range in a readable format
	$: dateRange =
		dateFormatter(conference.dateFrom, $locale) + ' - ' + dateFormatter(conference.dateTo, $locale);

	// Get event URL for navigation
	$: eventUrl = $LL.LINK(`/conferences/${conference.slug}/`);

	// Determine if the event is upcoming
	$: isUpcoming = new Date(conference.dateTo) >= new Date();
	$: upcomingBadge = isUpcoming ? 'Upcoming' : '';
</script>

<Card
	additionalClasses="event-preview-item"
	grouped={true}
	href={eventUrl}
	title={conference.title[$locale]}
	metadata={[dateRange, conference.location[$locale], isUpcoming ? 'Upcoming' : ''].filter(Boolean)}
	description={conference.description[$locale]}
	actionLabel={$LL.events.output ? $LL.events.output.goTo() : 'View conference'}
/>
