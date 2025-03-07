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

	export let eventItem: EventDetail;
</script>

<Container>
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div class="border-l-4 border-primary-dark pl-4">
				<TitleSectionFact margin={false}>{$LL.events.item.propertiesTitle()}</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.events.item.propertiesCatchphrase()}</TitleSectionCatchphrase>
			</div>
		</div>

		<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
			{eventItem.description[$locale]}
		</p>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
			<SectionSubSection
				title={$LL.events.item.from()}
				paragraphs={[dateFormatter(eventItem.dateFrom, $locale)]}
			/>
			<SectionSubSection
				title={$LL.events.item.to()}
				paragraphs={[dateFormatter(eventItem.dateTo, $locale)]}
			/>
			<SectionSubSection
				title={$LL.events.item.originalLanguage()}
				paragraphs={[$LL.locale[eventItem.lang]()]}
			/>
			<SectionSubSection
				title={$LL.events.item.location()}
				paragraphs={[eventItem.location[$locale]]}
			/>
		</div>
	</section>

	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div class="border-l-4 border-primary-dark pl-4">
				<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
			</div>
		</div>

		<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
	</section>
</Container>
