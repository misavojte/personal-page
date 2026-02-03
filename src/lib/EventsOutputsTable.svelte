<script lang="ts">
	import type { EventContribution } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import LL from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let contributions: EventContribution[];
	export let showLinkToEvent: boolean = true;
	export let interactive: boolean = true;
</script>

<CardGroup>
	{#each contributions as contribution (contribution)}
		{@const metadataItems = [
			$LL.events.item.type[contribution.contributionType](),
			$LL.events.item.role[contribution.role](),
			dateFormatter(contribution.date, $locale)
		]}

		{@const eventUrl = contribution.eventSlug
			? showLinkToEvent
				? $LL.LINK(`/conferences/${contribution.eventSlug}/`)
				: undefined
			: undefined}

		{@const finalHref = interactive
			? showLinkToEvent
				? eventUrl
				: contribution.linkToPublication
					? $LL.LINK(`/bibliography/${contribution.linkToPublication}/`)
					: undefined
			: undefined}

		{@const actionLabel = showLinkToEvent
			? $LL.events.output.table.conferenceAvailable()
			: $LL.events.output.table.publicationAvailable()}

		<Card
			additionalClasses="event-item"
			interactive={interactive && !!finalHref}
			grouped={true}
			href={finalHref}
			title={contribution.title[$locale]}
			metadata={metadataItems}
			showAction={!!finalHref}
			{actionLabel}
		>
			<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
				{contribution.apa($locale)}
			</div>

			{#if !finalHref && !contribution.linkToPublication}
				<div class="flex items-center mt-3">
					<span class="inline-flex items-center text-neutral-500 text-sm font-medium">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							class="w-4 h-4 mr-1"
						>
							<path
								fill-rule="evenodd"
								d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
								clip-rule="evenodd"
							/>
						</svg>
						<span>No Publication Available</span>
					</span>
				</div>
			{/if}
		</Card>
	{/each}
</CardGroup>
