<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/Button.svelte';
	import LL from '../i18n/i18n-svelte';
	import TitleSectionFact from '$lib/Layout/TitleSectionFact.svelte';

	// Explicit error type detection
	$: errorType = $page.status === 404 ? 'notFound' : 'other';
	$: errorTitle = errorType === 'notFound' ? $LL.error.notFound.title() : $LL.error.other.title();
	$: errorText = errorType === 'notFound' ? $LL.error.notFound.text() : $LL.error.other.text();
	$: errorButtonText =
		errorType === 'notFound' ? $LL.error.notFound.goBack() : $LL.error.other.goBack();
</script>

<svelte:head>
	<title>{$LL.error.other.title()} | {$LL.branding.title()}</title>
	<meta name="robots" content="noindex,nofollow" />
	<meta name="description" content={$LL.error.other.text()} />
	<meta property="og:title" content={$LL.error.other.title()} />
	<meta property="og:description" content={$LL.error.other.text()} />
	<meta property="og:type" content="website" />
</svelte:head>

<!-- Standard section layout matching LandingAbout/Contact -->
<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
	<div class="error-container relative overflow-hidden py-12 md:py-20">
		<!-- Large Decorative Status Code in background for premium feel -->
		<div
			class="absolute -top-10 -right-10 md:-top-20 md:-right-20 pointer-events-none select-none -z-10"
		>
			<span
				class="text-[12rem] md:text-[20rem] font-bold text-primary/5 dark:text-primary/10 leading-none"
			>
				{$page.status || 500}
			</span>
		</div>

		<div class="relative z-10">
			<!-- Section Title using the themed component -->
			<TitleSectionFact margin={true}>
				{errorTitle}
			</TitleSectionFact>

			<p
				class="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-10 max-w-lg leading-relaxed"
			>
				{errorText}
			</p>

			<div class="flex flex-wrap gap-4">
				<Button href={$LL.LINK('/')}>
					{errorButtonText}
				</Button>

				<Button
					href={$LL.LINK('/contact/')}
					additionalClasses="!bg-transparent !text-primary-dark border-2 border-primary-dark/20 hover:border-primary-dark/40 transition-all duration-300"
				>
					{$LL.contact.title()}
				</Button>
			</div>
		</div>
	</div>
</div>
