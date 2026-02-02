<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { locale } from '../i18n/i18n-svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import type { ResearchProjectParsed } from './service/researchProjectsService';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreviewItem from './BibliographyPreviewItem.svelte';
	import Icon from './Layout/Icon.svelte';
	import CardGroup from './Layout/CardGroup.svelte';
	import Card from './Layout/Card.svelte';

	export let project: ResearchProjectParsed;

	// Get related publications if any
	let relatedPublications: BibliographyItemParsed[] = [];

	if (project.relatedPublications && project.relatedPublications.length > 0) {
		const allPublications = getLatestPublications();
		relatedPublications = allPublications.filter((pub) =>
			project.relatedPublications?.includes(pub.id)
		);
	}
</script>

<Container>
	<!-- Project Overview Section -->
	<section class="mt-24 mb-16 relative">
		<div class="flex items-center mb-8">
			<div>
				<TitleSectionFact margin={false}
					>{$LL.researchProjects.item.propertiesTitle()}</TitleSectionFact
				>
				<TitleSectionCatchphrase
					>{$LL.researchProjects.item.propertiesCatchphrase()}</TitleSectionCatchphrase
				>
			</div>
		</div>

		<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8 lg:columns-2">
			{project.description[$locale]}
		</p>

		<!-- Project Basic Information -->
		<!-- Project Basic Information -->
		<div class="mt-8">
			<CardGroup>
				<Card
					grouped={true}
					title={$LL.researchProjects.item.projectId()}
					description={project.identificationNumber}
				/>

				<Card
					grouped={true}
					title={$LL.researchProjects.item.fundingAgency()}
					description={project.fundingAgency[$locale]}
				/>

				<Card grouped={true} title={$LL.researchProjects.item.dateRange()}>
					<p>
						{project.formattedStartDate} - {project.formattedEndDate}
					</p>
				</Card>

				<Card grouped={true} title={$LL.researchProjects.item.organization()}>
					<p>
						{project.organizationName[$locale]}
						{#if project.organizationUrl}
							<a
								href={project.organizationUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="text-primary hover:underline"
							>
								<svg
									class="inline-block w-4 h-4 ml-1"
									xmlns="http://www.w3.org/2000/svg"
									fill="currentColor"
									viewBox="0 0 16 16"
								>
									<path
										fill-rule="evenodd"
										d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"
									/>
									<path
										fill-rule="evenodd"
										d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"
									/>
								</svg>
							</a>
						{/if}
					</p>
				</Card>
			</CardGroup>
		</div>
	</section>

	<!-- My Involvement Section -->
	<section class="mb-16 relative">
		<div class="flex items-center mb-8">
			<div>
				<TitleSectionFact margin={false}
					>{$LL.researchProjects.item.myInvolvement()}</TitleSectionFact
				>
			</div>
		</div>

		<!-- My Role Description -->
		<p class="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
			{project.myRole.description[$locale]}
		</p>

		<!-- My Involvement Metadata -->
		<div class="mt-8">
			<CardGroup>
				<Card
					grouped={true}
					title={$LL.researchProjects.item.role()}
					description={project.myRole.title[$locale]}
				/>

				<Card
					grouped={true}
					title={$LL.researchProjects.item.involvementType()}
					description={project.myRoleFormatted.typeLabel}
				/>

				<Card grouped={true} title={$LL.researchProjects.item.involvementPeriod()}>
					<p>
						{project.myRoleFormatted.formattedStartDate} - {project.myRoleFormatted
							.formattedEndDate}
					</p>
				</Card>
			</CardGroup>
		</div>
	</section>

	<!-- Related Publications Section -->
	{#if relatedPublications.length > 0}
		<section class="mb-16 relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}
						>{$LL.researchProjects.item.relatedPublications()}</TitleSectionFact
					>
				</div>
			</div>

			<CardGroup>
				{#each relatedPublications as publication}
					<BibliographyPreviewItem item={publication} />
				{/each}
			</CardGroup>
		</section>
	{/if}
</Container>
