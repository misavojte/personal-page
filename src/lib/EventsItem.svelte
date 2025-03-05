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
	import Section from './Layout/Section.svelte';
	export let eventItem: EventDetail;
</script>

<Container>
	<section class="mt-24 pb-8 mb-8 border-b border-primary-dark">
		<TitleSectionFact margin={false}>{$LL.events.item.propertiesTitle()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.events.item.propertiesCatchphrase()}</TitleSectionCatchphrase>
		<Section>
			<p class="text-neutral-400 my-6">
				{eventItem.description[$locale]}
			</p>
		</Section>
		<ul class="my-6">
			<!-- 		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.organizer()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{eventItem.organizer}</svelte:fragment>
		</LayoutPropertyLine> -->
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
		</ul>
	</section>
	<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
	<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
</Container>
