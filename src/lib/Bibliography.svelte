<script lang="ts">
	import { P } from 'flowbite-svelte';
	import LL from '../i18n/i18n-svelte';
	import { getLatestPublications } from './service/bibliographyService';
	import BibliographyPreview from './BibliographyPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import Button from './Button.svelte';

	const publications = getLatestPublications();
</script>

<section class="mt-24 mb-24 relative">
	<!-- Decorative elements -->
	<div
		class="absolute left-0 right-0 top-0 h-24 bg-gradient-to-b from-background/10 to-transparent opacity-30 pointer-events-none"
	></div>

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
							d="M5 0h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2 2 2 0 0 1-2 2H3a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1H1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1H3a2 2 0 0 1 2-2z"
						/>
						<path
							d="M1 6v-.5a.5.5 0 0 1 1 0V6h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 3v-.5a.5.5 0 0 1 1 0V9h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 2.5v.5H.5a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1H2v-.5a.5.5 0 0 0-1 0z"
						/>
					</svg>
				</div>
				<div>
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
				<BibliographyPreview items={publications} hideButton={true} />
			</div>
		</div>
	</Container>
</section>

<style>
	.bibliography-container {
		position: relative;
	}

	@media (min-width: 1024px) {
		.bibliography-container::before {
			content: '';
			position: absolute;
			right: -50px;
			top: 0;
			bottom: 0;
			width: 1px;
			background: linear-gradient(
				to bottom,
				transparent,
				var(--color-primary-dark, #5b4529) 20%,
				var(--color-primary-dark, #5b4529) 80%,
				transparent
			);
			opacity: 0.1;
		}
	}
</style>
