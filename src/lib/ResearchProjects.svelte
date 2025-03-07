<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { getLatestResearchProjects } from './service/researchProjectsService';
	import ResearchProjectsPreview from './ResearchProjectsPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Icon from './Layout/Icon.svelte';
	const projects = getLatestResearchProjects();
</script>

<section class="mt-24 mb-24 relative">
	<Container>
		<div class="relative">
			<div class="flex items-center mb-8">
				<div class="border-l-4 border-primary-dark pl-4">
					<TitleSectionFact margin={false}>
						{$LL.researchProjects.latest()}
					</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<p class="text-neutral-600 dark:text-neutral-300 max-w-prose text-lg leading-relaxed mb-12">
				{$LL.researchProjects.description()}
			</p>

			<!-- Filtration controls section -->
			<div class="flex items-center mb-10">
				<div class="border-l-4 border-primary-dark pl-4">
					<p class="text-sm font-medium text-primary-dark dark:text-primary-dark/80">
						{$LL.researchProjects.filterStatus()}
					</p>
				</div>
			</div>

			<div class="research-projects-container">
				<ResearchProjectsPreview items={projects} />
			</div>
		</div>
	</Container>
</section>
