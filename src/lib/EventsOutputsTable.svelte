<script lang="ts">
	import type { EventDetail } from './data/events';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';

	export let eventsArray: EventDetail[];
</script>

<ul>
	{#each eventsArray as eventItem}
		{#each eventItem.contributions as contribution}
			<li
				class="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4 last-of-type:border-b-0 flex flex-col gap-4"
			>
				<div
					class="uppercase text-xs text-gray-500 dark:text-gray-400 leading-none select-none tracking-widest flex gap-x-6 items-center"
				>
					<span>
						{contribution.contributionType}
					</span>
					<span>
						{contribution.role}
					</span>
				</div>
				<div>
					{contribution.apa}
				</div>
				<div class="flex gap-x-4 my-2 items-center text-sm select-none">
					{#if contribution.eventShortTitle && contribution.eventSlug}
						<a
							href="/conferences/{contribution.eventSlug}"
							class="px-4 py-1.5 rounded-md bg-orange-400 text-white dark:text-black font-bold hover:bg-orange-500 hover:shadow-lg shadow-sm"
							>{contribution.eventShortTitle[$locale]}</a
						>
					{/if}
					{#if contribution.linkToPublication}
						<a href="/bibliography/{contribution.linkToPublication}">
							{$LL.events.output.table.publication()}
						</a>
					{/if}
				</div>
			</li>{/each}
	{/each}
</ul>
