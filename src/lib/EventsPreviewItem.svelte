<script lang="ts">
	import type { EventDetail } from './data/events';
	import LayoutPreview from './LayoutPreview.svelte';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import { P } from 'flowbite-svelte';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let conference: EventDetail;

	$: tags = [
		conference.location[$locale],
		dateFormatter(conference.dateFrom, $locale) + ' - ' + dateFormatter(conference.dateTo, $locale)
	];
</script>

<UnderlyingCard>
	<LayoutPreview {tags}>
		<a
			slot="title"
			href={$LL.LINK(`/conferences/${conference.slug}`)}
			class="underline hover:opacity-75"
		>
			{conference.title[$locale]}
		</a>
		<p>
			{conference.location[$locale]} - {dateFormatter(conference.dateFrom, $locale)} - {dateFormatter(
				conference.dateTo,
				$locale
			)}
		</p>
		<P slot="content" color="text-inherit">{conference.description[$locale]}</P>
	</LayoutPreview>
</UnderlyingCard>
