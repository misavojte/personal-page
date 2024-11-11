<script lang="ts">
	import { ClockOutline, LanguageOutline, MapPinOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import Section from './Section.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import { P } from 'flowbite-svelte';
	import type { EventDetail } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import { dateFormatter } from './utils/dateFormatter';

	export let eventItem: EventDetail;
</script>

<LayoutPageHeading
	title={eventItem.title[$locale]}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/conferences'), label: $LL.events.title() },
		{ label: $LL.events.item.detail() }
	]}
/>
<P class="-mt-12 mb-24" color="text-neutral-600 dark:text-neutral-400" size="2xl">
	{eventItem.description[$locale]}
</P>
<Section title={$LL.events.item.propertiesTitle()}>
	<ul>
		<!-- 		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.organizer()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{eventItem.organizer}</svelte:fragment>
		</LayoutPropertyLine> -->
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<ClockOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.from()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{dateFormatter(eventItem.dateFrom, $locale)}</svelte:fragment>
		</LayoutPropertyLine>
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<ClockOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.to()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{dateFormatter(eventItem.dateTo, $locale)}</svelte:fragment>
		</LayoutPropertyLine>
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<LanguageOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.originalLanguage()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{$LL.locale[eventItem.lang]()}</svelte:fragment>
		</LayoutPropertyLine>
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<MapPinOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.events.item.location()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{eventItem.location[$locale]}</svelte:fragment>
		</LayoutPropertyLine>
	</ul>
</Section>
<Section title={$LL.events.output.title()}>
	<EventsOutputsTable contributions={eventItem.contributions} showLinkToEvent={false} />
</Section>
