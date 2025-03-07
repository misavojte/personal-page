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
						d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"
					/>
					<path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
				</svg>
			</div>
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

		<!-- Project Basic Information Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
			<SectionSubSection
				title={$LL.researchProjects.item.projectId()}
				paragraphs={[project.identificationNumber]}
			/>
			<SectionSubSection
				title={$LL.researchProjects.item.fundingAgency()}
				paragraphs={[project.fundingAgency[$locale]]}
			/>
			<SectionSubSection
				title={$LL.researchProjects.item.dateRange()}
				paragraphs={[`${project.formattedStartDate} - ${project.formattedEndDate}`]}
			/>
			<SectionSubSection
				title={$LL.researchProjects.item.organization()}
				paragraphs={[
					project.organizationName[$locale] +
						(project.organizationUrl
							? ` <a href="${project.organizationUrl}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">
								<svg class="inline-block w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
									<path fill-rule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
									<path fill-rule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
								</svg>
							</a>`
							: '')
				]}
			/>
		</div>
	</section>

	<!-- My Involvement Section -->
	<section class="mb-16 relative">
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
						d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"
					/>
				</svg>
			</div>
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

		<!-- My Involvement Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
			<SectionSubSection
				title={$LL.researchProjects.item.role()}
				paragraphs={[project.myRole.title[$locale]]}
			/>
			<SectionSubSection
				title={$LL.researchProjects.item.involvementType()}
				paragraphs={[project.myRoleFormatted.typeLabel]}
			/>
			<SectionSubSection
				title={$LL.researchProjects.item.involvementPeriod()}
				paragraphs={[
					`${project.myRoleFormatted.formattedStartDate} - ${project.myRoleFormatted.formattedEndDate}`
				]}
			/>
		</div>
	</section>

	<!-- Related Publications Section -->
	{#if relatedPublications.length > 0}
		<section class="mb-16 relative">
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
				<div>
					<TitleSectionFact margin={false}
						>{$LL.researchProjects.item.relatedPublications()}</TitleSectionFact
					>
				</div>
			</div>

			<div class="space-y-6">
				{#each relatedPublications as publication}
					<BibliographyPreviewItem item={publication} />
				{/each}
			</div>
		</section>
	{/if}
</Container>
