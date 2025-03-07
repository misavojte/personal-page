<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let item: BibliographyItemParsed;

	// Get publication year for display
	$: year = item.year || new Date().getFullYear().toString();

	// Item URL for navigation
	$: itemUrl = $LL.LINK(`/bibliography/${item.slug}`);
</script>

<a href={itemUrl} class="block no-underline group">
	<UnderlyingCard
		variant="light"
		additionalClasses="publication-item relative overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
	>
		<!-- Year marker -->
		<div
			class="publication-year bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark inline-block absolute top-0 right-0 rounded-bl-lg"
		>
			{year}
		</div>

		<div class="relative">
			<!-- Title -->
			<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-3 pr-14">
				<span class="transition-colors duration-200 group-hover:text-primary">
					{item.title[$locale]}
				</span>
			</h3>

			<!-- Citation -->
			<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
				{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(item.citation.apacite)))}
			</div>

			<!-- Action button -->
			<div class="flex items-center">
				<span
					class="inline-flex items-center text-primary-dark group-hover:text-primary text-sm font-medium"
					style="align-items: center;"
				>
					<span>{$LL.common.readMore()}</span>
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
	.publication-item {
		border: 1px solid rgba(91, 69, 41, 0.1);
	}
</style>
