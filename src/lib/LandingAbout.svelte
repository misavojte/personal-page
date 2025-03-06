<script lang="ts">
	import Container from './Layout/Container.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Container>
	<!-- About Me Section -->
	<section class="mb-12">
		<div class="flex items-center mb-6">
			<div>
				<TitleSectionFact margin={false}>{$LL.landing.aboutme.title()}</TitleSectionFact>
				<TitleSectionCatchphrase>{$LL.landing.aboutme.subtitle()}</TitleSectionCatchphrase>
			</div>
		</div>
		<p class="text-md dark:text-neutral-300 text-neutral-600 lg:columns-2 gap-8 mt-4">
			{$LL.landing.aboutme.content()}
		</p>
	</section>

	<!-- Affiliation Section -->
	<section class="mb-12">
		<div class="flex items-center mb-6">
			<TitleSectionFact margin={false}>{$LL.landing.aboutme.affiliation.title()}</TitleSectionFact>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.affiliation[1].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.landing.aboutme.affiliation[1].content()}
				</p>
			</div>

			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.affiliation[2].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.landing.aboutme.affiliation[2].content()}
				</p>
			</div>
		</div>
	</section>

	<!-- Research Focus Section -->
	<section class="mb-14 sm:mb-16">
		<div class="flex items-center mb-6">
			<TitleSectionFact margin={false}>{$LL.landing.aboutme.focus.title()}</TitleSectionFact>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 backdrop-blur-sm"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[1].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.landing.aboutme.focus[1].content()}
				</p>
			</div>

			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 backdrop-blur-sm"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[2].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.landing.aboutme.focus[2].content()}
				</p>
			</div>

			<div
				class="bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 backdrop-blur-sm"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.landing.aboutme.focus[3].title()}
				</h3>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.landing.aboutme.focus[3].content()}
				</p>
			</div>
		</div>
	</section>
</Container>
