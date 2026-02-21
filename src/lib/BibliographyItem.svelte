<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import type { BibliographyAuthor } from './service/bibliographyService';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';
	import Button from './Button.svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let year: string;

	export let journal: string;

	export let abstract: LangEntry;

	export let shortAuthors: BibliographyAuthor[];

	export let researchGate: string;

	export let doi: string;

	export let lang: 'en' | 'cs';

	export let apacite: string;
	export let contribution: LangEntry[] = [];

	export let questions: { q: LangEntry; a: LangEntry }[] = [];

	$: originalSource = `https://doi.org/${doi}`;

	const newestFourPublications = getLatestPublications(4);
	$: newestThreePublicationsThatAreNotThis = newestFourPublications.filter(
		(publication) => publication.doi !== doi
	);
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		{#if contribution && contribution.length > 0}
			<div class="contribution-section mb-16">
				<div class="flex items-center mb-8">
					<TitleSectionFact margin={false}>
						{$LL.bibliography.item.contribution()}
					</TitleSectionFact>
				</div>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
					{#each contribution as item}
						<div class="flex items-start gap-3">
							<div class="mt-2.5 shrink-0">
								<div class="w-1.5 h-1.5 rounded-full bg-primary" />
							</div>
							<p class="text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
								{item[$locale]}
							</p>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<div class="publication-header mb-12 relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>
						{$LL.bibliography.item.propertiesTitle()}
					</TitleSectionFact>
				</div>
			</div>

			<CardGroup>
				<!-- Citation card -->
				<Card grouped={true} title={$LL.bibliography.item.reference()}>
					<p class="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
						{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
					</p>
				</Card>

				<Card grouped={true} fullWidth={false} title={$LL.bibliography.item.authors()}>
					<div class="text-sm">
						{#each shortAuthors as author, i}
							<span class={author.isMe ? 'font-semibold underline underline-offset-2' : ''}
								>{author.name}</span
							>{i < shortAuthors.length - 1 ? ', ' : ''}
						{/each}
					</div>
				</Card>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.bibliography.item.year()}
					description={year}
				/>
				<Card
					grouped={true}
					fullWidth={false}
					title={$LL.bibliography.item.journal()}
					description={journal}
				/>
				<Card grouped={true} fullWidth={false} title="Language" description={lang.toUpperCase()} />

				<!-- Abstract -->
				<Card grouped={true} title={$LL.bibliography.item.abstract()}>
					<div class="text-sm text-neutral-600 dark:text-neutral-400 leading-[1.65]">
						{@html abstract[$locale]}
					</div>
				</Card>
			</CardGroup>
		</div>

		{#if questions && questions.length > 0}
			<div class="questions-section mt-16 mb-16">
				<div class="flex items-center mb-8">
					<TitleSectionFact margin={false}>
						{$LL.bibliography.item.questionsAddressed()}
					</TitleSectionFact>
				</div>
				<div class="space-y-8">
					{#each questions as item}
						<div class="flex flex-col gap-2">
							<p class="text-neutral-900 dark:text-neutral-100 font-semibold leading-relaxed">
								Q: {item.q[$locale]}
							</p>
							<p class="text-neutral-600 dark:text-neutral-400 leading-relaxed pl-6">
								A: {item.a[$locale]}
							</p>
						</div>
					{/each}
				</div>
			</div>
		{/if}
		<div class="links-section mt-12">
			<div class="flex items-center mb-6">
				<TitleSectionFact margin={false}>
					{$LL.bibliography.item.links()}
				</TitleSectionFact>
			</div>

			<ul class="space-y-3">
				<li class="flex items-center gap-3">
					<div class="w-1 h-1 rounded-full bg-primary shrink-0" />
					<a
						href={originalSource}
						target="_blank"
						rel="noopener noreferrer"
						class="text-primary-dark hover:text-primary underline decoration-primary/30 hover:decoration-primary transition-all font-medium break-all"
					>
						{originalSource}
					</a>
				</li>
				<li class="flex items-center gap-3">
					<div class="w-1 h-1 rounded-full bg-primary shrink-0" />
					<a
						href={researchGate}
						target="_blank"
						rel="noopener noreferrer"
						class="text-primary-dark hover:text-primary underline decoration-primary/30 hover:decoration-primary transition-all font-medium break-all"
					>
						{researchGate}
					</a>
				</li>
			</ul>
		</div>
	</div>
</section>

<div class="max-w-screen-lg mx-auto px-6 mb-16 md:mb-24">
	<div class="border-t-2 border-divider" />
</div>

<!-- Related publications -->
<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="flex items-center mb-10">
			<div>
				<TitleSectionFact margin={false}
					>{$LL.bibliography.item.otherPublications()}</TitleSectionFact
				>
			</div>
		</div>

		<BibliographyPreview items={newestThreePublicationsThatAreNotThis} />
	</div>
</section>
