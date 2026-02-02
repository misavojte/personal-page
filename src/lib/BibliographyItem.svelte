<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import Container from './Layout/Container.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import Button from './Button.svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let title: LangEntry;
	export let year: string;

	export let journal: string;

	export let abstract: LangEntry;

	export let description: LangEntry;

	export let shortAuthors: string;

	export let researchGate: string;

	export let doi: string;

	export let lang: 'en' | 'cs';

	export let apacite: string;

	$: originalSource = `https://doi.org/${doi}`;

	const newestFourPublications = getLatestPublications(4);
	$: newestThreePublicationsThatAreNotThis = newestFourPublications.filter(
		(publication) => publication.doi !== doi
	);
</script>

<section class="mt-24 mb-24">
	<Container>
		<div class="publication-header mb-16 relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>
						{$LL.bibliography.item.propertiesTitle()}
					</TitleSectionFact>
					<TitleSectionCatchphrase>
						{$LL.bibliography.item.propertiesCatchphrase()}
					</TitleSectionCatchphrase>
				</div>
			</div>

			<div class="text-lg text-neutral-600 dark:text-neutral-300 mb-8">
				{description[$locale]}
			</div>

			<!-- Citation card -->
			<div class="mt-8">
				<Card>
					<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100 mb-3">
						{$LL.bibliography.item.reference()}
					</h3>
					<p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
						{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
					</p>
				</Card>
			</div>
		</div>

		<!-- Metadata & Abstract Group -->
		<!-- Metainformation Section -->
		<div class="mt-12 mb-8">
			<div class="flex items-center mb-6">
				<TitleSectionFact margin={false}>Metainformation</TitleSectionFact>
			</div>

			<CardGroup>
				<Card grouped={true} title={$LL.bibliography.item.authors()} description={shortAuthors} />
				<Card grouped={true} title={$LL.bibliography.item.year()} description={year} />
				<Card grouped={true} title={$LL.bibliography.item.journal()} description={journal} />
				<Card grouped={true} title="Language" description={lang.toUpperCase()} />
			</CardGroup>
		</div>

		<!-- Abstract Section -->
		<div class="mb-10">
			<Card title={$LL.bibliography.item.abstract()}>
				<div class="prose prose-lg dark:prose-invert prose-neutral max-w-none">
					{@html abstract[$locale]}
				</div>
			</Card>
		</div>
		<div class="mt-8 flex flex-col sm:flex-row gap-3 w-full justify-start">
			<Button href={originalSource} size="lg">
				<span>{$LL.bibliography.item.originalSource()}</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-4 h-4 ml-2"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
					/>
				</svg>
			</Button>
			<Button href={researchGate} size="lg">
				<span>ResearchGate</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-4 h-4 ml-2"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
					/>
				</svg>
			</Button>
		</div>
	</Container>
</section>

<!-- Related publications -->
<div class="py-16">
	<Container>
		<div class="flex items-center mb-10">
			<div>
				<TitleSectionFact margin={false}
					>{$LL.bibliography.item.otherPublications()}</TitleSectionFact
				>
				<TitleSectionCatchphrase
					>{$LL.bibliography.item.otherPublicationsCatchphrase()}</TitleSectionCatchphrase
				>
			</div>
		</div>

		<BibliographyPreview items={newestThreePublicationsThatAreNotThis} />
	</Container>
</div>

<div class="mb-24"></div>
