<script lang="ts">
	import { eventsArray } from './data/events';
	import EventsPreview from './EventsPreview.svelte';
	import LL from '../i18n/i18n-svelte';
	import Button from './Button.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
</script>

<Container>
	<div class="mt-6">
		<span class="block mb-6">
			{$LL.events.description()}
		</span>
		<Button size="sm" href={$LL.LINK('/conferences/outputs')}>
			{$LL.events.output.goTo()}
		</Button>
	</div>
</Container>
<section class="mb-24 mt-24">
	<Container>
		<TitleSectionFact margin={false}>{$LL.events.listTitle()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
		<EventsPreview conferences={eventsArray} />
	</Container>
</section>
