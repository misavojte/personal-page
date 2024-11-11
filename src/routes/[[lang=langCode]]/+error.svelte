<script lang="ts">
	import { page } from '$app/stores';
	import ButtonLink from '$lib/ButtonLink.svelte';
	import LayoutPageHeading from '$lib/LayoutPageHeading.svelte';
	import LL from '../../i18n/i18n-svelte';
	import { P } from 'flowbite-svelte';

	// if locale is not set, load and set the default one

	let title: string = $page.status === 404 ? $LL.error.notFound.title() : $LL.error.other.title();

	let type: 'notFound' | 'other' = $page.status === 404 ? 'notFound' : 'other';
</script>

<LayoutPageHeading
	{title}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ label: $LL.error.label() + ' ' + $page.status }
	]}
/>

<P class="text-2xl -mt-12 mb-14 max-w-96" color="text-neutral-600 dark:text-neutral-400">
	{$LL.error[type].text()}
</P>

<ButtonLink href={$LL.LINK('/')}>
	{$LL.error[type].goBack()}
</ButtonLink>
