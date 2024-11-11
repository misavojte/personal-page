<script lang="ts">
	import { P } from 'flowbite-svelte';
	import { UsersOutline, BookOutline, ClockOutline, LanguageOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import BibliopgraphyItemSourceLinks from './BibliopgraphyItemSourceLinks.svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import Section from './Section.svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import ButtonLink from './ButtonLink.svelte';

	export let title: LangEntry;

	export let year: string;

	export let journal: string;

	export let abstract: LangEntry;

	export let description: LangEntry;

	export let shortAuthors: string;

	export let researchGate: string;

	export let doi: string;

	export let lang: 'en' | 'cs';

	$: originalSource = `https://doi.org/${doi}`;

	const newestFourPublications = getLatestPublications(4);
	$: newestThreePublicationsThatAreNotThis = newestFourPublications.filter(
		(publication) => publication.doi !== doi
	);
</script>

<LayoutPageHeading
	title={title[$locale]}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/bibliography'), label: $LL.bibliography.title() },
		{ label: $LL.bibliography.item.detail() }
	]}
/>
<P class="-mt-12 mb-24" color="text-neutral-600 dark:text-neutral-400" size="2xl">
	{description[$locale]}
</P>
<Section title={$LL.bibliography.item.propertiesTitle()}>
	<ul>
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<UsersOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.bibliography.item.authors()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{shortAuthors}</svelte:fragment>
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
				<LanguageOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.bibliography.item.originalLanguage()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{$LL.locale[lang]()}</svelte:fragment>
		</LayoutPropertyLine>
		<LayoutPropertyLine>
			<svelte:fragment slot="left">
				<BookOutline class="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
				<span class="ms-2">{$LL.bibliography.item.journal()}</span>
			</svelte:fragment>
			<svelte:fragment slot="right">{journal}</svelte:fragment>
		</LayoutPropertyLine>
		<BibliopgraphyItemSourceLinks {researchGate} {originalSource} />
	</ul>
</Section>
<Section title={$LL.bibliography.item.abstract()}>
	<div class="sss">
		<P class="mb-3 sss" color="text-neutral-700 dark:text-neutral-300" size="lg">
			{@html abstract[$locale]}
		</P>
	</div>
</Section>
<BibliographyPreview
	title={$LL.bibliography.item.otherPublications()}
	items={newestThreePublicationsThatAreNotThis}
/>
<div class="mb-24"></div>

<style>
	.sss {
		column-count: 2;
		column-gap: 3rem;
	}
	@media (max-width: 768px) {
		.sss {
			column-count: 1;
		}
	}
</style>
