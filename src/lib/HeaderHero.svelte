<script lang="ts">
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import Button from './Button.svelte';
	import { socials } from './data/socials';

	type BreadcrumbItem = { label: string; href?: string };

	// Props for controlling which layout to show
	export let layout: 'hero' | 'page' = 'hero';

	// Props for page layout
	export let pageTitle = '';
	export let breadcrumbItems: BreadcrumbItem[] = [];
</script>

<div
	class="mb-10 md:mb-12 w-full overflow-x-hidden mt-14 {layout === 'hero'
		? 'h-[575px] md:h-[450px]'
		: ''}"
>
	<div
		class="border-b border-primary-dark/30 max-w-screen-lg mx-auto {layout === 'hero'
			? 'h-full'
			: 'py-16 md:py-20'}"
	>
		<div class="max-w-md w-full mx-auto px-6 sm:max-w-4xl h-full">
			{#key pageTitle}
				{#if layout === 'hero'}
					<!-- Hero layout with better spacing for small screens -->
					<div class="flex flex-col md:flex-row overflow-visible relative h-full w-full">
						<div class="w-full md:w-3/5 z-10 text-left pt-10 md:pt-0 md:flex md:items-center">
							<div class="flex flex-col py-4 md:py-5 gap-1">
								<div class="title-animation">
									<Title>{$LL.hero.title()}</Title>
								</div>
								<div class="subtitle-animation">
									<TitleSub>{$LL.hero.subtitle()}</TitleSub>
								</div>
								<div class="py-4 md:py-5 flex flex-col gap-1 items-start">
									<div class="contact-animation">
										<Button href={socials[0].href} size="lg">
											{socials[0].shortHref}
										</Button>
									</div>
									<div class="contact-animation-2">
										<Button href={$LL.LINK('/contact')} size="lg">
											{$LL.hero.contact()}
										</Button>
									</div>
								</div>
							</div>
						</div>
						<div
							class="flex justify-end absolute bottom-0 mt-18 md:mt-0 right-2 md:right-0 md:left-auto pointer-events-none h-[300px] sm:h-[350px] md:h-[420px] aspect-square"
						>
							<img
								src={`${base}/mvtransparent.png`}
								alt="Michaela Vojtechovska"
								class="h-[300px] sm:h-[350px] md:h-[420px] aspect-square w-auto -z-1 select-none image-animation opacity-90 md:opacity-100 -mr-10 md:mr-0"
							/>
						</div>
					</div>
				{:else if layout === 'page'}
					<!-- Page layout with vertical breadcrumbs and dynamic height -->
					<div class="flex flex-col justify-center w-full">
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

	.contact-animation-2 {
		animation: fadeInUp 0.7s ease-out 0.6s forwards;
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
