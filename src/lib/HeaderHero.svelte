<script lang="ts">
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import Button from './Button.svelte';

	type BreadcrumbItem = { label: string; href?: string };

	// Props for controlling which layout to show
	export let layout: 'hero' | 'page' = 'hero';

	// Props for page layout
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];
</script>

<div
	class="w-full overflow-x-hidden mt-14 {layout === 'hero'
		? 'py-6 md:py-0 md:mb-8 md:h-[550px]'
		: 'mb-8 md:mb-10'}"
>
	<div
		class="border-b-2 border-divider max-w-screen-lg mx-auto {layout === 'hero'
			? 'h-full flex flex-col justify-center'
			: 'py-16 md:py-20'}"
	>
		<div class="max-w-md w-full mx-auto px-6 sm:max-w-4xl h-full">
			{#if layout === 'hero'}
				<!-- Hero layout with better spacing for small screens -->
				<div
					class="flex flex-col-reverse md:flex-row items-center justify-center md:justify-between h-full w-full gap-8 md:gap-12"
				>
					<div class="w-full md:w-1/2 z-10 text-center md:text-left flex flex-col justify-center">
						<div class="flex flex-col py-4 md:py-5 gap-3">
							<div class="flex flex-col gap-1">
								<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								<Title class="!leading-[1.15]">{$LL.hero.title()}</Title>
							</div>
							<div
								class="py-2 md:py-3 flex flex-col justify-center md:justify-start gap-6 items-center md:items-start"
							>
								<div class="w-fit">
									<div class="flex flex-col w-fit rounded-xl overflow-hidden bg-divider shadow-sm">
										<div class="px-5 py-2 border-b border-white/60 dark:border-white/5">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.apps()}</span
											>
										</div>
										<div class="px-5 py-2 border-b border-white/60 dark:border-white/5">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.tools()}</span
											>
										</div>
										<div class="px-5 py-2">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.integration()}</span
											>
										</div>
									</div>
								</div>
								<div>
									<p class="text-sm font-light text-neutral-500 dark:text-neutral-400">
										{$LL.hero.affiliation()}
									</p>
								</div>
								<div class="mt-6 flex flex-wrap gap-3">
									<Button
										href={$LL.LINK(
											'/bibliography/gaze-controlled-maps--scoping-review-of-gaze-based-interactions-in-geovisualisations-2025/'
										)}
										size="lg"
									>
										<span class="mr-2">{$LL.hero.selectedPublication()}</span>
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
											stroke-width="2"
											stroke="currentColor"
											class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
											/>
										</svg>
									</Button>
								</div>
							</div>
						</div>
					</div>
					<div class="flex justify-center md:justify-end items-center w-full md:w-1/2">
						<img
							src={`${base}/vojtechovska_cat.png`}
							alt="Michaela Vojtechovska"
							class="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full object-cover"
						/>
					</div>
				</div>
			{:else if layout === 'page'}
				<!-- Page layout with vertical breadcrumbs and dynamic height -->
				<div class="flex flex-col justify-center w-full">
					<div>
						<Title class="leading-normal">{pageTitle}</Title>
					</div>

					<div class="flex flex-wrap items-center mt-4 gap-2 text-sm sm:text-base">
						{#each breadcrumbItems as item, index (index)}
							{#if index > 0}
								<span class="text-neutral-400 dark:text-neutral-600 font-medium select-none">/</span
								>
							{/if}

							<div class="flex items-center">
								{#if item.href && index < breadcrumbItems.length - 1}
									<a
										href={item.href}
										class="text-neutral-500 dark:text-neutral-400 font-medium hover:text-primary dark:hover:text-primary transition-colors duration-200"
									>
										{item.label}
									</a>
								{:else}
									<span class="text-neutral-900 dark:text-neutral-100 font-medium">
										{item.label}
									</span>
								{/if}
							</div>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
