<script lang="ts">
	import BibliographyPreview from './BibliographyPreview.svelte';
	import Container from './Layout/Container.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LL from '../i18n/i18n-svelte';
	import EnhancedLinkIcon from './Layout/EnhancedLinkIcon.svelte';
	import Icon from './Layout/Icon.svelte';
	import { BODY_LARGE, BODY_SMALL, HEADING_THREE, BADGE } from './styles/typography';

	export let items: BibliographyItemParsed[] = [];
</script>

<Container>
	<!-- Bibliography Section with an elegant introduction -->
	<section class="mb-16 relative">
		<!-- Refined section header -->
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.bibliography.title()}</TitleSectionFact>
			<TitleSectionCatchphrase>{$LL.bibliography.latest()}</TitleSectionCatchphrase>
		</div>
		<div class="mb-10">
			<p class={BODY_LARGE + ' mt-4 max-w-prose'}>
				{$LL.bibliography.description()}
			</p>
		</div>

		<!-- Bibliography preview with enhanced styling -->
		<div class="relative">
			<BibliographyPreview {items} />
		</div>
	</section>

	<!-- Academic Resources Section with refined header -->
	<section class="mb-14 sm:mb-16">
		<!-- Refined section header -->
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.landing.other.other.title()}</TitleSectionFact>
			<p class={BODY_SMALL + ' mt-1'}>
				{$LL.landing.other.academicResources.description()}
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
			<EnhancedLinkIcon
				href={$LL.LINK('/conferences/')}
				content={$LL.events.title()}
				description={$LL.events.description()}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="28"
					height="28"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M16 8c0 3.866-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.584.296-1.925.864-4.181 1.234-.2.032-.352-.176-.273-.362.354-.836.674-1.95.77-2.966C.744 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7M5 8a1 1 0 1 0-2 0 1 1 0 0 0 2 0m4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
					/>
				</svg>
			</EnhancedLinkIcon>

			<EnhancedLinkIcon
				href={$LL.LINK('/conferences/outputs')}
				content={$LL.events.output.title()}
				description={$LL.events.output.description()}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="28"
					height="28"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 5.7c0 .8.8.8.8.8h6.4s.8 0 .8-.8-.8-3.2-4-3.2-4 2.4-4 3.2"
					/>
					<path
						d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h5.243c.122-.326.295-.668.526-1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7.81c.353.23.656.496.91.783Q16 12.312 16 12V4a2 2 0 0 0-2-2z"
					/>
				</svg>
			</EnhancedLinkIcon>

			<EnhancedLinkIcon
				href={$LL.LINK('/bibliography')}
				content={$LL.bibliography.title()}
				description={$LL.bibliography.description()}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="28"
					height="28"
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
			</EnhancedLinkIcon>

			<EnhancedLinkIcon
				href={$LL.LINK('/research-grants')}
				content={$LL.researchProjects.title() || 'Research Projects'}
				description={$LL.researchProjects.description() ||
					'Overview of current and past research projects'}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="28"
					height="28"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path
						d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"
					/>
				</svg>
			</EnhancedLinkIcon>
		</div>
	</section>
</Container>

<!-- Education Section -->
<Container>
	<section class="mb-16 relative">
		<!-- Refined section header -->
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.landing.other.formalEducation.title()}</TitleSectionFact
			>
			<p class={BODY_SMALL + ' mt-1'}>
				{$LL.education.description()}
			</p>
		</div>

		<div class="relative">
			<div class="space-y-6 mt-6 relative">
				<!-- Timeline vertical line -->
				<div class="absolute left-[11px] top-0 bottom-0 w-[2px] bg-primary-dark/30"></div>

				<!-- PhD Education -->
				<div class="education-item pl-10 group relative">
					<!-- Timeline dot - perfectly aligned with title -->
					<div
						class="absolute left-0 top-[1.35rem] w-6 h-6 rounded-full border-2 border-primary-dark/30 bg-white dark:bg-background-90 flex items-center justify-center z-10"
					>
						<div
							class="w-2 h-2 rounded-full bg-primary-dark group-hover:scale-150 transition-transform duration-300"
						></div>
					</div>

					<div
						class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-4 pt-5 rounded-lg border border-primary-dark/10 hover:shadow-md transition-all duration-300 relative overflow-hidden"
					>
						<!-- Year marker in top-right corner -->
						<div class={BADGE + ' absolute top-0 right-0 rounded-bl-lg'}>
							2023 - {$LL.education.present()}
						</div>

						<h3 class={HEADING_THREE + ' mb-2 pr-16'}>
							{$LL.education.phd.degree() + ' ' + $LL.education.phd.field()}
						</h3>

						<p class="text-primary-dark font-medium text-sm mb-1">
							{$LL.education.phd.at()}
							{$LL.education.phd.location()}
						</p>

						<p class={BODY_SMALL}>
							{$LL.education.phd.description()}
						</p>
					</div>
				</div>

				<!-- Master's Education -->
				<div class="education-item pl-10 group relative">
					<div
						class="absolute left-0 top-[1.35rem] w-6 h-6 rounded-full border-2 border-primary-dark/30 bg-white dark:bg-background-90 flex items-center justify-center z-10"
					>
						<div
							class="w-2 h-2 rounded-full bg-primary-dark group-hover:scale-150 transition-transform duration-300"
						></div>
					</div>

					<div
						class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-4 pt-5 rounded-lg border border-primary-dark/10 hover:shadow-md transition-all duration-300 relative overflow-hidden"
					>
						<div class={BADGE + ' absolute top-0 right-0 rounded-bl-lg'}>2021 - 2023</div>

						<h3 class={HEADING_THREE + ' mb-2 pr-16'}>
							{$LL.education.msc.degree() + ' ' + $LL.education.msc.field()}
						</h3>

						<p class="text-primary-dark font-medium text-sm mb-1">
							{$LL.education.msc.at()}
							{$LL.education.msc.location()}
						</p>

						<p class={BODY_SMALL}>
							{$LL.education.msc.description()}
						</p>
					</div>
				</div>

				<!-- Erasmus Education -->
				<div class="education-item pl-10 group relative">
					<div
						class="absolute left-0 top-[1.35rem] w-6 h-6 rounded-full border-2 border-primary-dark/30 bg-white dark:bg-background-90 flex items-center justify-center z-10"
					>
						<div
							class="w-2 h-2 rounded-full bg-primary-dark group-hover:scale-150 transition-transform duration-300"
						></div>
					</div>

					<div
						class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-4 pt-5 rounded-lg border border-primary-dark/10 hover:shadow-md transition-all duration-300 relative overflow-hidden"
					>
						<div
							class="absolute top-0 right-0 bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark rounded-bl-lg"
						>
							2019
						</div>

						<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100 mb-2 pr-16">
							{$LL.education.erasmus.degree() + ' ' + $LL.education.erasmus.field()}
						</h3>

						<p class="text-primary-dark font-medium text-sm mb-1">
							{$LL.education.erasmus.at()}
							{$LL.education.erasmus.location()}
						</p>

						<p class="text-sm dark:text-neutral-300 text-neutral-600 leading-relaxed">
							{$LL.education.erasmus.description()}
						</p>
					</div>
				</div>

				<!-- Bachelor's Education -->
				<div class="education-item pl-10 group relative">
					<div
						class="absolute left-0 top-[1.35rem] w-6 h-6 rounded-full border-2 border-primary-dark/30 bg-white dark:bg-background-90 flex items-center justify-center z-10"
					>
						<div
							class="w-2 h-2 rounded-full bg-primary-dark group-hover:scale-150 transition-transform duration-300"
						></div>
					</div>

					<div
						class="bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-4 pt-5 rounded-lg border border-primary-dark/10 hover:shadow-md transition-all duration-300 relative overflow-hidden"
					>
						<div
							class="absolute top-0 right-0 bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark rounded-bl-lg"
						>
							2017 - 2021
						</div>

						<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100 mb-2 pr-16">
							{$LL.education.bsc.degree() + ' ' + $LL.education.bsc.field()}
						</h3>

						<p class="text-primary-dark font-medium text-sm mb-1">
							{$LL.education.bsc.at()}
							{$LL.education.bsc.location()}
						</p>

						<p class="text-sm dark:text-neutral-300 text-neutral-600 leading-relaxed">
							{$LL.education.bsc.description()}
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</Container>
