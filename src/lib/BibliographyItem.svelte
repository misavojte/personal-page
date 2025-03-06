<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import Container from './Layout/Container.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import LinkIcon from './Layout/LinkIcon.svelte';
	import PageHeadingInfo from './Layout/PageHeadingInfo.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import ProperList from './Layout/PropertyList.svelte';
	import Section from './Layout/Section.svelte';
	import Button from './Button.svelte';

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
			<div class="max-w-4xl">
				<TitleSectionFact margin={false}>{$LL.bibliography.item.propertiesTitle()}</TitleSectionFact
				>
				<h1
					class="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 dark:text-neutral-100 leading-tight mb-6"
				>
					{$LL.bibliography.item.propertiesCatchphrase()}
				</h1>

				<div class="text-lg text-neutral-600 dark:text-neutral-300 mb-8 max-w-prose">
					{description[$locale]}
				</div>

				<!-- Citation card -->
				<div class="border-l-4 border-primary/30 pl-6 py-2 mb-10">
					<h3 class="text-lg font-semibold text-neutral-800 dark:text-neutral-100 mb-3">
						{$LL.bibliography.item.reference()}
					</h3>
					<p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
						{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
					</p>
				</div>
			</div>
		</div>

		<!-- Publication content -->
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
			<!-- Left sidebar with publication metadata -->
			<div class="lg:col-span-1">
				<div class="sticky top-24">
					<TitleSectionFact margin={false}>Metadata</TitleSectionFact>

					<div class="mt-6 border-t border-primary-dark/30 pt-6">
						<div class="space-y-6">
							<div class="metadata-item">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.authors()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{shortAuthors}</p>
							</div>

							<div class="metadata-item">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.year()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{year}</p>
							</div>

							<div class="metadata-item">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.journal()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{journal}</p>
							</div>

							<div class="metadata-item">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.language()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{$LL.locale[lang]()}</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Abstract section -->
			<div class="lg:col-span-2">
				<TitleSectionFact margin={false}>{$LL.bibliography.item.abstract()}</TitleSectionFact>

				<div class="mt-6 border-t border-primary-dark/30 pt-6">
					<div class="prose prose-lg dark:prose-invert prose-neutral max-w-none">
						<div class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
							{@html abstract[$locale]}
						</div>
					</div>
				</div>
			</div>

			<div class="mt-8 flex w-full flex-row space-x-3">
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
		</div>
	</Container>
</section>

<!-- Related publications -->
<div
	class="bg-gradient-to-b from-background/5 to-background-90/10 dark:from-background/20 dark:to-background-90/30 py-16"
>
	<Container>
		<div class="mb-10">
			<TitleSectionFact margin={false}>{$LL.bibliography.item.otherPublications()}</TitleSectionFact
			>
			<TitleSectionCatchphrase
				>{$LL.bibliography.item.otherPublicationsCatchphrase()}</TitleSectionCatchphrase
			>
		</div>

		<BibliographyPreview items={newestThreePublicationsThatAreNotThis} />
	</Container>
</div>

<div class="mb-24"></div>

<style>
	.metadata-item {
		padding-bottom: 1rem;
	}

	.publication-year {
		line-height: 1;
		z-index: -1;
	}

	@media (max-width: 768px) {
		.publication-year {
			opacity: 0.5;
		}
	}
</style>
