<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Icon from './Layout/Icon.svelte';
	const publications = getLatestPublications();
</script>

<section class="mt-24 mb-24 relative">
	<Container>
		<div class="relative">
			<div class="flex items-center mb-8">
				<div class="border-l-4 border-primary-dark pl-4">
					<TitleSectionFact margin={false}>
						{$LL.bibliography.latest()}
					</TitleSectionFact>
					<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>
				</div>
			</div>

			<p class="text-neutral-600 dark:text-neutral-300 max-w-prose text-lg leading-relaxed mb-12">
				My academic research spans several areas within computer science and human-computer
				interaction. Below you'll find my publications, representing years of inquiry and
				collaboration with talented researchers.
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
					Displaying all publications in chronological order
				</p>
			</div>

			<div class="bibliography-container">
				<BibliographyPreview items={publications} />
			</div>
		</div>
	</Container>
</section>
