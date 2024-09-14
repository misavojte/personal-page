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
	solidClass="flextext-gray-600"
	olClass="inline-flex items-center space-x-1 rtl:space-x-reverse md:space-x-3 rtl:space-x-reverse"
>
	{#each items as { label, href }, index (index)}
		{#if href}
			<BreadcrumbItem
				homeClass="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
				{href}
				home={index === 0}
			>
				{label}
			</BreadcrumbItem>
		{:else}
			<BreadcrumbItem
				spanClass="ms-1 text-sm font-medium text-gray-400 md:ms-2 dark:text-gray-400 text-wrap"
				>{label}</BreadcrumbItem
			>
		{/if}
	{/each}
</Breadcrumb>
