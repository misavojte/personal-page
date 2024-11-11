<script lang="ts">
	import { eventsArray } from './data/events';
	import EventsPreview from './EventsPreview.svelte';
	import LL from '../i18n/i18n-svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import { P } from 'flowbite-svelte';
	import ButtonLink from './ButtonLink.svelte';
</script>

<LayoutPageHeading
	title={$LL.events.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.events.title() }]}
/>
<div class="mb-24">
	<P class="-mt-12 mb-7" color="text-neutral-600 dark:text-neutral-400" size="2xl">
		{$LL.events.description()}
	</P>
	<ButtonLink href={$LL.LINK('/conferences/outputs')}>
		{$LL.events.output.goTo()}
	</ButtonLink>
</div>
<EventsPreview conferences={eventsArray} />
