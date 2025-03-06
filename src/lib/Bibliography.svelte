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
			<!-- Decorative accent line -->
			<div
				class="absolute left-0 top-12 w-8 h-1 bg-gradient-to-r from-primary to-primary-dark rounded-full"
			></div>

			<div class="mb-12">
				<TitleSectionFact>
					{$LL.bibliography.latest()}
				</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.pagination.title(1, 1)}</TitleSectionCatchphrase>

				<p class="mt-6 text-neutral-600 dark:text-neutral-300 max-w-prose text-lg leading-relaxed">
					My academic research spans several areas within computer science and human-computer
					interaction. Below you'll find my publications, representing years of inquiry and
					collaboration with talented researchers.
				</p>
			</div>

			<!-- Filtration controls could go here in the future -->
			<div class="mb-8 border-b border-primary-dark/10 dark:border-primary-dark/20 pb-6">
				<p class="text-sm text-primary-dark dark:text-primary-dark/80">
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
