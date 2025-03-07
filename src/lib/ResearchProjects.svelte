<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { getLatestResearchProjects } from './service/researchProjectsService';
	import ResearchProjectsPreview from './ResearchProjectsPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	const projects = getLatestResearchProjects();
</script>

<section class="mt-24 mb-24 relative">
	<Container>
		<div class="relative">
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
				<div
					class="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark/70 flex items-center justify-center text-white mr-4 shadow-sm"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="18"
						height="18"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z"
						/>
					</svg>
				</div>
				<p class="text-sm font-medium text-primary-dark dark:text-primary-dark/80">
					{$LL.researchProjects.filterStatus()}
				</p>
			</div>

			<div class="research-projects-container">
				<ResearchProjectsPreview items={projects} />
			</div>
		</div>
	</Container>
</section>
