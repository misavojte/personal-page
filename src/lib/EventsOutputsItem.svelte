<script lang="ts">
	import type { EventContribution } from './data/events';
	import { locale } from '../i18n/i18n-svelte';
	import LL from '../i18n/i18n-svelte';
	import { dateFormatter } from './utils/dateFormatter';
	import LayoutPreview from './LayoutPreview.svelte';
	import ButtonLink from './ButtonLink.svelte';

	export let contribution: EventContribution;
	export let showLinkToEvent: boolean = true;

	$: tags = [
		$LL.events.item.type[contribution.contributionType](),
		$LL.events.item.role[contribution.role](),
		dateFormatter(contribution.date, $locale)
	];
</script>

<LayoutPreview {tags}>
	<span slot="title" class="select-none">{contribution.title[$locale]}</span>
	<div slot="content">
		<p class="mb-2 leading-snug text-neutral-600 dark:text-neutral-400 text-md">
			{contribution.apa}
		</p>
		{#if contribution.linkToPublication || (contribution.eventShortTitle && contribution.eventSlug && showLinkToEvent)}
			<div class="flex gap-x-2 items-center text-md select-none mt-5">
				{#if contribution.eventShortTitle && contribution.eventSlug && showLinkToEvent}
					<ButtonLink href={$LL.LINK(`/conferences/${contribution.eventSlug}`)} size={'sm'}>
						{contribution.eventShortTitle[$locale]}
					</ButtonLink>
				{/if}
				{#if contribution.linkToPublication}
					<ButtonLink
						href={$LL.LINK(`/bibliography/${contribution.linkToPublication}`)}
						size={'sm'}
					>
						{$LL.events.output.table.publication()}
					</ButtonLink>
				{/if}
			</div>
		{/if}
	</div>
</LayoutPreview>
