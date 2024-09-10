<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P, Button } from 'flowbite-svelte';
	import { UsersOutline, BookOutline, ClockOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import { base } from '$app/paths';

	export let title: string;

	export let year: string;

	export let journal: string;

	export let abstract: string;

	export let authorsShort: string;

	const baseLocale = $locale === 'en' ? `/` + base : `${base}/${$locale}`;
</script>

<Heading
	tag="h1"
	class="mb-8 mt-12"
	customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700">{title}</Heading
>
<Breadcrumb
	aria-label="Solid background breadcrumb example"
	solid
	solidClass="flex px-5 text-nowrap py-3 text-neutral-700 border border-neutral-200 rounded-lg bg-neutral-50 dark:bg-neutral-800 dark:border-neutral-700"
	olClass="inline-flex items-center space-x-1 rtl:space-x-reverse md:space-x-3 rtl:space-x-reverse"
>
	<BreadcrumbItem
		homeClass="inline-flex items-center text-sm font-medium text-neutral-700 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
		href={baseLocale}
		home
	>
		{$LL.hero.title()}
	</BreadcrumbItem>
	<BreadcrumbItem
		linkClass="ms-1 text-sm font-medium text-neutral-700 hover:text-neutral-900 md:ms-2 dark:text-neutral-400 dark:hover:text-white"
		href="/">Bibliography</BreadcrumbItem
	>
	<BreadcrumbItem
		spanClass="ms-1 text-sm font-medium text-neutral-500 md:ms-2 dark:text-neutral-400 text-wrap"
		>Publication detail</BreadcrumbItem
	>
</Breadcrumb>
<section class="my-12">
	<Heading tag="h2" class="my-4 mt-12" customSize="text-2xl font-bold">Properties</Heading>
	<div
		class="border-b border-neutral-300 dark:border-neutral-700 py-4 flex justify-between items-center"
	>
		<div class="flex items-center">
			<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">Authors</span>
		</div>
		<span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">{authorsShort}</span>
	</div>
	<div
		class="border-b border-neutral-300 dark:border-neutral-700 py-4 flex justify-between items-center"
	>
		<div class="flex items-center">
			<ClockOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">Year</span>
		</div>
		<span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">{year}</span>
	</div>
	<div
		class="border-b border-neutral-300 dark:border-neutral-700 py-4 flex justify-between items-center"
	>
		<div class="flex items-center">
			<BookOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
			<span class="ms-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">Journal</span>
		</div>
		<span class="text-sm font-medium text-neutral-700 dark:text-neutral-300">{journal}</span>
	</div>
</section>
<section class="my-12">
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Abstract</Heading>
	<div>
		<P class="mb-3" color="text-neutral-700 dark:text-neutral-300">{abstract}</P>
	</div>
</section>
<section class="my-12">
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold">Links to articles</Heading>
</section>
<div class="mb-24"></div>
