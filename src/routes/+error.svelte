<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/Button.svelte';
	import LL from '../i18n/i18n-svelte';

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
	<meta name="robots" content="noindex" />
	<!-- We intentionally avoid canonicalization of error pages -->
</svelte:head>

<!-- Explicit error display -->
<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
	<div class="error-content">
		<h1 class="text-6xl font-bold mb-8 mt-24 text-white uppercase tracking-wider">
			{errorTitle}
		</h1>

		<p class="text-2xl mb-8 max-w-96 text-neutral-400">
			{errorText}
		</p>

		<Button href={$LL.LINK('/')}>
			{errorButtonText}
		</Button>

		<!-- Spacing for consistent layout -->
		<div class="error-spacing">
			{#each Array(7) as _}
				<br />
			{/each}
		</div>
	</div>
</div>

<style>
	.error-content {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.error-spacing {
		margin-top: 2rem;
	}
</style>
