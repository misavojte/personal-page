<script lang="ts">
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';

	type BreadcrumbItem = { label: string; href?: string };

	// Props for controlling which layout to show
	export let layout: 'hero' | 'page' = 'hero';

	// Props for page layout
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];
</script>

<div
	class="w-full overflow-x-hidden mt-14 {layout === 'hero'
		? 'py-10 md:py-0 md:mb-8 md:h-[550px]'
		: 'mb-8 md:mb-10'}"
>
	<div
		class="relative max-w-screen-lg mx-auto {layout === 'hero'
			? 'flex flex-col justify-center pb-20 md:pb-0 md:h-full'
			: 'pt-12 sm:pt-16 md:pt-20 pb-20'}"
	>
		<div class="max-w-md w-full mx-auto px-6 sm:max-w-4xl md:h-full">
			{#if layout === 'hero'}
				<!-- Hero layout with better spacing for small screens -->
				<div
					class="flex flex-col-reverse md:flex-row items-center justify-center md:justify-between h-full w-full gap-6 sm:gap-8 md:gap-12"
				>
					<div class="w-full md:w-1/2 z-10 text-center md:text-left flex flex-col justify-center">
						<div class="flex flex-col py-4 md:py-5 gap-2.5 sm:gap-3">
							<div class="flex flex-col gap-1.5">
								<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								<Title class="!leading-[1.15]">{$LL.hero.title()}</Title>
								<p class="text-sm font-light text-neutral-500 dark:text-neutral-400">
									{$LL.hero.affiliation()}
								</p>
							</div>
							<div
								class="py-3 md:py-4 flex flex-col justify-center md:justify-start gap-5 sm:gap-6 items-center md:items-start"
							>
								<div class="w-fit">
									<div
										class="grid grid-cols-1 gap-[1px] w-fit rounded-xl overflow-hidden bg-transparent shadow-sm"
									>
										<div class="px-4 py-2 sm:px-5 bg-divider">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.apps()}</span
											>
										</div>
										<div class="px-4 py-2 sm:px-5 bg-divider">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.tools()}</span
											>
										</div>
										<div class="px-4 py-2 sm:px-5 bg-divider">
											<span class="text-sm font-medium text-neutral-700 dark:text-neutral-200"
												>{$LL.hero.areas.integration()}</span
											>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="flex justify-center md:justify-end items-center w-full md:w-1/2">
						<img
							src={`${base}/vojtechovska_cat.png`}
							alt="Michaela Vojtechovska"
							width="860"
							height="831"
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

					<div
						class="flex flex-wrap items-center mt-3 sm:mt-4 gap-1.5 sm:gap-2 text-sm sm:text-base"
					>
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

			<!-- Integrated scroll indicator and divider -->
			<div class="absolute bottom-0 left-0 w-full flex flex-col items-center">
				{#if layout === 'hero'}
					<div class="mb-2">
						<span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/50">
							{$LL.hero.explore()}
						</span>
					</div>
				{/if}
				<div class="w-full flex items-start justify-center">
					<div class="flex-grow border-t-2 border-divider"></div>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="30"
						height="14"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="text-divider flex-shrink-0"
						viewBox="0 0 30 14"
					>
						<path d="M0 1 L15 13 L30 1" />
					</svg>
					<div class="flex-grow border-t-2 border-divider"></div>
				</div>
			</div>
		</div>
	</div>
</div>
