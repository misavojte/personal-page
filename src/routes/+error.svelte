<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/Button.svelte';
	import LL from '../i18n/i18n-svelte';

	// Explicit error type detection
	$: errorType = $page.status === 404 ? 'notFound' : 'other';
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

<!-- The title ("Error 404") is rendered by the layout; here only the sentence and two ways out -->
<div class="book-col error">
	<p>{errorText}</p>
	<div class="actions">
		<Button href={$LL.LINK('/')}>{errorButtonText}</Button>
		<Button href={'#contact'} variant="secondary">{$LL.contact.title()}</Button>
	</div>
</div>

<style>
	.error {
		text-align: center;
		padding-bottom: 40px;
	}
	.error p {
		text-wrap: balance;
	}
	.actions {
		margin-top: 32px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 16px 28px;
	}
</style>
