<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P } from 'flowbite-svelte';
	import { UsersOutline, BookOutline, ClockOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import BibliopgraphyItemSourceLinks from './BibliopgraphyItemSourceLinks.svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';

	export let title: string;

	export let year: string;

	export let journal: string;

	export let abstract: string;

	export let authorsShort: string;

	const baseLocale = $locale === 'en' ? `/` + base : `${base}/${$locale}`;
</script>

<Heading
	tag="h1"
	class="my-8"
	color="text-gray-700 dark:text-gray-300"
	customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700">{title}</Heading
>
<Breadcrumb
	aria-label="Solid background breadcrumb example"
	solid
	solidClass="flex px-5 text-nowrap py-3 text-neutral-600 border border-neutral-200 rounded-lg bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700"
	olClass="inline-flex items-center space-x-1 rtl:space-x-reverse md:space-x-3 rtl:space-x-reverse"
>
	<BreadcrumbItem
		homeClass="inline-flex items-center text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
		href={baseLocale}
		home
	>
		{$LL.hero.title()}
	</BreadcrumbItem>
	<BreadcrumbItem
		linkClass="ms-1 text-sm font-medium text-neutral-600 hover:text-neutral-900 md:ms-2 dark:text-neutral-400 dark:hover:text-white"
		href={$LL.LINK('/bibliography')}>{$LL.bibliography.title()}</BreadcrumbItem
	>
	<BreadcrumbItem
		spanClass="ms-1 text-sm font-medium text-neutral-400 md:ms-2 dark:text-neutral-400 text-wrap"
		>{$LL.bibliography.item.detail()}</BreadcrumbItem
	>
</Breadcrumb>
<section class="my-12">
	<Heading
		tag="h2"
		color="text-gray-700 dark:text-gray-300"
		class="my-4 mt-12"
		customSize="text-2xl font-bold">{$LL.bibliography.item.propertiesTitle()}</Heading
	>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2">{$LL.bibliography.item.authors()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{authorsShort}</svelte:fragment>
	</LayoutPropertyLine>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<ClockOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2">{$LL.bibliography.item.year()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{year}</svelte:fragment>
	</LayoutPropertyLine>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<BookOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2">{$LL.bibliography.item.journal()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{journal}</svelte:fragment>
	</LayoutPropertyLine>
</section>
<section class="my-12">
	<Heading
		color="text-gray-700 dark:text-gray-300"
		tag="h2"
		class="my-4"
		customSize="text-2xl font-bold">{$LL.bibliography.item.abstract()}</Heading
	>
	<div>
		<P class="mb-3" color="text-neutral-700 dark:text-neutral-300">
			{@html abstract}
		</P>
	</div>
</section>
<BibliopgraphyItemSourceLinks />
<div class="mb-24"></div>
