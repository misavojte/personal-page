<script lang="ts">
	import { ClockOutline, LanguageOutline, MapPinOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import Section from './Section.svelte';
	import type { EventDetail } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import PageHeadingInfo from './Layout/PageHeadingInfo.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';

	export let eventItem: EventDetail;
</script>

<PageHeadingInfo
	title={eventItem.title[$locale]}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/conferences'), label: $LL.events.title() },
		{ label: $LL.events.item.detail() }
	]}
>
	{eventItem.description[$locale]}
</PageHeadingInfo>
<Container>
	<section class="mt-24 pb-8 mb-8 border-b border-primary">
		<TitleSectionFact margin={false}>{$LL.events.item.propertiesTitle()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.events.item.propertiesCatchphrase()}</TitleSectionCatchphrase>
		<ul>
			<!-- 		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.organizer()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{eventItem.organizer}</svelte:fragment>
		</LayoutPropertyLine> -->
			<section class="mt-4 mb-2">
				<TitleSectionSub>{$LL.events.item.from()}</TitleSectionSub>
				<p>
					{dateFormatter(eventItem.dateFrom, $locale)}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.events.item.to()}</TitleSectionSub>
				<p>
					{dateFormatter(eventItem.dateTo, $locale)}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.events.item.originalLanguage()}</TitleSectionSub>
				<p>
					{$LL.locale[eventItem.lang]()}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.events.item.location()}</TitleSectionSub>
				<p>
					{eventItem.location[$locale]}
				</p>
			</section>
		</ul>
	</section>
	<TitleSectionFact margin={false}>{$LL.events.output.table.title()}</TitleSectionFact>
	<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
</Container>
