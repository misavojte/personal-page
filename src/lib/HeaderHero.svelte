<script lang="ts">
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import { fade, fly, scale } from 'svelte/transition';
	import { onMount } from 'svelte';

	type BreadcrumbItem = { label: string; href?: string };

	// Props for controlling which layout to show
	export let layout: 'hero' | 'page' | 'page-with-image' = 'hero';

	// Props for page layout
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];

	// Props for page-with-image layout
	export let imageSrc = '';
	export let imageAlt = '';

	// Animation controls
	let mounted = false;

	onMount(() => {
		mounted = true;
	});
</script>

<div class="mb-10 sm:mb-12 h-[450px] mt-14">
	<div class="border-b border-primary-dark max-w-screen-lg h-full mx-auto">
		<div class="max-w-sm w-full mx-auto px-6 sm:max-w-3xl h-full">
			{#if layout === 'hero'}
				<!-- Original hero layout -->
				<div class="flex flex-row overflow-visible relative h-full items-center">
					<div>
						{#if mounted}
							<div class="flex flex-col py-4 sm:py-5 gap-1 w-3/5 z-10">
								<div in:fly={{ y: -20, duration: 600, delay: 100 }}>
									<Title>{$LL.hero.title()}</Title>
								</div>
								<div in:fly={{ y: -10, duration: 500, delay: 300 }}>
									<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								</div>
								<div in:fade={{ duration: 400, delay: 500 }}>
									<HeaderHeroContact />
								</div>
							</div>
						{:else}
							<div class="flex flex-col py-4 sm:py-5 gap-1 w-3/5 z-10">
								<Title>{$LL.hero.title()}</Title>
								<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								<HeaderHeroContact />
							</div>
						{/if}
					</div>
					{#if mounted}
						<img
							src={`${base}/mvtransparent.png`}
							alt="Michaela Vojtechovska with a cat on her shoulder, transparent background"
							class="absolute right-0 bottom-0 h-[420px] w-auto -z-1 select-none"
							in:scale={{ start: 0.9, duration: 800, delay: 200, opacity: 0.5 }}
						/>
					{:else}
						<img
							src={`${base}/mvtransparent.png`}
							alt="Michaela Vojtechovska with a cat on her shoulder, transparent background"
							class="absolute right-0 bottom-0 h-[420px] w-auto -z-1 select-none"
						/>
					{/if}
				</div>
			{:else if layout === 'page'}
				<!-- Page layout with vertical breadcrumbs -->
				<div class="flex flex-col justify-center h-full">
					{#if mounted}
						<div in:fade={{ duration: 300 }}>
							<Title>{pageTitle}</Title>
						</div>
					{:else}
						<Title>{pageTitle}</Title>
					{/if}

					<div class="flex flex-col mt-4">
						{#each breadcrumbItems as item, index (index)}
							{#if mounted}
								<div
									class="py-1 flex items-center"
									in:fly={{ x: -15, duration: 300, delay: 150 + index * 100 }}
								>
									{#if index === 0}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="23"
											height="23"
											fill="currentColor"
											class="mr-2 text-primary"
											viewBox="0 0 16 16"
										>
											<path
												d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"
											/>
										</svg>
									{:else}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="23"
											height="18"
											fill="currentColor"
											class="mr-2 text-primary"
											viewBox="0 0 16 16"
										>
											<path
												fill-rule="evenodd"
												d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
											/>
										</svg>
									{/if}
									{#if item.href}
										<a href={item.href} class="text-primary font-medium hover:opacity-75">
											{item.label}
										</a>
									{:else}
										<span class="text-primary font-medium">{item.label}</span>
									{/if}
								</div>
							{:else}
								<div class="py-1 flex items-center">
									{#if index === 0}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="23"
											height="23"
											fill="currentColor"
											class="mr-2 text-primary"
											viewBox="0 0 16 16"
										>
											<path
												d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"
											/>
										</svg>
									{:else}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="23"
											height="18"
											fill="currentColor"
											class="mr-2 text-primary"
											viewBox="0 0 16 16"
										>
											<path
												fill-rule="evenodd"
												d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
											/>
										</svg>
									{/if}
									{#if item.href}
										<a href={item.href} class="text-primary font-medium hover:opacity-75">
											{item.label}
										</a>
									{:else}
										<span class="text-primary font-medium">{item.label}</span>
									{/if}
								</div>
							{/if}
						{/each}
					</div>
				</div>
			{:else if layout === 'page-with-image'}
				<!-- Page layout with vertical breadcrumbs and image -->
				<div class="flex flex-row justify-between h-full relative">
					<div class="flex flex-col justify-center">
						{#if mounted}
							<div in:fade={{ duration: 300 }}>
								<Title>{pageTitle}</Title>
							</div>
						{:else}
							<Title>{pageTitle}</Title>
						{/if}

						<div class="flex flex-col mt-4">
							{#each breadcrumbItems as item, index (index)}
								{#if mounted}
									<div
										class="py-1 flex items-center"
										in:fly={{ x: -15, duration: 300, delay: 150 + index * 100 }}
									>
										{#if index === 0}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="23"
												height="23"
												fill="currentColor"
												class="mr-2 text-primary"
												viewBox="0 0 16 16"
											>
												<path
													d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"
												/>
											</svg>
										{:else}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="23"
												height="18"
												fill="currentColor"
												class="mr-2 text-primary"
												viewBox="0 0 16 16"
											>
												<path
													fill-rule="evenodd"
													d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
												/>
											</svg>
										{/if}
										{#if item.href}
											<a href={item.href} class="text-primary font-medium hover:opacity-75">
												{item.label}
											</a>
										{:else}
											<span class="text-primary font-medium">{item.label}</span>
										{/if}
									</div>
								{:else}
									<div class="py-1 flex items-center">
										{#if index === 0}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="23"
												height="23"
												fill="currentColor"
												class="mr-2 text-primary"
												viewBox="0 0 16 16"
											>
												<path
													d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"
												/>
											</svg>
										{:else}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="23"
												height="18"
												fill="currentColor"
												class="mr-2 text-primary"
												viewBox="0 0 16 16"
											>
												<path
													fill-rule="evenodd"
													d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
												/>
											</svg>
										{/if}
										{#if item.href}
											<a href={item.href} class="text-primary font-medium hover:opacity-75">
												{item.label}
											</a>
										{:else}
											<span class="text-primary font-medium">{item.label}</span>
										{/if}
									</div>
								{/if}
							{/each}
						</div>
					</div>
					{#if imageSrc}
						{#if mounted}
							<div class="flex items-center justify-end" in:fade={{ duration: 500, delay: 300 }}>
								<img
									src={imageSrc}
									alt={imageAlt}
									class="object-cover w-auto h-[200px] aspect-[4/3]"
								/>
							</div>
						{:else}
							<div class="flex items-center justify-end">
								<img
									src={imageSrc}
									alt={imageAlt}
									class="object-cover w-auto h-[200px] aspect-[4/3]"
								/>
							</div>
						{/if}
					{/if}
				</div>
			{/if}
		</div>
	</div>
</div>
