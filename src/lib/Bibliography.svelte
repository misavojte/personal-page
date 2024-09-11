<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import Section from './Section.svelte';
	import HeadingTwo from './HeadingTwo.svelte';
	const publications = getLatestPublications();
</script>

<Heading
	tag="h1"
	class="my-8"
	color="text-gray-700 dark:text-gray-300"
	customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700"
	>{$LL.bibliography.title()}</Heading
>
<Breadcrumb
	aria-label="Solid background breadcrumb example"
	solid
	solidClass="flex px-5 text-nowrap py-3 text-neutral-600 border border-neutral-200 rounded-lg bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700"
	olClass="inline-flex items-center space-x-1 rtl:space-x-reverse md:space-x-3 rtl:space-x-reverse"
>
	<BreadcrumbItem
		homeClass="inline-flex items-center text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
		href={$LL.LINK('/')}
		home
	>
		{$LL.hero.title()}
	</BreadcrumbItem>
	<BreadcrumbItem
		spanClass="ms-1 text-sm font-medium text-neutral-400 md:ms-2 dark:text-neutral-400 text-wrap"
		>{$LL.bibliography.title()}</BreadcrumbItem
	>
</Breadcrumb>
<section class="my-12 flex flex-col gap-6">
	<HeadingTwo>{$LL.bibliography.list.title()}</HeadingTwo>
	<div>
		{#each publications as item}
			<BibliographyPreviewItem {item} />
		{/each}
	</div>
</section>
<div class="mb-24"></div>
