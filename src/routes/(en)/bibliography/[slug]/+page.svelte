<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P } from 'flowbite-svelte';

	export let data: {
		publication: {
			title: string;
			authorsShort: string;
			year: string;
			id: string;
			slug: string;
			journal: string;
			abstract: string;
		} | null;
	};
</script>

{#if data.publication}
	<Heading
		tag="h1"
		class="mb-8 mt-12"
		customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700"
		>{data.publication.title}</Heading
	>
	<Breadcrumb
		aria-label="Solid background breadcrumb example"
		solid
		solidClass="flex px-5 text-nowrap py-3 text-neutral-700 border border-neutral-200 rounded-lg bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700"
		olClass="inline-flex items-center space-x-1 rtl:space-x-reverse md:space-x-3 rtl:space-x-reverse"
	>
		<BreadcrumbItem
			homeClass="inline-flex items-center text-sm font-medium text-neutral-700 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
			href="/"
			home>Michaela Vojtechovska</BreadcrumbItem
		>
		<BreadcrumbItem
			linkClass="ms-1 text-sm font-medium text-neutral-700 hover:text-neutral-900 md:ms-2 dark:text-neutral-400 dark:hover:text-white"
			href="/">Bibliography</BreadcrumbItem
		>
		<BreadcrumbItem
			spanClass="ms-1 text-sm font-medium text-neutral-500 md:ms-2 dark:text-neutral-400 text-wrap"
			>Publication detail</BreadcrumbItem
		>
	</Breadcrumb>
	<Heading tag="h2" class="my-4 mt-12" customSize="text-2xl font-bold">Properties</Heading>
	<p>{data.publication.authorsShort}</p>
	<p>{data.publication.year}</p>
	<p>{data.publication.journal}</p>
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Abstract</Heading>
	<div>
		<P class="mb-3" color="text-neutral-700 dark:text-neutral-300">{data.publication.abstract}</P>
	</div>
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Links to articles</Heading>
	<div class="mb-24"></div>
{/if}
