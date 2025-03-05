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
		<Section borderBottom={false}>
			<TitleSectionFact margin={false}>{$LL.bibliography.item.propertiesTitle()}</TitleSectionFact>
			<Section>
				<TitleSectionCatchphrase
					>{$LL.bibliography.item.propertiesCatchphrase()}</TitleSectionCatchphrase
				>
				<p class="text-neutral-400 my-6">
					{description[$locale]}
				</p>
			</Section>
			<Section>
				<TitleSectionFact>Metadata</TitleSectionFact>
				<ProperList
					label={$LL.bibliography.item.propertiesTitle()}
					items={[
						{ title: $LL.bibliography.item.authors(), content: shortAuthors },
						{ title: $LL.bibliography.item.year(), content: year },
						{ title: $LL.bibliography.item.originalLanguage(), content: $LL.locale[lang]() },
						{ title: $LL.bibliography.item.journal(), content: journal },
						{
							title: $LL.bibliography.item.reference(),
							content: makeAuthorBold(convertHttpToHtmlLink(markdownToHtml(apacite)))
						}
					]}
				/>
			</Section>
			<Section borderBottom={false}>
				<TitleSectionFact>{$LL.bibliography.item.abstract()}</TitleSectionFact>
				<p class="text-neutral-400 my-6 lg:columns-2">
					{@html abstract[$locale]}
				</p>
				<div class="my-6">
					<Button href={originalSource} size="lg">{$LL.bibliography.item.originalSource()}</Button>
					<Button href={researchGate} size="lg">ResearchGate</Button>
				</div>
			</Section>
		</Section>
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
