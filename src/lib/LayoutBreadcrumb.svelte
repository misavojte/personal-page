<script>
	import { Breadcrumb, BreadcrumbItem } from 'flowbite-svelte';
	import { generateBreadcrumbJsonLd, wrapInJsonLd } from './service/jsonSchemaService';

	export let items = [
		{ label: 'Home', href: '/' },
		{ label: 'Bibliography', href: '/bibliography' }
	];

	const domain = 'https://vojtechovska.com';

	$: jsonScheme = wrapInJsonLd(generateBreadcrumbJsonLd(items, domain));
</script>

<svelte:head>
	{@html jsonScheme}
</svelte:head>

<Breadcrumb
	aria-label="Breadcrumb"
	solid
	solidClass="flextext-neutral-600 flex-wrap"
	olClass="inline-flex items-center flex-wrap gap-2"
>
	{#each items as { label, href }, index (index)}
		{#if href}
			<BreadcrumbItem
				homeClass="inline-flex shrink-0 items-center text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
				{href}
				home={index === 0}
			>
				{label}
			</BreadcrumbItem>
		{:else}
			<BreadcrumbItem
				spanClass="ms-1 text-sm font-medium text-neutral-400 md:ms-2 dark:text-neutral-400 text-wrap"
				>{label}</BreadcrumbItem
			>
		{/if}
	{/each}
</Breadcrumb>
