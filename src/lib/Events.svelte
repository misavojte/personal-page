<script lang="ts">
	import { eventsArray } from './data/events';
	import EventsPreview from './EventsPreview.svelte';
	import LL from '../i18n/i18n-svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import ButtonLink from './ButtonLink.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import PageHeadingInfo from './Layout/PageHeadingInfo.svelte';
</script>

<PageHeadingInfo
	title={$LL.events.title()}
	items={[{ href: $LL.LINK('/'), label: $LL.hero.title() }, { label: $LL.events.title() }]}
>
	<span class="block mb-6">
		{$LL.events.description()}
	</span>
	<ButtonLink size="sm" href={$LL.LINK('/conferences/outputs')}>
		{$LL.events.output.goTo()}
	</ButtonLink>
</PageHeadingInfo>
<section class="mb-24 mt-24">
	<Container>
		<TitleSectionFact margin={false}>{$LL.events.listTitle()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
		<EventsPreview conferences={eventsArray} />
	</Container>
</section>
