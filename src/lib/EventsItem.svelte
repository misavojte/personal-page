<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import type { EventDetail } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import Icon from './Layout/Icon.svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let eventItem: EventDetail;
</script>

<Container>
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div>
				<TitleSectionFact margin={false}>{$LL.events.item.propertiesTitle()}</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.events.item.propertiesCatchphrase()}</TitleSectionCatchphrase>
			</div>
		</div>

		<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
			{eventItem.description[$locale]}
		</p>

		<!-- Events Basic Information -->
		<div class="mt-8">
			<CardGroup>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.events.item.from()}
					description={dateFormatter(eventItem.dateFrom, $locale)}
				/>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.events.item.to()}
					description={dateFormatter(eventItem.dateTo, $locale)}
				/>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.events.item.originalLanguage()}
					description={$LL.locale[eventItem.lang]()}
				/>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.events.item.location()}
					description={eventItem.location[$locale]}
				/>
			</CardGroup>
		</div>
	</section>

	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div>
				<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
			</div>
		</div>

		<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
	</section>
</Container>
