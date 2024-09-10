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
		class="mb-8"
		customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700"
		>{data.publication.title}</Heading
	>
	<Breadcrumb aria-label="Solid background breadcrumb example" solid>
		<BreadcrumbItem href="/" home>Home</BreadcrumbItem>
		<BreadcrumbItem href="/">Projects</BreadcrumbItem>
		<BreadcrumbItem>Publication</BreadcrumbItem>
	</Breadcrumb>
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Properties</Heading>
	<p>{data.publication.authorsShort}</p>
	<p>{data.publication.year}</p>
	<p>{data.publication.journal}</p>
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Abstract</Heading>
	<div>
		<P class="mb-3" color="text-gray-700 dark:text-gray-300">{data.publication.abstract}</P>
	</div>
{/if}
