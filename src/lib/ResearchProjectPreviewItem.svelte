<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import type { ResearchProjectParsed } from './service/researchProjectsService';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';

	export let item: ResearchProjectParsed;

	// Item URL for navigation
	$: itemUrl = $LL.LINK(`/research-projects/${item.slug}`);
</script>

<a href={itemUrl} class="block no-underline group">
	<UnderlyingCard
		variant="light"
		additionalClasses="research-project-item relative overflow-hidden hover:shadow-md hover:translate-x-[5px] transition-all duration-300 cursor-pointer"
	>
		<!-- Project ID badge -->
		<div
			class="project-id bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark inline-block absolute top-0 right-0 rounded-bl-lg"
		>
			{item.identificationNumber}
		</div>

		<div class="relative pt-2">
			<!-- Project name -->
			<h3 class="text-xl font-semibold text-neutral-800 dark:text-neutral-100 mb-3 pr-14">
				<span class="transition-colors duration-200 group-hover:text-primary">
					{item.name[$locale]}
				</span>
			</h3>

			<!-- My Role -->
			<div class="flex items-center text-sm text-neutral-600 dark:text-neutral-400 mb-3">
				<svg
					class="w-4 h-4 mr-1 text-neutral-500 dark:text-neutral-400"
					xmlns="http://www.w3.org/2000/svg"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"
					/>
				</svg>
				{item.myRole.title[$locale]} ({item.myRoleFormatted.typeLabel})
			</div>

			<!-- Description -->
			<p class="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
				{item.shortDescription[$locale]}
			</p>

			<!-- Read More (styled like in BibliographyPreviewItem) -->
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
	.research-project-item {
		border: 1px solid rgba(91, 69, 41, 0.1);
	}

	/* Enhanced gradient on hover */
	.research-project-item:hover {
		background: linear-gradient(
			to right,
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.05),
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.02) 30%,
			transparent 70%
		);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
	}
</style>
