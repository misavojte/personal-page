<script lang="ts">
	import { UsersOutline, BookOutline, ClockOutline, LanguageOutline } from 'flowbite-svelte-icons';
	import LL from '../i18n/i18n-svelte';
	import LayoutPropertyLine from './LayoutPropertyLine.svelte';
	import LayoutPageHeading from './LayoutPageHeading.svelte';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import { locale } from '../i18n/i18n-svelte';
	import type { LangEntry } from './data/bibliography';
	import Container from './Layout/Container.svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import LinkIcon from './Layout/LinkIcon.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import PageHeadingInfo from './Layout/PageHeadingInfo.svelte';
	import { convertHttpToHtmlLink, makeAuthorBold, markdownToHtml } from './utils/markdownToHtml';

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

<PageHeadingInfo
	title={title[$locale]}
	items={[
		{ href: $LL.LINK('/'), label: $LL.hero.title() },
		{ href: $LL.LINK('/bibliography'), label: $LL.bibliography.title() },
		{ label: $LL.bibliography.item.detail() }
	]}
>
	{description[$locale]}
</PageHeadingInfo>

<section class="mt-24 mb-24">
	<Container>
		<TitleSectionFact margin={false}>{$LL.bibliography.item.propertiesTitle()}</TitleSectionFact>
		<TitleSectionCatchphrase
			>{$LL.bibliography.item.propertiesCatchphrase()}</TitleSectionCatchphrase
		>
		<ul class="pb-8 mb-8 border-b border-primary">
			<section class="mb-2 mt-4">
				<TitleSectionSub>{$LL.bibliography.item.authors()}</TitleSectionSub>
				<p>
					{shortAuthors}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.bibliography.item.year()}</TitleSectionSub>
				<p>
					{year}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.bibliography.item.originalLanguage()}</TitleSectionSub>
				<p>
					{$LL.locale[lang]()}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>{$LL.bibliography.item.journal()}</TitleSectionSub>
				<p>
					{journal}
				</p>
			</section>
			<section class="mb-2">
				<TitleSectionSub>Reference</TitleSectionSub>
				{@html makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))}
			</section>
		</ul>
		<section class="pb-8 mb-8 border-b border-primary">
			<TitleSectionFact>{$LL.bibliography.item.links()}</TitleSectionFact>
			<div class="flex flex-col gap-1">
				<LinkIcon href={researchGate} content="ResearchGate">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						class="bi bi-link-45deg"
						viewBox="0 0 16 16"
					>
						<path
							d="M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z"
						/>
						<path
							d="M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z"
						/>
					</svg>
				</LinkIcon>
				<LinkIcon href={originalSource} content={$LL.bibliography.item.originalSource()}>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						class="bi bi-link-45deg"
						viewBox="0 0 16 16"
					>
						<path
							d="M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1 1 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4 4 0 0 1-.128-1.287z"
						/>
						<path
							d="M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243z"
						/>
					</svg>
				</LinkIcon>
			</div>
		</section>
		{#if abstract[$locale]}
			<section class="pb-8 mb-8 text-md">
				<TitleSectionFact>{$LL.bibliography.item.abstract()}</TitleSectionFact>
				{@html abstract[$locale]}
			</section>
		{/if}
	</Container>
</section>
<Container>
	<TitleSectionFact margin={false}>{$LL.bibliography.item.otherPublications()}</TitleSectionFact>
	<TitleSectionCatchphrase
		>{$LL.bibliography.item.otherPublicationsCatchphrase()}</TitleSectionCatchphrase
	>
	<BibliographyPreview items={newestThreePublicationsThatAreNotThis} />
</Container>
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
