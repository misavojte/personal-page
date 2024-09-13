<script lang="ts">
	import { Breadcrumb, BreadcrumbItem, Heading, P } from 'flowbite-svelte';
	import { UsersOutline, BookOutline, ClockOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import BibliopgraphyItemSourceLinks from './BibliopgraphyItemSourceLinks.svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import LayoutBreadcrumb from './LayoutBreadcrumb.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import Section from './Section.svelte';

	export let title: string;

	export let year: string;

	export let journal: string;

	export let abstract: string;

	export let authorsShort: string;

	export let researchGate: string;

	export let doi: string;

	$: originalSource = `https://doi.org/${doi}`;
</script>

<LayoutPageHeading
	{title}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/bibliography'), label: $LL.bibliography.title() },
		{ label: $LL.bibliography.item.detail() }
	]}
/>
<Section title={$LL.bibliography.item.propertiesTitle()}>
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
</Section>

<Section title={$LL.bibliography.item.abstract()}>
	<div>
		<P class="mb-3" color="text-gray-700 dark:text-gray-300">
			{@html abstract}
		</P>
	</div>
</Section>
<BibliopgraphyItemSourceLinks {researchGate} {originalSource} />
<div class="mb-24"></div>
