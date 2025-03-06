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
						d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"
					/>
					<path
						d="M11 6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3A.5.5 0 0 1 11 6zm-3 0a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3A.5.5 0 0 1 8 6zm-3 0a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3A.5.5 0 0 1 5 6z"
					/>
				</svg>
			</div>
			<div>
				<TitleSectionFact margin={false}>{$LL.events.listTitle()}</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
			</div>
		</div>

		<p class="text-neutral-600 dark:text-neutral-300 max-w-prose text-lg leading-relaxed mb-6">
			{$LL.events.description()}
		</p>

		<Button size="sm" href={$LL.LINK('/conferences/outputs')}>
			{$LL.events.output.goTo()}
		</Button>
	</div>
</Container>

<section class="mb-24 mt-24">
	<Container>
		<div
			class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-6 rounded-lg border border-primary-dark/10 shadow-sm"
		>
			<EventsPreview conferences={eventsArray} />
		</div>
	</Container>
</section>
