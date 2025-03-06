<script lang="ts">
	import type { EventContribution } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import LL from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let contribution: EventContribution;
	export let showLinkToEvent: boolean = true;
	export let interactive: boolean = true;

	$: tags = [
		$LL.events.item.type[contribution.contributionType](),
		$LL.events.item.role[contribution.role](),
		dateFormatter(contribution.date, $locale)
	];

	$: eventUrl = contribution.eventSlug
		? showLinkToEvent
			? $LL.LINK(`/conferences/${contribution.eventSlug}`)
			: undefined
		: undefined;
</script>

{#if interactive && (eventUrl || contribution.linkToPublication)}
	<a
		href={showLinkToEvent ? eventUrl : $LL.LINK(`/bibliography/${contribution.linkToPublication}`)}
		class="block no-underline group"
	>
		<UnderlyingCard
			variant="light"
			additionalClasses="event-item relative overflow-hidden hover:shadow-md hover:translate-x-[5px] transition-all duration-300 cursor-pointer"
		>
			<div class="relative">
				<!-- Title -->
				<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-3">
					<span class="transition-colors duration-200 group-hover:text-primary">
						{contribution.title[$locale]}
					</span>
				</h3>

				<!-- Tags -->
				<div class="flex flex-wrap gap-2 mb-4">
					{#each tags as tag}
						<span
							class="bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark rounded-lg"
						>
							{tag}
						</span>
					{/each}
				</div>

				<!-- Citation -->
				<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
					{contribution.apa}
				</div>

				<!-- Action button -->
				<div class="flex items-center">
					<span
						class="inline-flex items-center text-primary-dark group-hover:text-primary text-sm font-medium"
						style="align-items: center;"
					>
						{#if showLinkToEvent}
							<span>{$LL.events.output.table.conferenceAvailable()}</span>
						{:else}
							<span>{$LL.events.output.table.publicationAvailable()}</span>
						{/if}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
							fill="currentColor"
							class="w-4 h-4 ml-1"
							style="transition: none; vertical-align: middle; position: relative; top: 0.1em;"
						>
							<path
								fill-rule="evenodd"
								d="M2 10a.75.75 0 01.75-.75h12.59l-2.1-1.95a.75.75 0 111.02-1.1l3.5 3.25a.75.75 0 010 1.1l-3.5 3.25a.75.75 0 11-1.02-1.1l2.1-1.95H2.75A.75.75 0 012 10z"
								clip-rule="evenodd"
							/>
						</svg>
					</span>
				</div>
			</div>
		</UnderlyingCard>
	</a>
{:else}
	<UnderlyingCard variant="light" additionalClasses="event-item relative overflow-hidden">
		<div class="relative">
			<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-3">
				{contribution.title[$locale]}
			</h3>

			<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
				{contribution.apa}
			</div>

			<div class="flex flex-wrap gap-2 mb-4">
				{#each tags as tag}
					<span
						class="bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark rounded-lg"
					>
						{tag}
					</span>
				{/each}
			</div>

			<!-- No Publication Available Message -->
			{#if !contribution.linkToPublication}
				<div class="flex items-center mt-4">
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
		</div>
	</UnderlyingCard>
{/if}

<style>
	.event-item {
		border: 1px solid rgba(91, 69, 41, 0.1);
	}
</style>
