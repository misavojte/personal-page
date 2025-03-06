<!-- <Section title={$LL.education.title()}>
	<LayoutTimeline>
		<LayoutTimelineItem
			title={$LL.education.phd.degree() + ' ' + $LL.education.phd.field()}
			date={`2023 - ${$LL.education.present()}`}
			location={$LL.education.phd.at() + ', ' + $LL.education.phd.location()}
			description={$LL.education.phd.description()}
		/>
		<LayoutTimelineItem
			title={$LL.education.msc.degree() + ' ' + $LL.education.msc.field()}
			date="2021 - 2023"
			description={$LL.education.msc.description()}
			location={$LL.education.msc.at() + ', ' + $LL.education.msc.location()}
		/>
		<LayoutTimelineItem
			title={$LL.education.erasmus.degree() + ' ' + $LL.education.erasmus.field()}
			date="2019"
			description={$LL.education.erasmus.description()}
			location={$LL.education.erasmus.at() + ', ' + $LL.education.erasmus.location()}
		/>
		<LayoutTimelineItem
			title={$LL.education.bsc.degree() + ' ' + $LL.education.bsc.field()}
			date="2017 - 2021"
			description={$LL.education.bsc.description()}
			location={$LL.education.bsc.at() + ', ' + $LL.education.bsc.location()}
		/>
	</LayoutTimeline>
</Section>
 -->

<script lang="ts">
	import Container from './Layout/Container.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import LL from '../i18n/i18n-svelte';
	import LinkIcon from './Layout/LinkIcon.svelte';
	import EnhancedLinkIcon from './Layout/EnhancedLinkIcon.svelte';
</script>

<Container>
	<!-- Education Section -->
	<section class="mb-12">
		<div class="flex items-center mb-6">
			<div>
				<TitleSectionFact margin={false}
					>{$LL.landing.other.formalEducation.title()}</TitleSectionFact
				>
				<TitleSectionCatchphrase
					>{$LL.landing.other.formalEducation.subtitle()}</TitleSectionCatchphrase
				>
			</div>
		</div>

		<div class="space-y-8 mt-6">
			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.education.phd.degree() + ' ' + $LL.education.phd.field()}
				</h3>
				<p class="text-sm text-primary mt-1 font-medium">
					2023 - {$LL.education.present()}, {$LL.education.phd.at()}
					{$LL.education.phd.location()}
				</p>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.education.phd.description()}
				</p>
			</div>

			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.education.msc.degree() + ' ' + $LL.education.msc.field()}
				</h3>
				<p class="text-sm text-primary mt-1 font-medium">
					2021 - 2023, {$LL.education.msc.at()}
					{$LL.education.msc.location()}
				</p>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.education.msc.description()}
				</p>
			</div>

			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.education.erasmus.degree() + ' ' + $LL.education.erasmus.field()}
				</h3>
				<p class="text-sm text-primary mt-1 font-medium">
					2019, {$LL.education.erasmus.at()}
					{$LL.education.erasmus.location()}
				</p>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.education.erasmus.description()}
				</p>
			</div>

			<div
				class="border-l-4 border-primary-dark pl-4 hover:bg-background/5 dark:hover:bg-background-90/20 transition-colors duration-200 p-3 rounded-r-md"
			>
				<h3 class="font-semibold text-lg text-neutral-800 dark:text-neutral-100">
					{$LL.education.bsc.degree() + ' ' + $LL.education.bsc.field()}
				</h3>
				<p class="text-sm text-primary mt-1 font-medium">
					2017 - 2021, {$LL.education.bsc.at()}
					{$LL.education.bsc.location()}
				</p>
				<p class="text-sm dark:text-neutral-300 text-neutral-600 mt-2">
					{$LL.education.bsc.description()}
				</p>
			</div>
		</div>
	</section>

	<!-- Other Links Section -->
	<section class="mb-14 sm:mb-16">
		<div class="flex items-center mb-6">
			<TitleSectionFact margin={false}>{$LL.landing.other.other.title()}</TitleSectionFact>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
			<EnhancedLinkIcon href={$LL.LINK('/conferences/')} content={$LL.events.title()}>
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

			<EnhancedLinkIcon href={$LL.LINK('/conferences/outputs')} content={$LL.events.output.title()}>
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
		</div>
	</section>
</Container>
