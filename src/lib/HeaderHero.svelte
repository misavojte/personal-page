<script lang="ts">
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';

	type BreadcrumbItem = { label: string; href?: string };

	// Props for controlling which layout to show
	export let layout: 'hero' | 'page' | 'page-with-image' = 'hero';

	// Props for page layout
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];

	// Props for page-with-image layout
	export let imageSrc = '';
	export let imageAlt = '';
</script>

<div
	class="mb-10 sm:mb-12 w-full mt-14 {layout === 'hero'
		? 'h-[575px] sm:h-[450px]'
		: 'sm:h-[450px]'}"
>
	<div
		class="border-b border-primary-dark max-w-screen-lg h-full mx-auto {layout === 'hero'
			? ''
			: 'max-sm:py-20'}"
	>
		<div class="max-w-sm w-full mx-auto px-6 sm:max-w-3xl h-full">
			{#key pageTitle}
				{#if layout === 'hero'}
					<!-- Hero layout with better spacing for small screens -->
					<div class="flex flex-col sm:flex-row overflow-visible relative h-full w-full">
						<div
							class="w-full sm:w-3/5 z-10 text-center sm:text-left pt-10 sm:pt-0 sm:flex sm:items-center"
						>
							<div class="flex flex-col py-4 sm:py-5 gap-1">
								<div class="title-animation">
									<Title>{$LL.hero.title()}</Title>
								</div>
								<div class="subtitle-animation">
									<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								</div>
								<div class="contact-animation">
									<HeaderHeroContact />
								</div>
							</div>
						</div>
						<div
							class="flex justify-center absolute sm:right-0 sm:bottom-0 mt-8 sm:mt-0 bottom-0 right-0 left-0 sm:left-auto"
						>
							<img
								src={`${base}/mvtransparent.png`}
								alt="Michaela Vojtechovska with a cat on her shoulder, transparent background"
								class="h-[250px] sm:h-[420px] w-auto -z-1 select-none image-animation"
							/>
						</div>
					</div>
				{:else if layout === 'page'}
					<!-- Page layout with vertical breadcrumbs -->
					<div class="flex flex-col justify-center h-full w-full">
						<div class="title-animation">
							<Title>{pageTitle}</Title>
						</div>

						<div class="flex flex-col mt-4">
							{#each breadcrumbItems as item, index (index)}
								<div class={`py-1 flex items-center breadcrumb-animation-${index}`}>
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
							{/each}
						</div>
					</div>
				{:else if layout === 'page-with-image'}
					<!-- Page layout with better spacing for small screens -->
					<div class="flex flex-col sm:flex-row justify-between h-full relative">
						<div class="flex flex-col justify-center mb-8 sm:mb-0 pt-10 sm:pt-0">
							<div class="title-animation">
								<Title>{pageTitle}</Title>
							</div>

							<div class="flex flex-col mt-4">
								{#each breadcrumbItems as item, index (index)}
									<div class={`py-1 flex items-center breadcrumb-animation-${index}`}>
										{#if index === 0}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												width="20"
												height="20"
												sm:width="23"
												sm:height="23"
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
								{/each}
							</div>
						</div>
						{#if imageSrc}
							<div class="flex items-center justify-center sm:justify-end mt-2 sm:mt-0">
								<img
									src={imageSrc}
									alt={imageAlt}
									class="object-cover w-auto h-[150px] sm:h-[200px] aspect-[4/3]"
								/>
							</div>
						{/if}
					</div>
				{/if}
			{/key}
		</div>
	</div>
</div>

<style>
	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes slideInLeft {
		from {
			opacity: 0;
			transform: translateX(-50px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes slideInRight {
		from {
			opacity: 0;
			transform: translateX(50px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes zoomIn {
		from {
			transform: scale(0.9);
			opacity: 0;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}

	@keyframes floatAnimation {
		0% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(-10px);
		}
		100% {
			transform: translateY(0px);
		}
	}

	@keyframes pulse {
		0% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.03);
		}
		100% {
			transform: scale(1);
		}
	}

	.title-animation {
		animation: slideInLeft 0.7s ease-out forwards;
	}

	.subtitle-animation {
		animation: slideInLeft 0.7s ease-out 0.2s forwards;
		opacity: 0;
	}

	.contact-animation {
		animation: fadeInUp 0.7s ease-out 0.4s forwards;
		opacity: 0;
	}

	.image-animation {
		animation: fadeIn 1.5s ease-out forwards;
	}

	.breadcrumb-animation-0 {
		animation: fadeInUp 0.5s ease-out forwards;
	}

	.breadcrumb-animation-1 {
		animation: fadeInUp 0.5s ease-out 0.1s forwards;
		opacity: 0;
	}

	.breadcrumb-animation-2 {
		animation: fadeInUp 0.5s ease-out 0.2s forwards;
		opacity: 0;
	}

	.breadcrumb-animation-3 {
		animation: fadeInUp 0.5s ease-out 0.3s forwards;
		opacity: 0;
	}

	.breadcrumb-animation-4 {
		animation: fadeInUp 0.5s ease-out 0.4s forwards;
		opacity: 0;
	}
</style>
