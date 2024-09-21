<script lang="ts">
	import type { EventContribution } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import LL from '../i18n/i18n-svelte';
	import { Badge } from 'flowbite-svelte';
	import { dateFormatter } from './utils/dateFormatter';

	export let contribution: EventContribution;
	export let showLinkToEvent: boolean = true;
</script>

<li class="border-b border-gray-200 dark:border-gray-700 last:border-b-0 py-8">
	<div
		class="text-xs text-gray-600 dark:text-gray-300 leading-none select-none tracking-widest flex gap-x-2 items-center mb-4"
	>
		<Badge class="text-xs bg-gray-100 dark:bg-gray-700 font-semibold">
			{$LL.events.item.type[contribution.contributionType]()}
		</Badge>
		<Badge class="text-xs bg-gray-100 dark:bg-gray-700 font-semibold">
			{$LL.events.item.role[contribution.role]()}
		</Badge>
		<Badge class="text-xs bg-gray-100 dark:bg-gray-700 font-semibold">
			{dateFormatter(contribution.date, $locale)}
		</Badge>
	</div>
	<div>
		<div class="mb-2">
			{contribution.apa}
		</div>
		{#if contribution.linkToPublication || (contribution.eventShortTitle && contribution.eventSlug && showLinkToEvent)}
			<div class="flex gap-x-2 items-center text-sm select-none mt-5">
				{#if contribution.eventShortTitle && contribution.eventSlug && showLinkToEvent}
					<a
						href="/conferences/{contribution.eventSlug}"
						class="px-4 py-1.5 rounded-md bg-orange-400 text-white dark:text-black font-bold hover:bg-orange-500 hover:shadow-lg shadow-sm"
						>{contribution.eventShortTitle[$locale]}</a
					>
				{/if}
				{#if contribution.linkToPublication}
					<a
						href="/bibliography/{contribution.linkToPublication}"
						class="px-4 py-1.5 rounded-md bg-orange-400 text-white dark:text-black font-bold hover:bg-orange-500 hover:shadow-lg shadow-sm"
					>
						{$LL.events.output.table.publication()}
					</a>
				{/if}
			</div>
		{/if}
	</div>
</li>
