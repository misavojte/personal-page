<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P } from 'flowbite-svelte';
	import { UsersOutline, BookOutline, ClockOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import BibliopgraphyItemSourceLinks from './BibliopgraphyItemSourceLinks.svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import LayoutBreadcrumb from './LayoutBreadcrumb.svelte';

	export let title: string;

	export let year: string;

	export let journal: string;

	export let abstract: string;

	export let authorsShort: string;

	export let researchGate: string;

	export let doi: string;

	$: originalSource = `https://doi.org/${doi}`;
</script>

<Heading tag="h1" class="my-8" customSize="text-4xl font-bold md:text-4xl lg:text-5xl text-gray-700"
	>{title}</Heading
>
<LayoutBreadcrumb
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/bibliography'), label: $LL.bibliography.title() },
		{ label: $LL.bibliography.item.detail() }
	]}
/>
<P class="my-14 text-xl" color="text-gray-500 dark:text-gray-400"
	>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet libero.</P
>
<section class="my-12">
	<Heading tag="h2" class="my-4 mt-12" customSize="text-2xl font-bold"
		>{$LL.bibliography.item.propertiesTitle()}</Heading
	>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<UsersOutline class="w-6 h-6 text-gray-500 dark:text-gray-400" />
			<span class="ms-2">{$LL.bibliography.item.authors()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{authorsShort}</svelte:fragment>
	</LayoutPropertyLine>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<ClockOutline class="w-6 h-6 text-gray-500 dark:text-gray-400" />
			<span class="ms-2">{$LL.bibliography.item.year()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{year}</svelte:fragment>
	</LayoutPropertyLine>
	<LayoutPropertyLine>
		<svelte:fragment slot="left">
			<BookOutline class="w-6 h-6 text-gray-500 dark:text-gray-400" />
			<span class="ms-2">{$LL.bibliography.item.journal()}</span>
		</svelte:fragment>
		<svelte:fragment slot="right">{journal}</svelte:fragment>
	</LayoutPropertyLine>
</section>
<section class="my-12">
	<Heading tag="h2" class="my-4" customSize="text-2xl font-bold"
		>{$LL.bibliography.item.abstract()}</Heading
	>
	<div>
		<P class="mb-3" color="text-gray-700 dark:text-gray-300">
			{@html abstract}
		</P>
	</div>
</section>
<BibliopgraphyItemSourceLinks {researchGate} {originalSource} />
<div class="mb-24"></div>
