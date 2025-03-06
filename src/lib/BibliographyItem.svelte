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
			<div class="flex items-center mb-8">
				<div
					class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"
						/>
					</svg>
				</div>
				<div class="max-w-4xl">
					<TitleSectionFact margin={false}
						>{$LL.bibliography.item.propertiesTitle()}</TitleSectionFact
					>
					<TitleSectionCatchphrase
						>{$LL.bibliography.item.propertiesCatchphrase()}</TitleSectionCatchphrase
					>
				</div>
			</div>

			<div class="text-lg text-neutral-600 dark:text-neutral-300 mb-8 max-w-prose">
				{description[$locale]}
			</div>

			<!-- Citation card -->
			<div
				class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-5 rounded-lg border border-primary-dark/10 shadow-sm mt-8"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100 mb-3">
					{$LL.bibliography.item.reference()}
				</h3>
				<p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
					{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
				</p>
			</div>
		</div>

		<!-- Publication content -->
		<div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
			<!-- Left sidebar with publication metadata -->
			<div class="lg:col-span-1">
				<div class="sticky top-24">
					<div class="flex items-center mb-6">
						<div
							class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-3 shadow-md"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								fill="currentColor"
								viewBox="0 0 16 16"
							>
								<path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
								<path
									d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"
								/>
							</svg>
						</div>
						<TitleSectionFact margin={false}>Metadata</TitleSectionFact>
					</div>

					<div
						class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-5 rounded-lg border border-primary-dark/10 shadow-sm"
					>
						<div class="space-y-6">
							<div class="metadata-item border-b border-primary-dark/10 pb-4">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.authors()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{shortAuthors}</p>
							</div>

							<div class="metadata-item border-b border-primary-dark/10 pb-4">
								<h3
									class="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1"
								>
									{$LL.bibliography.item.year()}
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{year}</p>
							</div>

							<div class="metadata-item border-b border-primary-dark/10 pb-4">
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
									Language
								</h3>
								<p class="text-neutral-800 dark:text-neutral-100">{lang.toUpperCase()}</p>
							</div>
						</div>
					</div>

					<div class="mt-8 flex flex-col sm:flex-row gap-3 w-full">
						<div class="flex-1">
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
						</div>

						<div class="flex-1">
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
				</div>
			</div>

			<!-- Abstract section -->
			<div class="lg:col-span-2">
				<div class="flex items-center mb-6">
					<div
						class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-3 shadow-md"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="18"
							height="18"
							fill="currentColor"
							viewBox="0 0 16 16"
						>
							<path
								d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4.414a1 1 0 0 0-.707.293L.854 15.146A.5.5 0 0 1 0 14.793V2zm5 4a1 1 0 1 0-2 0 1 1 0 0 0 2 0zm4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0zm3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
							/>
						</svg>
					</div>
					<TitleSectionFact margin={false}>{$LL.bibliography.item.abstract()}</TitleSectionFact>
				</div>

				<div
					class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-6 rounded-lg border border-primary-dark/10 shadow-sm"
				>
					<div class="prose prose-lg dark:prose-invert prose-neutral max-w-none">
						<div class="text-neutral-600 dark:text-neutral-300 leading-relaxed">
							{@html abstract[$locale]}
						</div>
					</div>
				</div>
			</div>
		</div>
	</Container>
</section>

<!-- Related publications -->
<div
	class="bg-gradient-to-b from-background/5 to-background-90/10 dark:from-background/20 dark:to-background-90/30 py-16"
>
	<Container>
		<div class="flex items-center mb-10">
			<div
				class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M5 0h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2 2 2 0 0 1-2 2H3a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1H1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1H3a2 2 0 0 1 2-2z"
					/>
					<path
						d="M1 6v-.5a.5.5 0 0 1 1 0V6h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 3v-.5a.5.5 0 0 1 1 0V9h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 2.5v.5H.5a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1H2v-.5a.5.5 0 0 0-1 0z"
					/>
				</svg>
			</div>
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

<style>
	.metadata-item:last-child {
		padding-bottom: 0;
		border-bottom: none;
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
