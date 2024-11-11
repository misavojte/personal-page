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
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Container>
	<section class="py-8 border-b border-primary">
		<TitleSectionFact margin={false}>Formal education</TitleSectionFact>
		<TitleSectionCatchphrase
			>Pursuing a Ph.D. in Gaze-based Interaction for Maps</TitleSectionCatchphrase
		>
		<br />
		<SectionSubSection>
			<TitleSectionSub
				>{$LL.education.phd.degree() + ' ' + $LL.education.phd.field()}</TitleSectionSub
			>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				{`2023 - ${$LL.education.present()}, ${$LL.education.phd.at()} ${$LL.education.phd.location()}`}
			</p>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				{$LL.education.phd.description()}
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub
				>{$LL.education.msc.degree() + ' ' + $LL.education.msc.field()}</TitleSectionSub
			>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				2021 - 2023, {$LL.education.msc.at() + ', ' + $LL.education.msc.location()}
			</p>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				{$LL.education.msc.description()}
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub
				>{$LL.education.erasmus.degree() + ' ' + $LL.education.erasmus.field()}</TitleSectionSub
			>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				2019, {$LL.education.erasmus.at() + ', ' + $LL.education.erasmus.location()}
			</p>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				{$LL.education.erasmus.description()}
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub
				>{$LL.education.bsc.degree() + ' ' + $LL.education.bsc.field()}</TitleSectionSub
			>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				2017 - 2021, {$LL.education.bsc.at() + ', ' + $LL.education.bsc.location()}
			</p>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				{$LL.education.bsc.description()}
			</p>
		</SectionSubSection>
	</section>
	<section class="py-8 mb-10 sm:mb-12">
		<TitleSectionFact margin={true}>Other academic activities</TitleSectionFact>
		<SectionSubSection>
			<TitleSectionSub>Cognitive sciences</TitleSectionSub>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				Encephalograph (EEG), Eye-tracking, Cognitive bias
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub>Mythology and Folklore</TitleSectionSub>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">
				Superstitions and magical belief, Intentionality
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub>Semiotics</TitleSectionSub>
			<p class="text-lg dark:text-neutral-300 text-neutral-600">Religious Symbology</p>
		</SectionSubSection>
	</section>
</Container>
