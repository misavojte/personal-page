<script lang="ts">
	import type { EventDetail } from './data/events';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let conference: EventDetail;

	// Format date range in a readable format
	$: dateRange =
		dateFormatter(conference.dateFrom, $locale) + ' - ' + dateFormatter(conference.dateTo, $locale);

	// Get event URL for navigation
	$: eventUrl = $LL.LINK(`/conferences/${conference.slug}`);

	// Determine if the event is upcoming
	$: isUpcoming = new Date(conference.dateTo) >= new Date();
</script>

<a href={eventUrl} class="block no-underline group">
	<UnderlyingCard
		variant="light"
		additionalClasses="event-preview-item relative overflow-hidden hover:shadow-md hover:translate-x-[5px] transition-all duration-300 cursor-pointer"
	>
		<!-- Date range marker -->
		<div
			class="date-badge bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark inline-block absolute top-0 right-0 rounded-bl-lg"
		>
			{dateRange}
		</div>

		<!-- Upcoming badge (if applicable) -->
		{#if isUpcoming}
			<div
				class="upcoming-badge bg-primary/20 dark:bg-primary/30 px-3 py-1 text-xs font-medium text-primary-dark inline-block absolute top-0 left-0 rounded-br-lg"
			>
				Upcoming
			</div>
		{/if}

		<div class="relative">
			<!-- Title -->
			<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-3 mt-2 pr-14">
				<span class="transition-colors duration-200 group-hover:text-primary">
					{conference.title[$locale]}
				</span>
			</h3>

			<!-- Location with icon -->
			<div class="flex items-center mb-3 text-sm text-neutral-600 dark:text-neutral-400">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					class="mr-2 text-primary-dark/60"
					viewBox="0 0 16 16"
				>
					<path
						d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
					/>
				</svg>
				<span>{conference.location[$locale]}</span>
			</div>

			<!-- Description -->
			<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 line-clamp-3">
				{conference.description[$locale]}
			</div>

			<!-- Action button -->
			<div class="flex items-center">
				<span
					class="inline-flex items-center text-primary-dark group-hover:text-primary text-sm font-medium"
					style="align-items: center;"
				>
					<!-- Fixed linter error by using a string that exists in the i18n files -->
					<span>{$LL.events.output ? $LL.events.output.goTo() : 'View conference'}</span>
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

<style>
	.event-preview-item {
		border: 1px solid rgba(91, 69, 41, 0.1);
	}

	/* Enhanced gradient on hover */
	.event-preview-item:hover {
		background: linear-gradient(
			to right,
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.05),
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.02) 30%,
			transparent 70%
		);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
	}

	/* Add subtle pulse animation to upcoming badge */
	@keyframes subtle-pulse {
		0% {
			opacity: 0.7;
		}
		50% {
			opacity: 1;
		}
		100% {
			opacity: 0.7;
		}
	}

	.upcoming-badge {
		animation: subtle-pulse 3s infinite ease-in-out;
	}
</style>
