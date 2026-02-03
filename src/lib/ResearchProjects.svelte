<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { getLatestResearchProjects } from './service/researchProjectsService';
	import ResearchProjectsPreview from './ResearchProjectsPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Section from './Layout/Section.svelte';
	const projects = getLatestResearchProjects();
</script>

<Section>
	<Container>
		<div class="relative">
			<div class="flex items-center mb-8">
				<div>
					<TitleSectionFact margin={false}>
						{$LL.researchProjects.latest()}
					</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<div class="research-projects-container">
				<ResearchProjectsPreview items={projects} />
			</div>
		</div>
	</Container>
</Section>
