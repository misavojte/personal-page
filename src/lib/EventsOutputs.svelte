<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { eventsArray } from '$lib/data/events';
	import EventsOutputsTable from './EventsOutputsTable.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import type { PageMetadata } from './types';
	import EnhancedLinkIcon from './Layout/EnhancedLinkIcon.svelte';
	// Define the page metadata
	export const metadata: PageMetadata = {
		title: $LL.events.output.title(),
		breadcrumbName: $LL.events.output.title()
	};

	$: contributions = eventsArray
		.map((event) => event.contributions)
		.flat()
		.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

	// Count contributions by type
	$: contributionTypes = Object.entries(
		contributions.reduce(
			(acc, contribution) => {
				const type = contribution.contributionType;
				acc[type] = (acc[type] || 0) + 1;
				return acc;
			},
			{} as Record<string, number>
		)
	);
</script>

<section class="mt-24 mb-24 relative">
	<Container>
		<div class="relative">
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
							d="M14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 5.7c0 .8.8.8.8.8h6.4s.8 0 .8-.8-.8-3.2-4-3.2-4 2.4-4 3.2"
						/>
						<path
							d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h5.243c.122-.326.295-.668.526-1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7.81c.353.23.656.496.91.783Q16 12.312 16 12V4a2 2 0 0 0-2-2z"
						/>
					</svg>
				</div>
				<div>
					<TitleSectionFact margin={false}>{$LL.events.output.title()}</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<!-- Content count badges - now in a dedicated section -->
			<div class="w-full mb-6">
				<div class="flex flex-wrap items-center gap-3">
					<div
						class="px-4 py-2 rounded-md bg-primary/10 text-primary-dark font-medium flex items-center shadow-sm"
					>
						<span>{contributions.length} {$LL.events.output.table.total()}</span>
					</div>

					{#each contributionTypes as [type, count], i}
						{#if count > 0}
							<div
								class="px-4 py-2 rounded-md bg-primary/5 text-primary-dark font-medium flex items-center shadow-sm"
							>
								<span class="mr-2">{count}x</span>
								<span>
									{#if type === 'poster'}
										{$LL.events.item.type.poster()}
									{:else if type === 'presentation'}
										{$LL.events.item.type.presentation()}
									{:else if type === 'workshop'}
										{$LL.events.item.type.workshop()}
									{:else}
										{type}
									{/if}
								</span>
							</div>
						{/if}
					{/each}
				</div>
			</div>

			<p class="text-neutral-600 dark:text-neutral-300 max-w-prose text-lg leading-relaxed mb-12">
				{$LL.events.output.description()}
			</p>

			<div
				class="flex items-center mb-16 max-w-80 transform hover:translate-y-[-2px] transition-transform duration-300"
			>
				<EnhancedLinkIcon
					href={$LL.LINK('/conferences/')}
					content={$LL.events.title()}
					description={$LL.events.description()}
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="28"
						height="28"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M16 8c0 3.866-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.584.296-1.925.864-4.181 1.234-.2.032-.352-.176-.273-.362.354-.836.674-1.95.77-2.966C.744 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7M5 8a1 1 0 1 0-2 0 1 1 0 0 0 2 0m4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
						/>
					</svg>
				</EnhancedLinkIcon>
			</div>

			<!-- Filtration controls section -->
			<div class="flex items-center mb-10">
				<div
					class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark/70 flex items-center justify-center text-white mr-4 shadow-sm"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z"
						/>
					</svg>
				</div>
				<p class="text-sm font-medium text-primary-dark dark:text-primary-dark/80">
					All outputs ordered by date (from newest to oldest)
				</p>
			</div>

			<div class="outputs-container relative">
				<EventsOutputsTable {contributions} />
			</div>
		</div>
	</Container>
</section>
