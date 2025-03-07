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
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let eventItem: EventDetail;
</script>

<Container>
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
					<path
						d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"
					/>
				</svg>
			</div>
			<div>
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
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 5.7c0 .8.8.8.8.8h6.4s.8 0 .8-.8-.8-3.2-4-3.2-4 2.4-4 3.2"
					/>
					<path
						d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h5.243c.122-.326.295-.668.526-1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7.81c.353.23.656.496.91.783Q16 12.312 16 12V4a2 2 0 0 0-2-2z"
					/>
				</svg>
			</div>
			<div>
				<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
			</div>
		</div>

		<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
	</section>
</Container>
