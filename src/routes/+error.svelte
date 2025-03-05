<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/Button.svelte';
	import Container from '$lib/Layout/Container.svelte';
	import LL from '../i18n/i18n-svelte';

	// if locale is not set, load and set the default one

	let title: string = $page.status === 404 ? $LL.error.notFound.title() : $LL.error.other.title();

	let type: 'notFound' | 'other' = $page.status === 404 ? 'notFound' : 'other';
</script>

<Container>
	<p class="text-2xl mt-24 mb-8 max-w-96 text-neutral-400">
		{$LL.error[type].text()}
	</p>

	<Button href={$LL.LINK('/')}>
		{$LL.error[type].goBack()}
	</Button>
	<br />
	<br />
	<br />
	<br />
	<br />
	<br />
	<br />
</Container>
